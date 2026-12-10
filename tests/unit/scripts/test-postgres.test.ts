/**
 * scripts/test-postgres.mjs: the parts that need no server and no network.
 *
 * The script's value is that it runs on a machine with no PostgreSQL. These tests pin the
 * configuration order (argument, then environment variable, then default), the pinned checksums
 * and the refusal of an unverified or insecure download, the zip reader that lifts the .txz
 * archive out of the jar, the archive path checks, and the clean-up of run folders that a killed
 * run left behind. A last group pins that the module can be imported on every platform and has no
 * side effect when it is.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { deflateRawSync } from 'node:zlib';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';
import {
  PINNED_SHA256,
  artifactBase,
  assertSafeEntryNames,
  assertTreeInside,
  defaultCacheDir,
  fetchBuffer,
  npmInvocation,
  parseArgs,
  readZipEntry,
  reapStaleRuns,
  resolveConfig,
} from '../../../scripts/test-postgres.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '../../..');
const scriptPath = resolve(root, 'scripts/test-postgres.mjs');

const resolveFor = (argv: string[], env: Record<string, string> = {}, platform = 'linux', arch = 'x64') =>
  resolveConfig(argv, env, platform, arch, '/srv/acct');

afterEach(() => cleanupTempDirs());

/** Build a one-entry zip in memory. The CRC is not read by the script, so it is left at zero. */
function makeZip(name: string, content: Buffer, method: 0 | 8): Buffer {
  const data = method === 8 ? deflateRawSync(content) : content;
  const fileName = Buffer.from(name);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(method, 8);
  local.writeUInt32LE(data.length, 18);
  local.writeUInt32LE(content.length, 22);
  local.writeUInt16LE(fileName.length, 26);
  const central = Buffer.alloc(46);
  central.writeUInt32LE(0x02014b50, 0);
  central.writeUInt16LE(method, 10);
  central.writeUInt32LE(data.length, 20);
  central.writeUInt32LE(content.length, 24);
  central.writeUInt16LE(fileName.length, 28);
  central.writeUInt32LE(0, 42);
  const directoryOffset = local.length + fileName.length + data.length;
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(1, 8);
  end.writeUInt16LE(1, 10);
  end.writeUInt32LE(central.length + fileName.length, 12);
  end.writeUInt32LE(directoryOffset, 16);
  return Buffer.concat([local, fileName, data, central, fileName, end]);
}

describe('test-postgres script: options', () => {
  it('reads --name value, --name=value and flags, and keeps what follows -- for vitest', () => {
    const { options, vitestArgs } = parseArgs(['--port', '5544', '--pg-version=17.2.0', '--trust-mirror-checksum', '--', 'tests/x.test.ts', '-t', 'name']);
    expect(options).toEqual({ port: '5544', 'pg-version': '17.2.0', 'trust-mirror-checksum': '1' });
    expect(vitestArgs).toEqual(['tests/x.test.ts', '-t', 'name']);
  });

  it('passes a plain argument to vitest and refuses an option without a value', () => {
    expect(parseArgs(['tests/x.test.ts', '--port', '1'])).toEqual({ options: { port: '1' }, vitestArgs: ['tests/x.test.ts'] });
    expect(() => parseArgs(['--port'])).toThrow(/needs a value/);
    expect(() => parseArgs(['--port='])).toThrow(/needs a value/);
  });

  it('applies the argument, then the environment variable, then the default', () => {
    expect(resolveFor([]).version).toBe('18.7.0');
    expect(resolveFor([], { MEMORYJS_PG_VERSION: '17.2.0', MEMORYJS_PG_TRUST_MIRROR_CHECKSUM: '1' }).version).toBe('17.2.0');
    expect(resolveFor(['--pg-version', '16.4.0', '--trust-mirror-checksum'], { MEMORYJS_PG_VERSION: '17.2.0' }).version).toBe('16.4.0');
    expect(resolveFor([]).port).toBe(0);
    expect(resolveFor([], { MEMORYJS_PG_PORT: '5544' }).port).toBe(5544);
    expect(resolveFor([], { MEMORYJS_PG_MAX_UNPACKED_MB: '2' }).maxUnpackedBytes).toBe(2 * 1048576);
  });

  it('uses the default test filter only when no vitest argument is given', () => {
    expect(resolveFor([]).vitestArgs).toEqual(['tests/integration/postgres-']);
    expect(resolveFor(['--', 'other.test.ts']).vitestArgs).toEqual(['other.test.ts']);
  });

  it('fails loudly on a bad value, a bad version and an unsupported platform', () => {
    expect(() => resolveFor(['--port', 'abc'])).toThrow(/port must be a non-negative integer/);
    expect(() => resolveFor(['--pg-version', 'latest'])).toThrow(/must look like/);
    expect(() => resolveFor([], {}, 'freebsd', 'x64')).toThrow(/no PostgreSQL binaries for freebsd-x64/);
  });

  it('accepts only a plain version number for the pg client, which reaches the npm command line', () => {
    expect(resolveFor(['--pg-client-version', '8.24.0']).pgClientVersion).toBe('8.24.0');
    expect(resolveFor([], { MEMORYJS_PG_CLIENT_VERSION: '9.0.0-beta.1' }).pgClientVersion).toBe('9.0.0-beta.1');
    for (const bad of ['8.23.1 && calc', '8.23.1;rm', '^8', 'latest', '8.23.1"', '$(x)', '8.23.1\n']) {
      expect(() => resolveFor(['--pg-client-version', bad])).toThrow(/pg client version must look like/);
    }
  });

  it('maps each supported platform to its Maven Central name', () => {
    expect(resolveFor([], { LOCALAPPDATA: 'C:/L' }, 'win32', 'x64').target).toBe('windows-amd64');
    expect(resolveFor([], {}, 'linux', 'arm64').target).toBe('linux-arm64v8');
    expect(resolveFor([], {}, 'darwin', 'arm64').target).toBe('darwin-arm64v8');
  });
});

