/**
 * Git runner for the Agent Memory Repo (AMR) writer. It runs only an exact allow-list of git
 * commands, with `shell: false`, a timeout, and no `GIT_*` variable from the host environment.
 * Every call adds `--no-replace-objects` (a replace ref cannot change what `cat-file` reads) and
 * `--literal-pathspecs`. A refused command spawns nothing. The `status` call lists
 * every untracked file (`--untracked-files=all`), so a new file in a new folder is seen as a file.
 * The `ls-files -s` and `cat-file` calls read the staged entries that {@link GitRunner.commitFiles}
 * checks before it commits.
 *
 * @module features/amr/GitRunner
 * @experimental
 */
import { spawn, type ChildProcess } from 'node:child_process';
import { promises as fs } from 'node:fs';
import { isAbsolute } from 'node:path';
import { samePath } from '../../utils/confinedPath.js';
import { ValidationError } from '../../utils/errors.js';

/** Settings of a {@link GitRunner}. Every field has one default in {@link AMR_GIT_DEFAULTS}. */
export interface GitRunnerConfig {
  /** Git executable. */
  gitBinary: string;
  /** Arguments placed before every git call. */
  binaryArgs: string[];
  /** Kill time for one child, in milliseconds. A value above 2^31-1 gives the default. */
  timeoutMs: number;
  /** Longest wait for a killed process tree to exit, in milliseconds. */
  killGraceMs: number;
  /** Kill attempts after a timeout, each followed by `killGraceMs`, before the runner reports a live child. */
  killAttempts: number;
  /** Prefix added to every commit message. */
  commitPrefix: string;
  /** Environment variables added to the child after the `GIT_*` filter. */
  env: Record<string, string>;
  /** Largest sum of path lengths in one `add`, `restore` or `rm` call. Longer lists run in chunks. */
  maxArgChars: number;
  /** Function that starts a child process. Tests pass a fake. */
  spawn: typeof spawn;
}

/** The one place for every git runner default. */
export const AMR_GIT_DEFAULTS: GitRunnerConfig = {
  gitBinary: 'git',
  binaryArgs: [],
  timeoutMs: 30_000,
  killGraceMs: 5_000,
  killAttempts: 3,
  commitPrefix: 'memory: ',
  env: {},
  maxArgChars: 24_000,
  spawn,
};


/** Largest delay that a Node timer accepts. A larger delay fires at once. */
const MAX_TIMER_MS = 2_147_483_647;

/** Code of an {@link AmrGitError}. */
export type AmrGitErrorCode =
  | 'refused'
  | 'timeout'
  | 'timeout-alive'
  | 'spawn'
  | 'not-clean'
  | 'not-root'
  | 'stage-mismatch'
  | 'git-failed';

/** Error of the git runner. The message never holds an absolute path. */
export class AmrGitError extends Error {
  /** Short code that tells the failure apart. */
  readonly code: AmrGitErrorCode;

  /**
   * Make a runner error with a code.
   * @param code - Error code.
   * @param message - Short message without a path.
   */
  constructor(code: AmrGitErrorCode, message: string) {
    super(message);
    this.name = 'AmrGitError';
    this.code = code;
  }
}

/** Result of one git child. */
export interface GitRunResult {
  /** Exit code. `-1` when the child ends by a signal. */
  code: number;
  /** Standard output, UTF-8. */
  stdout: string;
  /** Standard error, UTF-8. */
  stderr: string;
}

/** Result of {@link GitRunner.checkClean}. */
export type GitCleanCheck =
  | { ok: true }
  | { ok: false; code: 'not-root' | 'not-clean' | 'git-failed' };

/** Result of {@link GitRunner.commitFiles}. */
export type GitCommitResult = { committed: false } | { committed: true; sha: string };

/** One index entry of `git ls-files -s`. */
export interface StagedFile {
  /** Repo-relative path with `/`. */
  path: string;
  /** Git file mode, for example `100644`. */
  mode: string;
  /** Object id of the staged blob: 40 hex digits (sha1) or 64 (sha256). */
  oid: string;
  /** Index stage. `0` for a merged path. */
  stage: number;
}

