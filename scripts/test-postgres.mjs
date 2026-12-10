#!/usr/bin/env node
// Run the PostgreSQL integration tests against a real, portable PostgreSQL server.
//
// The machine needs no PostgreSQL install, no service, no Docker and no PATH change. The script:
//   1. finds the `pg` client package: the repository's own copy, else one that it installs in
//      the cache folder (`pg` stays an optional peer dependency of the package);
//   2. downloads the PostgreSQL server binaries for this platform from Maven Central (the
//      zonky.io `embedded-postgres-binaries` artifacts), checks the SHA-256, and unpacks them in
//      the cache folder, once;
//   3. runs `initdb` in a new run folder, starts the server on 127.0.0.1 and a free port with a
//      password made for this run, and creates a throwaway database;
//   4. runs vitest on the PostgreSQL integration tests. MEMORYJS_TEST_PG_URL is set for that
//      child process only;
//   5. ALWAYS stops the server and deletes the run folder: after a pass, after a failure, after
//      an error and after Ctrl-C.
//
// Usage: node scripts/test-postgres.mjs [options] [-- vitest arguments]
//   --pg-version <x.y.z>         PostgreSQL version      MEMORYJS_PG_VERSION          default 18.7.0
//   --cache-dir <dir>            binaries cache folder   MEMORYJS_PG_CACHE            default: per-user cache folder
//   --port <n>                   server port, 0 = free   MEMORYJS_PG_PORT             default 0
//   --mirror <url>               Maven repository root   MEMORYJS_PG_MIRROR           default https://repo1.maven.org/maven2
//   --pg-client-version <x.y.z>  `pg` version to install MEMORYJS_PG_CLIENT_VERSION   default 8.23.1
//   --start-timeout <seconds>    server start deadline   MEMORYJS_PG_START_TIMEOUT    default 120
//   --init-timeout <seconds>     initdb deadline         MEMORYJS_PG_INIT_TIMEOUT     default 300
//   MEMORYJS_PG_TAR              tar program that reads .txz (default: system tar)
// Other arguments (a test file, a -t name filter, and anything after `--`) go to vitest in place
// of the default test filter.
//
// Exit code: the vitest exit code, 130 after Ctrl-C, 1 after a script error.
import { spawn, spawnSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import {
  closeSync, existsSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync, appendFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { inflateRawSync } from 'node:zlib';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

const DEFAULTS = {
  version: '18.7.0',
  pgClientVersion: '8.23.1',
  mirror: 'https://repo1.maven.org/maven2',
  port: 0,
  startTimeoutSeconds: 120,
  initTimeoutSeconds: 300,
  filter: 'tests/integration/postgres-',
};

/** Maven Central platform names of the zonky.io binaries, by `${process.platform}-${process.arch}`. */
const TARGETS = {
  'win32-x64': 'windows-amd64',
  'linux-x64': 'linux-amd64',
  'linux-arm64': 'linux-arm64v8',
  'darwin-x64': 'darwin-amd64',
  'darwin-arm64': 'darwin-arm64v8',
};

/** Read `--name value` and `--name=value` options. Arguments after `--` go to vitest. */
export function parseArgs(argv) {
  const options = {};
  const vitestArgs = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--') {
      vitestArgs.push(...argv.slice(i + 1));
      break;
    }
    if (!arg.startsWith('--')) {
      // bun run strips the "--" before the script sees it, so a plain argument is a vitest argument too.
      vitestArgs.push(arg);
      continue;
    }
    const eq = arg.indexOf('=');
    const name = eq === -1 ? arg.slice(2) : arg.slice(2, eq);
    const value = eq === -1 ? argv[++i] : arg.slice(eq + 1);
    if (value === undefined || value === '') throw new Error(`option --${name} needs a value`);
    options[name] = value;
  }
  return { options, vitestArgs };
}

/** The per-user cache folder for the binaries. Fails when the platform gives no base folder. */
export function defaultCacheDir(platform, env, home) {
  if (platform === 'win32') {
    if (!env.LOCALAPPDATA) throw new Error('LOCALAPPDATA is not set: pass --cache-dir or set MEMORYJS_PG_CACHE');
    return join(env.LOCALAPPDATA, 'memoryjs', 'postgres-cache');
  }
  if (platform === 'darwin') return join(home, 'Library', 'Caches', 'memoryjs', 'postgres-cache');
  return join(env.XDG_CACHE_HOME || join(home, '.cache'), 'memoryjs', 'postgres-cache');
}