describe('test-postgres script: checksum and mirror', () => {
  it('pins a SHA-256 for the default version on every platform', () => {
    const table = PINNED_SHA256['18.7.0'] as Record<string, string>;
    expect(Object.keys(table).sort()).toEqual(['darwin-amd64', 'darwin-arm64v8', 'linux-amd64', 'linux-arm64v8', 'windows-amd64']);
    for (const hash of Object.values(table)) expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(resolveFor([], {}, 'linux', 'x64')).toMatchObject({ expectedSha256: table['linux-amd64'], sha256Source: 'pinned' });
    expect(resolveFor([], { LOCALAPPDATA: 'C:/L' }, 'win32', 'x64')).toMatchObject({ expectedSha256: table['windows-amd64'], sha256Source: 'pinned' });
  });

  it('keeps the pinned hash when only the mirror changes', () => {
    const config = resolveFor(['--mirror', 'https://mirror.example/maven']);
    expect(config.sha256Source).toBe('pinned');
  });

  it('refuses a version without a pinned hash unless a hash or the opt-in flag is given', () => {
    expect(() => resolveFor(['--pg-version', '17.2.0'])).toThrow(/no pinned SHA-256 for PostgreSQL 17\.2\.0/);
    const hash = 'ab'.repeat(32);
    expect(resolveFor(['--pg-version', '17.2.0', '--sha256', hash.toUpperCase()])).toMatchObject({ expectedSha256: hash, sha256Source: 'option' });
    expect(resolveFor(['--pg-version', '17.2.0'], { MEMORYJS_PG_SHA256: hash })).toMatchObject({ expectedSha256: hash, sha256Source: 'option' });
    expect(resolveFor(['--pg-version', '17.2.0', '--trust-mirror-checksum'])).toMatchObject({ expectedSha256: undefined, sha256Source: 'mirror' });
    expect(() => resolveFor(['--sha256', 'abc'])).toThrow(/64 hexadecimal digits/);
  });

  it('refuses a mirror that is not https unless the option allows it', () => {
    expect(() => resolveFor(['--mirror', 'http://mirror.example/maven'])).toThrow(/not https/);
    expect(() => resolveFor(['--mirror', 'ftp://mirror.example/maven'])).toThrow(/not https/);
    expect(() => resolveFor(['--mirror', 'not a url'])).toThrow(/must be an https URL/);
    expect(resolveFor(['--mirror', 'http://mirror.example/maven', '--allow-insecure-mirror']).allowInsecureMirror).toBe(true);
    expect(() => resolveFor(['--mirror', 'ftp://mirror.example/maven', '--allow-insecure-mirror'])).toThrow(/not https/);
  });

  it('builds the artifact address from the mirror, platform and version', () => {
    const config = resolveFor(['--mirror', 'https://mirror.example/maven/', '--pg-version', '17.2.0', '--trust-mirror-checksum'], {}, 'linux', 'x64');
    expect(artifactBase(config)).toBe(
      'https://mirror.example/maven/io/zonky/test/postgres/embedded-postgres-binaries-linux-amd64/17.2.0/embedded-postgres-binaries-linux-amd64-17.2.0',
    );
  });

  it('derives a per-user cache folder and fails when the platform gives no base folder', () => {
    expect(defaultCacheDir('win32', { LOCALAPPDATA: 'C:/Local' }, '/h').replaceAll('\\', '/')).toBe('C:/Local/memoryjs/postgres-cache');
    expect(defaultCacheDir('darwin', {}, '/srv/acct').replaceAll('\\', '/')).toBe('/srv/acct/Library/Caches/memoryjs/postgres-cache');
    expect(defaultCacheDir('linux', { XDG_CACHE_HOME: '/x' }, '/h').replaceAll('\\', '/')).toBe('/x/memoryjs/postgres-cache');
    expect(defaultCacheDir('linux', {}, '/srv/acct').replaceAll('\\', '/')).toBe('/srv/acct/.cache/memoryjs/postgres-cache');
    expect(() => defaultCacheDir('win32', {}, '/h')).toThrow(/LOCALAPPDATA/);
  });
});