/**
 * Hook of {@link GitRunner.commitFiles}. It runs after `git add` and before `git commit`, on the
 * staged entries. A throw stops the commit. The paths stay staged, and the caller unstages them.
 */
export type StagedVerifier = (staged: StagedFile[]) => Promise<void>;

/** Object id of a blob: 40 hex digits (sha1) or 64 (sha256). */
const OID_RE = /^(?:[0-9a-f]{40}|[0-9a-f]{64})$/;

/** One line of `git ls-files -s -z`: mode, object id, stage and path. */
const LS_FILES_ENTRY_RE = /^([0-7]{6}) ([0-9a-f]+) ([0-3])\t([\s\S]*)$/;

/** Allowed options of each allow-listed subcommand. */
const ALLOWED_OPTIONS: Readonly<Record<string, readonly string[]>> = {
  status: ['--porcelain', '-z', '--untracked-files=all'],
  'rev-parse': ['--show-toplevel', '--absolute-git-dir', '--verify', '--quiet', 'HEAD'],
  diff: ['--cached', '--name-only', '-z'],
};

/**
 * Tell whether a git argument list is on the allow-list.
 * @param args - Arguments after the fixed global options.
 * @returns True when the list is allowed.
 */
function isAllowed(args: readonly string[]): boolean {
  const [sub, ...rest] = args;
  if (typeof sub !== 'string') return false;
  const options = Object.hasOwn(ALLOWED_OPTIONS, sub) ? ALLOWED_OPTIONS[sub] : undefined;
  if (options) return rest.every((a) => options.includes(a));
  if (sub === 'commit') return rest.length === 2 && rest[0] === '-m' && typeof rest[1] === 'string';
  if (sub === 'add') return rest.length >= 2 && rest[0] === '--';
  if (sub === 'restore') return rest.length >= 3 && rest[0] === '--staged' && rest[1] === '--';
  if (sub === 'rm') return rest.length >= 4 && rest[0] === '--cached' && rest[1] === '--quiet' && rest[2] === '--';
  if (sub === 'ls-files') return rest.length >= 4 && rest[0] === '-s' && rest[1] === '-z' && rest[2] === '--';
  if (sub === 'cat-file') {
    return rest.length === 2 && (rest[0] === '-s' || rest[0] === 'blob') && typeof rest[1] === 'string' && OID_RE.test(rest[1]);
  }
  return false;
}

/**
 * Make the child environment: the host environment without `GIT_*`, then the configured variables.
 * @param extra - Variables from the config.
 * @returns The environment for one child.
 */
function childEnv(extra: Record<string, string>): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = {};
  for (const [k, v] of Object.entries(process.env)) {
    if (v !== undefined && !/^GIT_/i.test(k)) env[k] = v;
  }
  return { ...env, ...extra };
}

/**
 * Split the output of `rev-parse --show-toplevel --absolute-git-dir` into its two paths.
 * Two lines are unambiguous. Any other count (a path holds a line break) gives null.
 * @param stdout - Output of that command.
 * @returns The top and the git directory, or null when the output is not exactly two non-empty lines.
 */
function splitTopAndGitDir(stdout: string): [string, string] | null {
  const lines = (stdout.endsWith('\n') ? stdout.slice(0, -1) : stdout).split('\n').map((l) => l.replace(/\r$/, ''));
  const [top, gitDir] = lines;
  return lines.length === 2 && top !== undefined && top !== '' && gitDir !== undefined && gitDir !== '' ? [top, gitDir] : null;
}

/**
 * Pick a timer option. A value that is not finite, not above 0, or above 2^31-1 gives the default.
 * @param v - Value from the caller.
 * @param fallback - Default value.
 * @returns The number to use.
 */
function timerOr(v: unknown, fallback: number): number {
  return typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= MAX_TIMER_MS ? v : fallback;
}

/**
 * Kill a child and every process below it. On win32 this runs `taskkill /T /F`, because a git
 * launcher starts the real git as its own child. On POSIX the child leads its own process group,
 * so a signal to the negative pid reaches the whole group.
 * @param child - Child that `spawn` started.
 * @returns A promise that settles when the kill command is done. It never rejects.
 */