/** Merge arguments, environment variables and defaults, in that order of priority. */
export function resolveConfig(argv, env, platform, arch, home) {
  const { options, vitestArgs } = parseArgs(argv);
  const pick = (option, variable, fallback) => options[option] ?? env[variable] ?? fallback;
  const number = (text, label) => {
    const value = Number(text);
    if (!Number.isInteger(value) || value < 0) throw new Error(`${label} must be a non-negative integer, got "${text}"`);
    return value;
  };
  const target = TARGETS[`${platform}-${arch}`];
  if (!target) throw new Error(`no PostgreSQL binaries for ${platform}-${arch}; supported: ${Object.keys(TARGETS).join(', ')}`);
  const version = pick('pg-version', 'MEMORYJS_PG_VERSION', DEFAULTS.version);
  if (!/^\d+\.\d+(\.\d+)?$/.test(version)) throw new Error(`PostgreSQL version must look like 18.7.0, got "${version}"`);
  return {
    version,
    target,
    cacheDir: resolve(pick('cache-dir', 'MEMORYJS_PG_CACHE', defaultCacheDir(platform, env, home))),
    port: number(pick('port', 'MEMORYJS_PG_PORT', DEFAULTS.port), 'port'),
    mirror: pick('mirror', 'MEMORYJS_PG_MIRROR', DEFAULTS.mirror).replace(/\/+$/, ''),
    pgClientVersion: pick('pg-client-version', 'MEMORYJS_PG_CLIENT_VERSION', DEFAULTS.pgClientVersion),
    startTimeoutSeconds: number(pick('start-timeout', 'MEMORYJS_PG_START_TIMEOUT', DEFAULTS.startTimeoutSeconds), 'start timeout'),
    initTimeoutSeconds: number(pick('init-timeout', 'MEMORYJS_PG_INIT_TIMEOUT', DEFAULTS.initTimeoutSeconds), 'init timeout'),
    tar: env.MEMORYJS_PG_TAR || undefined,
    vitestArgs: vitestArgs.length > 0 ? vitestArgs : [DEFAULTS.filter],
  };
}

/** Maven Central URL of the binaries jar, without the `.jar` suffix. */
export function artifactBase(config) {
  const name = `embedded-postgres-binaries-${config.target}`;
  return `${config.mirror}/io/zonky/test/postgres/${name}/${config.version}/${name}-${config.version}`;
}

/**
 * Read one entry from a zip archive held in memory: the first entry whose name matches.
 * Handles stored and deflated entries, which is all that the binaries jar holds.
 */
export function readZipEntry(zip, namePattern) {
  const eocd = zip.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd === -1) throw new Error('not a zip archive: no end-of-directory record');
  const entries = zip.readUInt16LE(eocd + 10);
  let offset = zip.readUInt32LE(eocd + 16);
  for (let i = 0; i < entries; i++) {
    if (zip.readUInt32LE(offset) !== 0x02014b50) throw new Error('zip central directory is damaged');
    const method = zip.readUInt16LE(offset + 10);
    const compressedSize = zip.readUInt32LE(offset + 20);
    const nameLength = zip.readUInt16LE(offset + 28);
    const extraLength = zip.readUInt16LE(offset + 30);
    const commentLength = zip.readUInt16LE(offset + 32);
    const localOffset = zip.readUInt32LE(offset + 42);
    const name = zip.toString('utf8', offset + 46, offset + 46 + nameLength);
    if (namePattern.test(name)) {
      const dataStart = localOffset + 30 + zip.readUInt16LE(localOffset + 26) + zip.readUInt16LE(localOffset + 28);
      const data = zip.subarray(dataStart, dataStart + compressedSize);
      if (method === 0) return { name, data };
      if (method === 8) return { name, data: inflateRawSync(data) };
      throw new Error(`zip entry ${name} uses unsupported method ${method}`);
    }
    offset += 46 + nameLength + extraLength + commentLength;
  }
  throw new Error(`zip archive has no entry that matches ${namePattern}`);
}

const log = (message) => console.log(`[test-postgres] ${message}`);

// ---------------------------------------------------------------------------------------------
// Steps that touch the machine. Each fails loudly; none falls back to a built-in name or path.
// ---------------------------------------------------------------------------------------------