describe('test-postgres script: downloads', () => {
  const answer = (status: number, body: string | null, headers: Record<string, string> = {}) =>
    new Response(body, { status, headers });
  const fake = (...responses: Response[]) => {
    const urls: string[] = [];
    const queue = [...responses];
    const impl = async (url: URL) => {
      urls.push(String(url));
      return queue.shift() as Response;
    };
    return { impl: impl as unknown as typeof fetch, urls };
  };

  it('returns the body of an https answer and follows an https redirect', async () => {
    const { impl, urls } = fake(answer(302, null, { location: '/moved/jar' }), answer(200, 'jar bytes'));
    const body = await fetchBuffer('https://repo.example/a/jar', { maxBytes: 100 }, impl);
    expect(body.toString()).toBe('jar bytes');
    expect(urls).toEqual(['https://repo.example/a/jar', 'https://repo.example/moved/jar']);
  });

  it('refuses an http URL, and a redirect from https to http', async () => {
    await expect(fetchBuffer('http://repo.example/jar', {}, fake().impl)).rejects.toThrow(/must use https/);
    const { impl } = fake(answer(301, null, { location: 'http://evil.example/jar' }));
    await expect(fetchBuffer('https://repo.example/jar', {}, impl)).rejects.toThrow(/refusing http URL/);
  });

  it('follows an http mirror only when the caller allowed it, and never lets https drop to http', async () => {
    const { impl } = fake(answer(302, null, { location: 'http://other.example/jar' }), answer(200, 'ok'));
    expect((await fetchBuffer('http://repo.example/jar', { allowInsecure: true }, impl)).toString()).toBe('ok');
    const down = fake(answer(302, null, { location: 'http://evil.example/jar' }));
    await expect(fetchBuffer('https://repo.example/jar', { allowInsecure: true }, down.impl)).rejects.toThrow(/refusing http URL/);
  });

  it('refuses a body above the limit, a failed request, a redirect loop and a redirect with no target', async () => {
    await expect(fetchBuffer('https://repo.example/jar', { maxBytes: 4 }, fake(answer(200, 'too long a body')).impl)).rejects.toThrow(/larger than the limit/);
    await expect(fetchBuffer('https://repo.example/jar', {}, fake(answer(404, 'no')).impl)).rejects.toThrow(/HTTP 404/);
    const loop = fake(...Array.from({ length: 4 }, () => answer(302, null, { location: '/again' })));
    await expect(fetchBuffer('https://repo.example/jar', { maxRedirects: 2 }, loop.impl)).rejects.toThrow(/more than 2 redirects/);
    await expect(fetchBuffer('https://repo.example/jar', {}, fake(answer(302, null)).impl)).rejects.toThrow(/without a Location/);
  });
});