function killTree(child: ChildProcess, spawnFn: typeof spawn): Promise<void> {
  const pid = child.pid;
  if (pid === undefined) return Promise.resolve();
  if (process.platform === 'win32') {
    return new Promise<void>((done) => {
      const tk = spawnFn('taskkill', ['/pid', String(pid), '/T', '/F'], { shell: false, stdio: 'ignore', windowsHide: true });
      tk.once('error', () => {
        child.kill('SIGKILL');
        done();
      });
      tk.once('close', () => done());
    });
  }
  try {
    process.kill(-pid, 'SIGKILL');
  } catch {
    child.kill('SIGKILL');
  }
  return Promise.resolve();
}

/** Runs the allow-listed git commands of one repository root. */
export class GitRunner {
  /** Settings in use, after the defaults are merged. */
  readonly config: GitRunnerConfig;
  /** Absolute path that every git call uses as its working folder. */
  readonly root: string;

  /**
   * Make a runner for one repository root. It spawns nothing.
   * @param root - Absolute path of the repository root or of a folder below it.
   * @param config - Partial settings. Missing or invalid values take the default.
   * @throws ValidationError when `root` is empty or not absolute.
   */
  constructor(root: string, config: Partial<GitRunnerConfig> = {}) {
    if (typeof root !== 'string' || root === '' || !isAbsolute(root)) {
      throw new ValidationError('git root must be an absolute path', ['root']);
    }
    this.root = root;
    this.config = {
      gitBinary: typeof config.gitBinary === 'string' && config.gitBinary !== '' ? config.gitBinary : AMR_GIT_DEFAULTS.gitBinary,
      binaryArgs: Array.isArray(config.binaryArgs) ? [...config.binaryArgs] : [...AMR_GIT_DEFAULTS.binaryArgs],
      timeoutMs: timerOr(config.timeoutMs, AMR_GIT_DEFAULTS.timeoutMs),
      killGraceMs: timerOr(config.killGraceMs, AMR_GIT_DEFAULTS.killGraceMs),
      killAttempts:
        typeof config.killAttempts === 'number' && Number.isInteger(config.killAttempts) && config.killAttempts > 0
          ? config.killAttempts
          : AMR_GIT_DEFAULTS.killAttempts,
      commitPrefix: typeof config.commitPrefix === 'string' ? config.commitPrefix : AMR_GIT_DEFAULTS.commitPrefix,
      env: { ...AMR_GIT_DEFAULTS.env, ...(config.env ?? {}) },
      maxArgChars:
        typeof config.maxArgChars === 'number' && Number.isInteger(config.maxArgChars) && config.maxArgChars > 0
          ? config.maxArgChars
          : AMR_GIT_DEFAULTS.maxArgChars,
      spawn: typeof config.spawn === 'function' ? config.spawn : AMR_GIT_DEFAULTS.spawn,
    };
  }