async function fetchBuffer(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`GET ${url} failed: HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

function tarProgram(config) {
  if (config.tar) return config.tar;
  if (process.platform !== 'win32') return 'tar';
  if (!process.env.SystemRoot) throw new Error('SystemRoot is not set: set MEMORYJS_PG_TAR to a tar program that reads .txz');
  return join(process.env.SystemRoot, 'System32', 'tar.exe');
}

/** Download, verify and unpack the server binaries once. Returns the folder that holds bin/. */
async function ensureBinaries(config) {
  const home = join(config.cacheDir, `postgres-${config.version}-${config.target}`);
  const marker = join(home, '.complete');
  if (existsSync(marker)) {
    log(`binaries: cached ${config.version} ${config.target}`);
    return home;
  }
  const base = artifactBase(config);
  log(`binaries: downloading ${config.version} ${config.target} from ${config.mirror}`);
  const jar = await fetchBuffer(`${base}.jar`);
  const expected = (await fetchBuffer(`${base}.jar.sha256`)).toString('utf8').trim().split(/\s+/)[0].toLowerCase();
  const actual = createHash('sha256').update(jar).digest('hex');
  if (actual !== expected) throw new Error(`SHA-256 mismatch for ${base}.jar: expected ${expected}, got ${actual}`);
  log(`binaries: ${(jar.length / 1048576).toFixed(1)} MB, SHA-256 ${actual.slice(0, 16)}... matches Maven Central`);

  const { data } = readZipEntry(jar, /\.txz$/);
  const partial = `${home}.partial-${process.pid}`;
  rmSync(partial, { recursive: true, force: true });
  mkdirSync(partial, { recursive: true });
  const archive = join(partial, 'postgres.txz');
  writeFileSync(archive, data);
  const unpacked = join(partial, 'server');
  mkdirSync(unpacked);
  const tar = spawnSync(tarProgram(config), ['-xf', archive, '-C', unpacked], { stdio: 'inherit', windowsHide: true });
  if (tar.error || tar.status !== 0) {
    throw new Error(`could not unpack the binaries with "${tarProgram(config)}" (${tar.error?.message ?? `exit ${tar.status}`}); set MEMORYJS_PG_TAR to a tar program that reads .txz`);
  }
  rmSync(archive);
  writeFileSync(join(unpacked, '.complete'), `${actual}\n`);
  rmSync(home, { recursive: true, force: true });
  renameSync(unpacked, home);
  rmSync(partial, { recursive: true, force: true });
  log('binaries: unpacked');
  return home;
}

/** Find `pg`: the repository's own copy, else a copy installed in the cache folder. */
function ensurePgClient(config) {
  try {
    const resolved = createRequire(join(root, 'package.json')).resolve('pg');
    log('pg client: repository copy');
    return { entry: resolved, alias: undefined };
  } catch {
    // Not installed in the repository: pg is an optional peer dependency.
  }
  const dir = join(config.cacheDir, `pg-client-${config.pgClientVersion}`);
  const requireFromCache = createRequire(join(dir, 'package.json'));
  const find = () => {
    try {
      return requireFromCache.resolve('pg');
    } catch {
      return undefined;
    }
  };
  let entry = find();
  if (!entry) {
    log(`pg client: installing pg@${config.pgClientVersion} in the cache folder`);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'package.json'), '{"private":true}\n');
    const args = ['install', `pg@${config.pgClientVersion}`, '--prefix', dir, '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel=error'];
    // On Windows npm is a .cmd file, which Node starts only through a shell: one quoted command string.
    const install = process.platform === 'win32'
      ? spawnSync(`npm.cmd ${args.map((a) => `"${a}"`).join(' ')}`, { stdio: 'inherit', shell: true, windowsHide: true })
      : spawnSync('npm', args, { stdio: 'inherit', windowsHide: true });
    if (install.error || install.status !== 0) throw new Error(`npm install pg failed (${install.error?.message ?? `exit ${install.status}`})`);
    entry = find();
    if (!entry) throw new Error('pg is not resolvable after npm install');
  }
  return { entry, alias: entry };
}

function freePort() {
  return new Promise((resolvePort, reject) => {
    const probe = createServer();
    probe.once('error', reject);
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close(() => resolvePort(port));
    });
  });
}

const exe = (name) => (process.platform === 'win32' ? `${name}.exe` : name);
const sleepSync = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

/** Run a server tool with its output in a file: a pipe would stay open while the server runs. */
function runTool(binary, args, outputFile, timeoutMs) {
  const fd = openSync(outputFile, 'a');
  try {
    return spawnSync(binary, args, { stdio: ['ignore', fd, fd], windowsHide: true, timeout: timeoutMs });
  } finally {
    closeSync(fd);
  }
}

const readText = (file) => (existsSync(file) ? readFileSync(file, 'utf8') : '');
const tailOf = (file, lines = 25) => readText(file).trimEnd().split(/\r?\n/).slice(-lines).join('\n');

function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === 'EPERM';
  }
}

function postmasterPid(dataDir) {
  const text = readText(join(dataDir, 'postmaster.pid'));
  const pid = Number.parseInt(text.split(/\r?\n/)[0], 10);
  return Number.isInteger(pid) && pid > 0 ? pid : undefined;
}

// ---------------------------------------------------------------------------------------------
// Run state and the cleanup that always runs.
// ---------------------------------------------------------------------------------------------

const run = { runDir: undefined, dataDir: undefined, pgCtl: undefined, ctlLog: undefined, startedPid: undefined, child: undefined, cleaned: false, interrupted: false };

/** Stop the server and delete the run folder. Safe to call twice; never throws. */
export function cleanup() {
  if (run.cleaned) return;
  run.cleaned = true;
  try {
    if (run.dataDir && run.pgCtl && existsSync(join(run.dataDir, 'postmaster.pid'))) {
      const stop = (mode) => runTool(run.pgCtl, ['-D', run.dataDir, '-m', mode, '-w', '-t', '20', 'stop'], run.ctlLog, 40000);
      if (stop('fast').status !== 0) stop('immediate');
      const pid = postmasterPid(run.dataDir) ?? run.startedPid;
      if (pid && isAlive(pid)) {
        try {
          process.kill(pid);
        } catch {
          // The process ended between the check and the kill.
        }
        for (let i = 0; i < 50 && isAlive(pid); i++) sleepSync(100);
      }
    }
    if (run.startedPid) log(`server pid ${run.startedPid}: ${isAlive(run.startedPid) ? 'STILL ALIVE' : 'stopped'}`);
  } catch (error) {
    console.error(`[test-postgres] cleanup: stop failed: ${error.message}`);
  }
  try {
    if (run.runDir) rmSync(run.runDir, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 });
    if (run.runDir) log(`run folder removed: ${!existsSync(run.runDir)}`);
  } catch (error) {
    console.error(`[test-postgres] cleanup: could not remove the run folder: ${error.message}`);
  }
}

function checkNotInterrupted() {
  if (run.interrupted) throw new Error('interrupted');
}

for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(signal, () => {
    run.interrupted = true;
    run.child?.kill();
  });
}
process.on('exit', cleanup);

// ---------------------------------------------------------------------------------------------
// The run.
// ---------------------------------------------------------------------------------------------

function initServer(config, binaries, password, user) {
  const stamp = `${process.pid}-${randomBytes(4).toString('hex')}`;
  run.runDir = join(config.cacheDir, 'runs', `run-${stamp}`);
  run.dataDir = join(run.runDir, 'data');
  run.ctlLog = join(run.runDir, 'pg_ctl.log');
  run.pgCtl = join(binaries, 'bin', exe('pg_ctl'));
  mkdirSync(run.runDir, { recursive: true });
  for (const tool of ['initdb', 'pg_ctl', 'postgres']) {
    if (!existsSync(join(binaries, 'bin', exe(tool)))) throw new Error(`${exe(tool)} is missing from ${join(binaries, 'bin')}`);
  }
  const passwordFile = join(run.runDir, 'password.txt');
  writeFileSync(passwordFile, `${password}\n`, { mode: 0o600 });
  try {
    const began = Date.now();
    const initdb = runTool(join(binaries, 'bin', exe('initdb')),
      ['-D', run.dataDir, '-U', user, `--pwfile=${passwordFile}`, '--auth=scram-sha-256', '-E', 'UTF8', '--no-locale', '--no-sync'],
      run.ctlLog, config.initTimeoutSeconds * 1000);
    if (initdb.error || initdb.status !== 0) throw new Error(`initdb failed (${initdb.error?.message ?? `exit ${initdb.status}`}):\n${tailOf(run.ctlLog)}`);
    log(`initdb: ${((Date.now() - began) / 1000).toFixed(1)} s`);
  } finally {
    rmSync(passwordFile, { force: true });
  }
}

/** Start the server on `port`. Throws, with the server log, when it does not accept connections. */
function startServer(config, port) {
  appendFileSync(join(run.dataDir, 'postgresql.conf'), [
    '',
    '# memoryjs test server: loopback only, no durability (throwaway data)',
    `listen_addresses = '127.0.0.1'`,
    `port = ${port}`,
    `unix_socket_directories = ''`,
    'fsync = off',
    'synchronous_commit = off',
    'full_page_writes = off',
    '',
  ].join('\n'));
  const serverLog = join(run.runDir, 'server.log');
  const start = runTool(run.pgCtl, ['-D', run.dataDir, '-l', serverLog, '-w', '-t', String(config.startTimeoutSeconds), 'start'],
    run.ctlLog, (config.startTimeoutSeconds + 30) * 1000);
  run.startedPid = postmasterPid(run.dataDir);
  if (start.error || start.status !== 0) {
    throw new Error(`server did not start on 127.0.0.1:${port} (${start.error?.message ?? `exit ${start.status}`}):\n${tailOf(run.ctlLog)}\n${tailOf(serverLog)}`);
  }
}

async function createDatabase(pgEntry, port, user, password, database) {
  const { Client } = createRequire(pgEntry)('pg');
  const client = new Client({ host: '127.0.0.1', port, user, password, database: 'postgres' });
  await client.connect();
  try {
    await client.query(`CREATE DATABASE "${database}"`);
    const version = await client.query('SELECT version() AS version');
    return String(version.rows[0].version);
  } finally {
    await client.end();
  }
}

function runVitest(config, env) {
  const vitest = join(root, 'node_modules', 'vitest', 'vitest.mjs');
  if (!existsSync(vitest)) throw new Error('vitest is not installed: run "bun install"');
  return new Promise((resolveCode, reject) => {
    run.child = spawn(process.execPath, [vitest, 'run', '--config', 'vitest.postgres.config.ts', ...config.vitestArgs], {
      cwd: root, env, stdio: 'inherit', windowsHide: true,
    });
    run.child.once('error', reject);
    run.child.once('close', (code, signal) => resolveCode(code ?? (signal ? 130 : 1)));
  });
}

export async function main(argv, env) {
  const config = resolveConfig(argv, env, process.platform, process.arch, homedir());
  let exitCode = 1;
  try {
    mkdirSync(config.cacheDir, { recursive: true });
    const pg = ensurePgClient(config);
    checkNotInterrupted();
    const binaries = await ensureBinaries(config);
    checkNotInterrupted();

    const user = `mjs_${randomBytes(4).toString('hex')}`;
    const database = `mjs_${randomBytes(4).toString('hex')}`;
    const password = randomBytes(24).toString('base64url');
    initServer(config, binaries, password, user);
    checkNotInterrupted();

    let port = config.port;
    for (let attempt = 1; ; attempt++) {
      if (config.port === 0) port = await freePort();
      try {
        startServer(config, port);
        break;
      } catch (error) {
        // A free port can be taken between the probe and the start. A fixed port is not retried.
        if (config.port !== 0 || attempt >= 3) throw error;
        log(`start on port ${port} failed, trying another port`);
        rmSync(join(run.dataDir, 'postmaster.pid'), { force: true });
      }
    }
    checkNotInterrupted();
    const versionString = await createDatabase(pg.entry, port, user, password, database);
    log(`server: ${versionString}`);
    log(`server: 127.0.0.1:${port} database ${database}, pid ${run.startedPid}`);
    checkNotInterrupted();

    const childEnv = {
      ...env,
      MEMORYJS_TEST_PG_URL: `postgres://${user}:${password}@127.0.0.1:${port}/${database}`,
      MEMORYJS_TEST_PG_CTL: run.pgCtl,
      MEMORYJS_TEST_PG_DATA: run.dataDir,
    };
    if (pg.alias) childEnv.MEMORYJS_TEST_PG_MODULE = pg.alias;
    exitCode = await runVitest(config, childEnv);
  } catch (error) {
    if (!run.interrupted) console.error(`[test-postgres] ${error.message}`);
  } finally {
    cleanup();
  }
  return run.interrupted ? 130 : exitCode;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2), process.env).then((code) => process.exit(code), (error) => {
    console.error(`[test-postgres] ${error.message}`);
    process.exit(1);
  });
}