describe('test-postgres script: archives', () => {
  const payload = Buffer.from('txz bytes '.repeat(50));

  it('reads a stored entry and a deflated entry', () => {
    for (const method of [0, 8] as const) {
      const entry = readZipEntry(makeZip('postgres-linux-x86_64.txz', payload, method), /\.txz$/);
      expect(entry.name).toBe('postgres-linux-x86_64.txz');
      expect(entry.data.equals(payload)).toBe(true);
    }
  });

  it('fails when no entry matches and when the input is not a zip', () => {
    expect(() => readZipEntry(makeZip('a.txt', payload, 0), /\.txz$/)).toThrow(/no entry that matches/);
    expect(() => readZipEntry(Buffer.from('not a zip at all'), /\.txz$/)).toThrow(/not a zip archive/);
  });

  it('refuses an entry that inflates to more than the limit, and one that is cut short', () => {
    const bomb = makeZip('postgres.txz', Buffer.alloc(200_000), 8);
    expect(readZipEntry(bomb, /\.txz$/, { maxOutputLength: 200_000 }).data).toHaveLength(200_000);
    expect(() => readZipEntry(bomb, /\.txz$/, { maxOutputLength: 1000 })).toThrow(/inflates to more than 1000 bytes/);
    expect(() => readZipEntry(makeZip('postgres.txz', payload, 0), /\.txz$/, { maxOutputLength: 10 })).toThrow(/larger than 10 bytes/);
    const whole = makeZip('postgres.txz', payload, 0);
    const cut = Buffer.concat([whole.subarray(0, 40), whole.subarray(whole.length - 68)]);
    expect(() => readZipEntry(cut, /\.txz$/)).toThrow();
  });

  it('refuses archive entry names that leave the target folder', () => {
    expect(() => assertSafeEntryNames(['bin/', 'bin/postgres', 'lib/./x.so', 'share/a..b'])).not.toThrow();
    for (const bad of ['../x', 'a/../../b', '/etc/x', 'C:/x', 'C:\\x', '..\\x', 'a\\..\\..\\b', '']) {
      expect(() => assertSafeEntryNames(['bin/ok', bad]), bad).toThrow(/unsafe path/);
    }
  });

  it('accepts an unpacked tree and refuses a symbolic link that points outside it', () => {
    const dir = makeTempDir('memoryjs-pgtree-');
    mkdirSync(join(dir, 'bin'));
    writeFileSync(join(dir, 'bin', 'postgres'), 'x');
    expect(() => assertTreeInside(dir)).not.toThrow();
    try {
      symlinkSync(join(dir, '..'), join(dir, 'bin', 'escape'), 'dir');
    } catch {
      return; // creating a link needs a privilege on some Windows setups
    }
    expect(() => assertTreeInside(dir)).toThrow(/points outside/);
  });
});

describe('test-postgres script: npm without a shell', () => {
  it('runs npm-cli.js with node on Windows, npm elsewhere, and the override first', () => {
    const exists = () => true;
    const node = 'C:/tools/node/node.exe';
    expect(npmInvocation('win32', node, {}, exists)).toEqual({ file: node, args: [join('C:/tools/node', 'node_modules', 'npm', 'bin', 'npm-cli.js')] });
    expect(npmInvocation('linux', '/usr/bin/node', {}, exists)).toEqual({ file: 'npm', args: [] });
    expect(npmInvocation('win32', node, { MEMORYJS_PG_NPM_CLI: 'D:/npm-cli.js' }, exists)).toEqual({ file: node, args: ['D:/npm-cli.js'] });
    expect(() => npmInvocation('win32', node, {}, () => false)).toThrow(/MEMORYJS_PG_NPM_CLI/);
  });
});