  /**
   * Run one allow-listed git command. It never rejects for a non-zero exit code.
   * @param args - Git arguments, for example `['status', '--porcelain']`.
   * @returns The exit code and the output.
   * @throws AmrGitError with code `refused` for a command off the allow-list, `timeout` or `spawn`.
   */
  run(args: readonly string[]): Promise<GitRunResult> {
    if (!isAllowed(args)) return Promise.reject(new AmrGitError('refused', 'git command is not allowed'));
    const argv = [...this.config.binaryArgs, '--no-replace-objects', '--literal-pathspecs', ...args];
    return new Promise<GitRunResult>((resolve, reject) => {
      let settled = false;
      const child = this.config.spawn(this.config.gitBinary, argv, {
        cwd: this.root,
        shell: false,
        env: childEnv(this.config.env),
        stdio: ['ignore', 'pipe', 'pipe'],
        windowsHide: true,
        detached: process.platform !== 'win32',
      });
      let stdout = '';
      let stderr = '';
      child.stdout.setEncoding('utf8').on('data', (d: string) => (stdout += d));
      child.stderr.setEncoding('utf8').on('data', (d: string) => (stderr += d));
      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        // Reject only once the child has exited: a caller that rolls back must not race a git that still
        // commits. The kill runs again after each grace period. When the child is still alive after the
        // last one, the error says so, and the caller must not undo the work blindly.
        let graces = 0;
        let grace: ReturnType<typeof setTimeout> | undefined;
        const exited = (): boolean => child.exitCode !== null || child.signalCode !== null;
        const onExit = (): void => {
          if (grace !== undefined) clearTimeout(grace);
          reject(new AmrGitError('timeout', 'git command timed out'));
        };
        const kill = (): void => {
          if (exited()) return;
          void killTree(child, this.config.spawn);
          grace = setTimeout(() => {
            if (exited()) return;
            if (++graces < this.config.killAttempts) return kill();
            child.removeListener('exit', onExit);
            reject(new AmrGitError('timeout-alive', 'git command timed out and the child is still alive'));
          }, this.config.killGraceMs);
        };
        if (exited()) return onExit();
        child.once('exit', onExit);
        kill();
      }, this.config.timeoutMs);
      child.once('error', () => {
        clearTimeout(timer);
        if (settled) return;
        settled = true;
        reject(new AmrGitError('spawn', 'git command could not start'));
      });
      child.once('close', (code) => {
        clearTimeout(timer);
        if (settled) return;
        settled = true;
        resolve({ code: code ?? -1, stdout, stderr });
      });
    });
  }

  /**
   * Check that the root is the top of its repository and that the tree is clean.
   * The root check runs first. A run error becomes `git-failed`; this method never rejects.
   * @returns `{ ok: true }`, or the code of the first failing check.
   */
  async checkClean(): Promise<GitCleanCheck> {
    const res = await this.inspect(false);
    return res.ok ? { ok: true } : res;
  }

  /**
   * Run {@link GitRunner.checkClean} and resolve the git directory with the same `rev-parse`
   * call, so a write needs one git process less than `checkClean` followed by `gitDir`.
   * A root path with a line break gives `git-failed`, because the two answers share one output.
   * @returns `{ ok: true, gitDir }` with the real path of the git directory, or the code of the first failing check.
   */
  async checkCleanWithGitDir(): Promise<{ ok: true; gitDir: string } | Extract<GitCleanCheck, { ok: false }>> {
    const res = await this.inspect(true);
    if (!res.ok) return res;
    try {
      return { ok: true, gitDir: await fs.realpath(res.gitDir) };
    } catch {
      return { ok: false, code: 'git-failed' };
    }
  }

  /**
   * The checks of {@link GitRunner.checkClean}. With `withGitDir`, the first `rev-parse` also asks for the git directory.
   * When its output is not exactly two lines (a path holds a line break), the git directory comes from a call of its own.
   * @param withGitDir - Ask for the git directory too.
   * @returns `{ ok: true, gitDir }` (`gitDir` is the raw answer of git, or `''` when not asked), or the code of the first failing check.
   */
  private async inspect(withGitDir: boolean): Promise<{ ok: true; gitDir: string } | Extract<GitCleanCheck, { ok: false }>> {
    try {
      const top = await this.run(['rev-parse', '--show-toplevel', ...(withGitDir ? ['--absolute-git-dir'] : [])]);
      if (top.code !== 0) return { ok: false, code: 'not-root' };
      const pair = withGitDir ? splitTopAndGitDir(top.stdout) : null;
      let topPath = top.stdout.trim();
      let gitDir = '';
      if (pair !== null) [topPath, gitDir] = pair;
      else if (withGitDir) {
        // The two answers cannot be told apart: ask for the top again, alone.
        const alone = await this.run(['rev-parse', '--show-toplevel']);
        if (alone.code !== 0) return { ok: false, code: 'not-root' };
        topPath = alone.stdout.trim();
      }
      const realTop = await fs.realpath(topPath);
      const realRoot = await fs.realpath(this.root);
      if (!samePath(realTop, realRoot)) return { ok: false, code: 'not-root' };
      const status = await this.run(['status', '--porcelain']);
      if (status.code !== 0) return { ok: false, code: 'git-failed' };
      if (status.stdout.trim() !== '') return { ok: false, code: 'not-clean' };
      if (withGitDir && pair === null) {
        const dir = await this.run(['rev-parse', '--absolute-git-dir']);
        if (dir.code !== 0) return { ok: false, code: 'git-failed' };
        gitDir = dir.stdout.trim();
      }
      return { ok: true, gitDir };
    } catch {
      return { ok: false, code: 'git-failed' };
    }
  }

  /**
   * Resolve the git directory. A linked worktree has a `.git` file, so this asks git.
   * @returns The real path of the git directory.
   * @throws AmrGitError with code `git-failed` when git cannot answer.
   */
  async gitDir(): Promise<string> {
    const res = await this.run(['rev-parse', '--absolute-git-dir']);
    if (res.code !== 0) throw new AmrGitError('git-failed', 'git directory is not available');
    return fs.realpath(res.stdout.trim());
  }

  /**
   * Read the commit that HEAD names.
   * @returns The sha, or null when HEAD names no commit (a new repository).
   * @throws AmrGitError with code `timeout` or `spawn` when git does not run.
   */
  async head(): Promise<string | null> {
    const res = await this.run(['rev-parse', '--verify', '--quiet', 'HEAD']);
    return res.code === 0 ? res.stdout.trim() : null;
  }

  /**
   * Remove paths from the index and keep the files. Before the first commit `restore --staged`
   * cannot run, so this uses `rm --cached` then.
   * @param paths - Repo-relative paths with `/`.
   * @returns Nothing. It never rejects.
   */
  async unstage(paths: string[]): Promise<void> {
    try {
      const unborn = (await this.head()) === null;
      for (const chunk of this.chunks(paths)) {
        await this.run(unborn ? ['rm', '--cached', '--quiet', '--', ...chunk] : ['restore', '--staged', '--', ...chunk]);
      }
    } catch {
      // The caller checks the tree after this call.
    }
  }

  /**
   * List the index entries of paths (`git ls-files -s`), split into chunks like `add`.
   * @param paths - Repo-relative paths with `/`.
   * @returns One entry per index entry that matches a path.
   * @throws AmrGitError with code `git-failed` when git cannot answer or its output is not understood.
   */
  async stagedFiles(paths: string[]): Promise<StagedFile[]> {
    const out: StagedFile[] = [];
    for (const chunk of this.chunks(paths)) {
      const res = await this.run(['ls-files', '-s', '-z', '--', ...chunk]);
      if (res.code !== 0) throw new AmrGitError('git-failed', 'git ls-files failed');
      for (const entry of res.stdout.split('\0')) {
        if (entry === '') continue;
        const [, mode, oid, stage, path] = LS_FILES_ENTRY_RE.exec(entry) ?? [];
        if (mode === undefined || oid === undefined || stage === undefined || path === undefined || !OID_RE.test(oid)) {
          throw new AmrGitError('git-failed', 'git ls-files output is not understood');
        }
        out.push({ path, mode, oid, stage: Number(stage) });
      }
    }
    return out;
  }

  /**
   * Read the size of a blob (`git cat-file -s`).
   * @param oid - Object id, 40 or 64 hex digits.
   * @returns The size in bytes.
   * @throws AmrGitError with code `refused`, `git-failed`, `timeout` or `spawn`.
   */
  async blobSize(oid: string): Promise<number> {
    const res = await this.run(['cat-file', '-s', oid]);
    const size = Number(res.stdout.trim());
    if (res.code !== 0 || !Number.isSafeInteger(size) || size < 0) throw new AmrGitError('git-failed', 'git cat-file -s failed');
    return size;
  }

  /**
   * Read the text of a blob (`git cat-file blob`), decoded as UTF-8. Check the size with
   * {@link GitRunner.blobSize} first.
   * @param oid - Object id, 40 or 64 hex digits.
   * @returns The blob text.
   * @throws AmrGitError with code `refused`, `git-failed`, `timeout` or `spawn`.
   */
  async blobText(oid: string): Promise<string> {
    const res = await this.run(['cat-file', 'blob', oid]);
    if (res.code !== 0) throw new AmrGitError('git-failed', 'git cat-file blob failed');
    return res.stdout;
  }

  /**
   * Stage the paths, check the staged set, and commit it.
   * An empty staged set is a no-op. Every staged path must be in `paths`. A staged path outside
   * `paths` refuses the commit. Every staged entry must be stage 0, mode `100644` or `100755`, else
   * the commit is refused with `stage-mismatch` (a symlink or a gitlink).
   * Then `verify`, when given, gets the staged entries; a throw stops the commit. A failed commit or a
   * refusal leaves the paths staged: the caller unstages them.
   * A commit that times out is checked after its process tree is dead. When HEAD moved and the
   * index is empty, the commit landed and this resolves with it.
   * @param paths - Repo-relative paths with `/`.
   * @param message - Commit message. The configured prefix is added in front.
   * @param verify - Optional check of the staged entries, run after `add` and before `commit`.
   * @returns `{ committed: false }` for a no-op, or `{ committed: true, sha }`.
   * @throws AmrGitError with code `stage-mismatch`, `timeout` or `git-failed`. Errors of `verify` pass through.
   */
  async commitFiles(paths: string[], message: string, verify?: StagedVerifier): Promise<GitCommitResult> {
    for (const chunk of this.chunks(paths)) {
      const add = await this.run(['add', '--', ...chunk]);
      if (add.code !== 0) throw new AmrGitError('git-failed', 'git add failed');
    }
    const names = await this.stagedNames();
    if (names.length === 0) return { committed: false };
    const allowed = new Set(paths);
    if (names.some((n) => !allowed.has(n))) throw new AmrGitError('stage-mismatch', 'staged set holds an unexpected path');
    const staged = await this.stagedFiles(names);
    const regular = new Set<string>();
    for (const s of staged) {
      // The stage check is a guard: callers refuse unmerged (U) paths before this call.
      if (s.stage !== 0 || (s.mode !== '100644' && s.mode !== '100755') || regular.has(s.path)) {
        throw new AmrGitError('stage-mismatch', 'staged entry is not a regular file');
      }
      regular.add(s.path);
    }
    if (names.some((n) => !regular.has(n))) throw new AmrGitError('stage-mismatch', 'staged entry is missing');
    if (verify !== undefined) await verify(staged);
    const before = await this.head();
    let commit: GitRunResult;
    try {
      commit = await this.run(['commit', '-m', `${this.config.commitPrefix}${message}`]);
    } catch (e) {
      if (!(e instanceof AmrGitError) || e.code !== 'timeout') throw e;
      const after = await this.head();
      if (after !== null && after !== before && (await this.stagedNames()).length === 0) return { committed: true, sha: after };
      throw e;
    }
    if (commit.code !== 0) throw new AmrGitError('git-failed', 'git commit failed');
    const sha = await this.head();
    if (sha === null) throw new AmrGitError('git-failed', 'git rev-parse failed');
    return { committed: true, sha };
  }

  /**
   * Split a path list into chunks. The path lengths of one chunk (plus one per path) stay within
   * `maxArgChars`. A single longer path is a chunk of its own.
   * @param paths - Repo-relative paths.
   * @returns The chunks, in order.
   */
  private chunks(paths: string[]): string[][] {
    const out: string[][] = [];
    let cur: string[] = [];
    let size = 0;
    for (const p of paths) {
      const len = p.length + 1;
      if (cur.length > 0 && size + len > this.config.maxArgChars) {
        out.push(cur);
        cur = [];
        size = 0;
      }
      cur.push(p);
      size += len;
    }
    if (cur.length > 0) out.push(cur);
    return out;
  }

  /**
   * List the staged paths.
   * @returns Repo-relative paths with `/`.
   * @throws AmrGitError with code `git-failed` when git cannot answer.
   */
  private async stagedNames(): Promise<string[]> {
    const staged = await this.run(['diff', '--cached', '--name-only', '-z']);
    if (staged.code !== 0) throw new AmrGitError('git-failed', 'git diff failed');
    return staged.stdout.split('\0').filter((n) => n !== '');
  }
}