describe('test-postgres script: run folders that a killed run left behind', () => {
  const dataFile = (pid: number, dataDir: string): string => `${pid}\n${dataDir}\n1700000000\n54321\n`;

  function layout() {
    const cache = makeTempDir('memoryjs-pgreap-');
    const make = (name: string, pidFile?: (dataDir: string) => string): string => {
      const runDir = join(cache, 'runs', name);
      const data = join(runDir, 'data');
      mkdirSync(data, { recursive: true });
      if (pidFile) writeFileSync(join(data, 'postmaster.pid'), pidFile(data));
      return runDir;
    };
    return { cache, make };
  }

  it('stops a live server of a dead run and deletes the folder, and leaves live runs alone', () => {
    const { cache, make } = layout();
    const alive = new Set([101, 200, 300, 400, 600]);
    const stopped: string[] = [];
    const logs: string[] = [];
    const killed = make('run-100-aaaa', (data) => dataFile(200, data));        // dead script, live server, own folder
    const live = make('run-101-bbbb', (data) => dataFile(201, data));          // the script is still running
    const reused = make('run-102-cccc', (data) => dataFile(300, join(data, '..', 'elsewhere', 'data'))); // pid reused by another program
    const empty = make('run-103-dddd');                                        // dead script, no server file
    const stuck = make('run-104-eeee', (data) => dataFile(400, data));         // server that does not stop
    const stale = make('run-105-ffff', (data) => dataFile(999, data));         // pid file of a dead server
    mkdirSync(join(cache, 'runs', 'notes'));                                   // not a run folder
    mkdirSync(join(cache, 'postgres-18.7.0-linux-amd64.partial-500'));         // dead script: remove
    mkdirSync(join(cache, 'postgres-18.7.0-linux-amd64.partial-600'));         // live script: keep

    const summary = reapStaleRuns(cache, {
      isAlive: (pid: number) => alive.has(pid),
      stopServer: (dataDir: string) => {
        stopped.push(dataDir);
        if (dataDir.includes('run-100-')) alive.delete(200);
      },
      remove: (path: string) => rmSync(path, { recursive: true, force: true }),
      log: (message: string) => logs.push(message),
    });

    expect(stopped).toEqual([join(killed, 'data'), join(stuck, 'data')]);
    expect(summary.stopped).toEqual([200]);
    expect(existsSync(killed)).toBe(false);
    expect(existsSync(live)).toBe(true);
    expect(existsSync(reused)).toBe(false);
    expect(existsSync(empty)).toBe(false);
    expect(existsSync(stale)).toBe(false);
    expect(existsSync(stuck)).toBe(true);
    expect(existsSync(join(cache, 'runs', 'notes'))).toBe(true);
    expect(existsSync(join(cache, 'postgres-18.7.0-linux-amd64.partial-500'))).toBe(false);
    expect(existsSync(join(cache, 'postgres-18.7.0-linux-amd64.partial-600'))).toBe(true);
    expect(summary.kept).toEqual(['run-101-bbbb', 'run-104-eeee']);
    expect(logs.join('\n')).toMatch(/still alive, folder kept/);
  });

  it('does nothing when the cache has no runs folder', () => {
    const cache = makeTempDir('memoryjs-pgreap-');
    const summary = reapStaleRuns(cache, { isAlive: () => false, stopServer: () => undefined, remove: () => undefined, log: () => undefined });
    expect(summary).toEqual({ stopped: [], removed: [], kept: [] });
  });
});

describe('test-postgres script: importing the module', () => {
  it('has no hashbang: vite cannot import a hashbang file whose line ends with CRLF (a Windows checkout)', () => {
    expect(readFileSync(scriptPath).subarray(0, 2).toString('latin1')).not.toBe('#!');
  });

  it('has no side effect: no signal or exit handler, and the process ends by itself', () => {
    const code = [
      `const names = ['exit', 'SIGINT', 'SIGTERM', 'SIGHUP'];`,
      `const before = names.map((name) => process.listenerCount(name));`,
      `await import(${JSON.stringify(pathToFileURL(scriptPath).href)});`,
      `const after = names.map((name) => process.listenerCount(name));`,
      `console.log(JSON.stringify({ before, after }));`,
    ].join('\n');
    const out = execFileSync(process.execPath, ['--input-type=module', '-e', code], { encoding: 'utf8', timeout: 30_000 });
    const { before, after } = JSON.parse(out) as { before: number[]; after: number[] };
    expect(after).toEqual(before);
  });
});
