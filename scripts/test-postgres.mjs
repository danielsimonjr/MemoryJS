// Run the PostgreSQL integration tests against a real, portable PostgreSQL server.
//
// The machine needs no PostgreSQL install, no service, no Docker and no PATH change. The script:
//   1. finds the `pg` client package: the repository's own copy, else one that it installs in
//      the cache folder (`pg` stays an optional peer dependency of the package);
//   2. downloads the PostgreSQL server binaries for this platform from Maven Central (the
//      zonky.io `embedded-postgres-binaries` artifacts), refuses a jar whose SHA-256 is not the
//      pinned one, and unpacks it in the cache folder, once;
//   3. stops and deletes the run folders that a killed earlier run left behind, then runs
//      `initdb` in a new run folder, starts the server on 127.0.0.1 and a free port with a
//      password made for this run, and creates a throwaway database;
//   4. runs vitest on the PostgreSQL integration tests. MEMORYJS_TEST_PG_URL is set for that
//      child process only;
//   5. ALWAYS stops the server and deletes the run folder: after a pass, after a failure, after
//      an error and after Ctrl-C.
//
// This file has no hashbang on purpose: a unit test imports it, and vite cannot import a file
// whose first line is a hashbang when the line ends with CRLF (a Windows checkout).
// Importing this module has no side effect: the signal handlers exist only while main() runs.
//
// Usage: node scripts/test-postgres.mjs [options] [vitest arguments]
//   --pg-version <x.y.z>         PostgreSQL version      MEMORYJS_PG_VERSION          default 18.7.0
//   --sha256 <hex>               expected jar SHA-256    MEMORYJS_PG_SHA256           default: the pinned value
//   --trust-mirror-checksum      trust the .sha256 that the mirror serves (a version without a pinned value)
//                                                        MEMORYJS_PG_TRUST_MIRROR_CHECKSUM=1
//   --cache-dir <dir>            binaries cache folder   MEMORYJS_PG_CACHE            default: per-user cache folder
//   --port <n>                   server port, 0 = free   MEMORYJS_PG_PORT             default 0
//   --mirror <url>               Maven repository root   MEMORYJS_PG_MIRROR           default https://repo1.maven.org/maven2
//   --allow-insecure-mirror      accept an http mirror   MEMORYJS_PG_ALLOW_INSECURE_MIRROR=1
//   --pg-client-version <x.y.z>  `pg` version to install MEMORYJS_PG_CLIENT_VERSION   default 8.23.1
//   --start-timeout <seconds>    server start deadline   MEMORYJS_PG_START_TIMEOUT    default 120
//   --init-timeout <seconds>     initdb deadline         MEMORYJS_PG_INIT_TIMEOUT     default 300
//   --max-download-mb <n>        largest jar to accept   MEMORYJS_PG_MAX_DOWNLOAD_MB  default 256
//   --max-unpacked-mb <n>        largest .txz to inflate MEMORYJS_PG_MAX_UNPACKED_MB  default 1024
//   --download-timeout <seconds> one download deadline   MEMORYJS_PG_DOWNLOAD_TIMEOUT default 600
//   MEMORYJS_PG_TAR              tar program that reads .txz (default: system tar)
//   MEMORYJS_PG_NPM_CLI          npm-cli.js to run with this node (default: beside node on Windows, `npm` elsewhere)
// Other arguments (a test file, a -t name filter, and anything after `--`) go to vitest in place
// of the default test filter.
//
// Exit code: the vitest exit code, 130 after Ctrl-C, 1 after a script error.
import { spawn, spawnSync } from 'node:child_process';
import { createHash, randomBytes } from 'node:crypto';
import {
  appendFileSync, closeSync, existsSync, lstatSync, mkdirSync, openSync, readFileSync, readdirSync, readlinkSync,
  renameSync, rmSync, writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { createServer } from 'node:net';
import { homedir } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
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
  downloadTimeoutSeconds: 600,
  maxDownloadMb: 256,
  maxUnpackedMb: 1024,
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

/**
 * SHA-256 of the binaries jar, by PostgreSQL version and platform. A jar that does not match is
 * refused. Each value is the content of the `.jar.sha256` file that Maven Central publishes next
 * to the jar, read once on 2026-12-10 over https from repo1.maven.org. The Windows value was also
 * compared with `sha256sum` of the jar that ran the tests. Any other version needs --sha256 or
 * --trust-mirror-checksum: a checksum that comes from the same mirror as the jar proves only that
 * the transfer was intact.
 */
export const PINNED_SHA256 = {
  '18.7.0': {
    'windows-amd64': '789d0261833f6c1fc9ea9e0a882ba5ef5d49366144516a44ed6fd7461d08c3f8',
    'linux-amd64': '10a1954a80519c634b59a9c452c3a4c5ea24c409fa0a65ba28b76f36157edecc',
    'linux-arm64v8': '762b7e43792918748e1e19c027f3ea2b294e8574c58a110faeef0e239affac0f',
    'darwin-amd64': 'b30057b89dcf6d9c45b22d1f9acddd1a0c8999193d00e7fad8058b6863c6620b',
    'darwin-arm64v8': '42b3812af4fd991ba3b06378590069b082a5912c77ee35b54b25800fcfc52af1',
  },
};

/** Options that take no value. */
const FLAGS = new Set(['trust-mirror-checksum', 'allow-insecure-mirror']);

/** Read `--name value`, `--name=value` and `--flag` options. Other arguments go to vitest. */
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
    if (FLAGS.has(name) && eq === -1) {
      options[name] = '1';
      continue;
    }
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

const isTruthy = (text) => text === '1' || text === 'true';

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
  const pgClientVersion = pick('pg-client-version', 'MEMORYJS_PG_CLIENT_VERSION', DEFAULTS.pgClientVersion);
  if (!/^\d+\.\d+\.\d+(-[0-9A-Za-z.]+)?$/.test(pgClientVersion)) {
    throw new Error(`pg client version must look like 8.23.1, got "${pgClientVersion}"`);
  }

  const allowInsecureMirror = isTruthy(pick('allow-insecure-mirror', 'MEMORYJS_PG_ALLOW_INSECURE_MIRROR', ''));
  const mirror = pick('mirror', 'MEMORYJS_PG_MIRROR', DEFAULTS.mirror).replace(/\/+$/, '');
  let mirrorUrl;
  try {
    mirrorUrl = new URL(mirror);
  } catch {
    throw new Error(`the mirror must be an https URL, got "${mirror}"`);
  }
  if (mirrorUrl.protocol !== 'https:' && !(allowInsecureMirror && mirrorUrl.protocol === 'http:')) {
    throw new Error(`the mirror "${mirror}" is not https: a download over http can be changed on the way. Use --allow-insecure-mirror only for a mirror on a trusted network`);
  }

  // Where the expected SHA-256 of the jar comes from: the option, the pinned table, or (opt in) the mirror.
  const explicit = pick('sha256', 'MEMORYJS_PG_SHA256', undefined);
  if (explicit !== undefined && !/^[0-9a-fA-F]{64}$/.test(explicit)) throw new Error('--sha256 must be 64 hexadecimal digits');
  const trustMirrorChecksum = isTruthy(pick('trust-mirror-checksum', 'MEMORYJS_PG_TRUST_MIRROR_CHECKSUM', ''));
  const pinned = PINNED_SHA256[version]?.[target];
  let expectedSha256;
  let sha256Source;
  if (explicit) {
    expectedSha256 = explicit.toLowerCase();
    sha256Source = 'option';
  } else if (pinned) {
    expectedSha256 = pinned;
    sha256Source = 'pinned';
  } else if (trustMirrorChecksum) {
    sha256Source = 'mirror';
  } else {
    throw new Error(`no pinned SHA-256 for PostgreSQL ${version} on ${target}: pass --sha256 <hex> (or MEMORYJS_PG_SHA256), or opt in with --trust-mirror-checksum to accept the checksum that the mirror serves`);
  }

  return {
    version,
    target,
    cacheDir: resolve(pick('cache-dir', 'MEMORYJS_PG_CACHE', defaultCacheDir(platform, env, home))),
    port: number(pick('port', 'MEMORYJS_PG_PORT', DEFAULTS.port), 'port'),
    mirror,
    allowInsecureMirror,
    expectedSha256,
    sha256Source,
    pgClientVersion,
    startTimeoutSeconds: number(pick('start-timeout', 'MEMORYJS_PG_START_TIMEOUT', DEFAULTS.startTimeoutSeconds), 'start timeout'),
    initTimeoutSeconds: number(pick('init-timeout', 'MEMORYJS_PG_INIT_TIMEOUT', DEFAULTS.initTimeoutSeconds), 'init timeout'),
    downloadTimeoutSeconds: number(pick('download-timeout', 'MEMORYJS_PG_DOWNLOAD_TIMEOUT', DEFAULTS.downloadTimeoutSeconds), 'download timeout'),
    maxDownloadBytes: number(pick('max-download-mb', 'MEMORYJS_PG_MAX_DOWNLOAD_MB', DEFAULTS.maxDownloadMb), 'max download') * 1048576,
    maxUnpackedBytes: number(pick('max-unpacked-mb', 'MEMORYJS_PG_MAX_UNPACKED_MB', DEFAULTS.maxUnpackedMb), 'max unpacked') * 1048576,
    tar: env.MEMORYJS_PG_TAR || undefined,
    npmCli: env.MEMORYJS_PG_NPM_CLI || undefined,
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
 * Handles stored and deflated entries, which is all that the binaries jar holds. A deflated
 * entry that inflates to more than `maxOutputLength` bytes is refused (a zip bomb).
 */
export function readZipEntry(zip, namePattern, { maxOutputLength = DEFAULTS.maxUnpackedMb * 1048576 } = {}) {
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
      if (dataStart + compressedSize > zip.length) throw new Error(`zip entry ${name} is truncated`);
      const data = zip.subarray(dataStart, dataStart + compressedSize);
      if (method === 0) {
        if (data.length > maxOutputLength) throw new Error(`zip entry ${name} is larger than ${maxOutputLength} bytes`);
        return { name, data };
      }
      if (method === 8) {
        try {
          return { name, data: inflateRawSync(data, { maxOutputLength }) };
        } catch (error) {
          if (error.code === 'ERR_BUFFER_TOO_LARGE') throw new Error(`zip entry ${name} inflates to more than ${maxOutputLength} bytes`);
          throw error;
        }
      }
      throw new Error(`zip entry ${name} uses unsupported method ${method}`);
    }
    offset += 46 + nameLength + extraLength + commentLength;
  }
  throw new Error(`zip archive has no entry that matches ${namePattern}`);
}

/** Refuse an archive entry name that could write outside the target folder. */
export function assertSafeEntryNames(names) {
  for (const raw of names) {
    const name = raw.replace(/\\/g, '/');
    if (name === '' || name.startsWith('/') || /^[A-Za-z]:/.test(name) || name.split('/').includes('..')) {
      throw new Error(`the archive holds an unsafe path: "${raw}"`);
    }
  }
}

/** After unpacking: every path is inside `dir`, and every symbolic link points inside `dir`. */
export function assertTreeInside(dir) {
  const base = resolve(dir);
  const inside = (path) => path === base || path.startsWith(base + sep);
  const walk = (current) => {
    for (const entry of readdirSync(current)) {
      const path = join(current, entry);
      if (!inside(resolve(path))) throw new Error(`unpacked path "${path}" is outside ${base}`);
      const stat = lstatSync(path);
      if (stat.isSymbolicLink()) {
        const target = resolve(dirname(path), readlinkSync(path));
        if (!inside(target)) throw new Error(`unpacked link "${path}" points outside ${base}`);
      } else if (stat.isDirectory()) {
        walk(path);
      }
    }
  };
  walk(base);
}

const log = (message) => console.log(`[test-postgres] ${message}`);

// ---------------------------------------------------------------------------------------------
// Downloads.
// ---------------------------------------------------------------------------------------------

/**
 * GET a URL into memory. The URL and every redirect must be https (a redirect to http is refused),
 * unless the mirror itself is http and the caller allowed that. The body may not exceed `maxBytes`.
 */
export async function fetchBuffer(url, { allowInsecure = false, maxBytes, timeoutMs = 600_000, maxRedirects = 5 } = {}, fetchImpl = fetch) {
  let current = new URL(url);
  const insecureStart = current.protocol === 'http:';
  for (let hop = 0; hop <= maxRedirects; hop++) {
    const allowed = current.protocol === 'https:' || (allowInsecure && insecureStart && current.protocol === 'http:');
    if (!allowed) throw new Error(`refusing ${current.protocol.replace(':', '')} URL ${current.origin}: downloads and redirects must use https`);
    const response = await fetchImpl(current, { redirect: 'manual', signal: AbortSignal.timeout(timeoutMs) });
    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get('location');
      if (!location) throw new Error(`GET ${current.href} answered ${response.status} without a Location header`);
      current = new URL(location, current);
      continue;
    }
    if (!response.ok) throw new Error(`GET ${current.href} failed: HTTP ${response.status}`);
    const declared = Number(response.headers.get('content-length'));
    if (maxBytes !== undefined && declared > maxBytes) throw new Error(`${current.href} is ${declared} bytes, more than the limit of ${maxBytes}`);
    const chunks = [];
    let total = 0;
    for await (const chunk of response.body) {
      total += chunk.length;
      if (maxBytes !== undefined && total > maxBytes) throw new Error(`${current.href} is larger than the limit of ${maxBytes} bytes`);
      chunks.push(chunk);
    }
    return Buffer.concat(chunks);
  }
  throw new Error(`more than ${maxRedirects} redirects for ${url}`);
}

const sha256Of = (buffer) => createHash('sha256').update(buffer).digest('hex');

/** The SHA-256 that the jar must have, and where it comes from. */
async function expectedHash(config, base) {
  if (config.expectedSha256) return { hash: config.expectedSha256, source: config.sha256Source };
  const text = (await fetchBuffer(`${base}.jar.sha256`, { allowInsecure: config.allowInsecureMirror, maxBytes: 4096, timeoutMs: config.downloadTimeoutSeconds * 1000 })).toString('utf8');
  const hash = text.trim().split(/\s+/)[0].toLowerCase();
  if (!/^[0-9a-f]{64}$/.test(hash)) throw new Error(`the mirror's .sha256 file does not hold a SHA-256: "${text.slice(0, 80)}"`);
  return { hash, source: 'mirror' };
}

// ---------------------------------------------------------------------------------------------
// Steps that touch the machine. Each fails loudly; none falls back to a built-in name or path.
// ---------------------------------------------------------------------------------------------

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
  // The marker holds the SHA-256 of the jar that was unpacked. A known expected value must match it.
  if (existsSync(marker) && (!config.expectedSha256 || readFileSync(marker, 'utf8').trim() === config.expectedSha256)) {
    log(`binaries: cached ${config.version} ${config.target}`);
    return home;
  }
  const base = artifactBase(config);
  log(`binaries: downloading ${config.version} ${config.target} from ${config.mirror}`);
  const download = { allowInsecure: config.allowInsecureMirror, maxBytes: config.maxDownloadBytes, timeoutMs: config.downloadTimeoutSeconds * 1000 };
  const jar = await fetchBuffer(`${base}.jar`, download);
  const expected = await expectedHash(config, base);
  const actual = sha256Of(jar);
  if (actual !== expected.hash) {
    throw new Error(`SHA-256 mismatch for ${base}.jar: the ${expected.source} value is ${expected.hash}, the download is ${actual}. The jar is refused.`);
  }
  log(`binaries: ${(jar.length / 1048576).toFixed(1)} MB, SHA-256 ${actual.slice(0, 16)}... matches the ${expected.source} value`);

  const { data } = readZipEntry(jar, /\.txz$/, { maxOutputLength: config.maxUnpackedBytes });
  const partial = `${home}.partial-${process.pid}`;
  rmSync(partial, { recursive: true, force: true });
  mkdirSync(partial, { recursive: true });
  const archive = join(partial, 'postgres.txz');
  writeFileSync(archive, data);
  const unpacked = join(partial, 'server');
  mkdirSync(unpacked);
  const tar = tarProgram(config);
  const listing = spawnSync(tar, ['-tf', archive], { encoding: 'utf8', maxBuffer: 64 * 1048576, windowsHide: true });
  if (listing.error || listing.status !== 0) {
    throw new Error(`could not list the binaries with "${tar}" (${listing.error?.message ?? `exit ${listing.status}`}); set MEMORYJS_PG_TAR to a tar program that reads .txz`);
  }
  assertSafeEntryNames(listing.stdout.split(/\r?\n/).filter(Boolean));
  const extract = spawnSync(tar, ['-xf', archive, '-C', unpacked], { stdio: 'inherit', windowsHide: true });
  if (extract.error || extract.status !== 0) throw new Error(`could not unpack the binaries with "${tar}" (${extract.error?.message ?? `exit ${extract.status}`})`);
  assertTreeInside(unpacked);
  rmSync(archive);
  writeFileSync(join(unpacked, '.complete'), `${actual}\n`);
  rmSync(home, { recursive: true, force: true });
  renameSync(unpacked, home);
  rmSync(partial, { recursive: true, force: true });
  log('binaries: unpacked');
  return home;
}

/** How to run npm without a shell: a program and its leading arguments. */
export function npmInvocation(platform, nodePath, env, exists = existsSync) {
  if (env.MEMORYJS_PG_NPM_CLI) return { file: nodePath, args: [env.MEMORYJS_PG_NPM_CLI] };
  if (platform !== 'win32') return { file: 'npm', args: [] };
  const cli = join(dirname(nodePath), 'node_modules', 'npm', 'bin', 'npm-cli.js');
  if (!exists(cli)) throw new Error(`npm-cli.js is not beside node (${cli}): set MEMORYJS_PG_NPM_CLI to its path`);
  return { file: nodePath, args: [cli] };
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
    const npm = npmInvocation(process.platform, process.execPath, { ...process.env, ...(config.npmCli ? { MEMORYJS_PG_NPM_CLI: config.npmCli } : {}) });
    const args = [...npm.args, 'install', `pg@${config.pgClientVersion}`, '--prefix', dir, '--ignore-scripts', '--no-audit', '--no-fund', '--loglevel=error'];
    const install = spawnSync(npm.file, args, { stdio: 'inherit', windowsHide: true });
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

export function isAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return error.code === 'EPERM';
  }
}

/** The pid and the data folder that a server wrote into postmaster.pid, or undefined. */
export function readPostmasterPid(dataDir) {
  const lines = readText(join(dataDir, 'postmaster.pid')).split(/\r?\n/);
  const pid = Number.parseInt(lines[0], 10);
  return Number.isInteger(pid) && pid > 0 ? { pid, dataDir: lines[1] ?? '' } : undefined;
}

const samePath = (a, b) => {
  const normal = (path) => (process.platform === 'win32' ? resolve(path).toLowerCase() : resolve(path));
  return a !== '' && b !== '' && normal(a) === normal(b);
};

/**
 * Stop and delete what a run that was killed left behind, so a hard kill does not leave a server.
 *
 * A run folder is stale when the script that made it (the pid in its name) is gone. If its
 * postmaster.pid names a live process AND names that run folder's own data folder, the server is
 * stopped with `stopServer(dataDir)` (pg_ctl, never by process name). A live pid with another data
 * folder is a reused pid: nothing is stopped. Stale `.partial-<pid>` folders of a dead script go too.
 * `deps` holds isAlive, stopServer, remove and log, so a test can inject them.
 */
export function reapStaleRuns(cacheDir, deps) {
  const summary = { stopped: [], removed: [], kept: [] };
  const runsDir = join(cacheDir, 'runs');
  const names = existsSync(runsDir) ? readdirSync(runsDir) : [];
  for (const name of names) {
    const match = /^run-(\d+)-[0-9a-f]+$/.exec(name);
    if (!match) continue;
    const runDir = join(runsDir, name);
    if (deps.isAlive(Number(match[1]))) {
      deps.log(`run folder ${name}: its script (pid ${match[1]}) is still running, left alone`);
      summary.kept.push(name);
      continue;
    }
    const dataDir = join(runDir, 'data');
    const server = readPostmasterPid(dataDir);
    if (server && deps.isAlive(server.pid) && samePath(server.dataDir, dataDir)) {
      deps.log(`run folder ${name}: stopping the server that a killed run left (pid ${server.pid})`);
      deps.stopServer(dataDir);
      if (deps.isAlive(server.pid)) {
        deps.log(`run folder ${name}: server pid ${server.pid} is still alive, folder kept`);
        summary.kept.push(name);
        continue;
      }
      summary.stopped.push(server.pid);
    }
    deps.remove(runDir);
    summary.removed.push(name);
  }
  for (const name of existsSync(cacheDir) ? readdirSync(cacheDir) : []) {
    const match = /\.partial-(\d+)$/.exec(name);
    if (match && !deps.isAlive(Number(match[1]))) {
      deps.remove(join(cacheDir, name));
      summary.removed.push(name);
    }
  }
  return summary;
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
      // The pid is read now: a test may have restarted the server, so the first pid is not the live one.
      const current = readPostmasterPid(run.dataDir)?.pid ?? run.startedPid;
      const stop = (mode) => runTool(run.pgCtl, ['-D', run.dataDir, '-m', mode, '-w', '-t', '20', 'stop'], run.ctlLog, 40000);
      if (stop('fast').status !== 0) stop('immediate');
      if (current && isAlive(current)) {
        try {
          process.kill(current);
        } catch {
          // The process ended between the check and the kill.
        }
        for (let i = 0; i < 50 && isAlive(current); i++) sleepSync(100);
      }
      log(`server pid ${current} (read from postmaster.pid at cleanup${run.startedPid && run.startedPid !== current ? `, first pid ${run.startedPid}` : ''}): ${current && isAlive(current) ? 'STILL ALIVE' : 'stopped'}`);
    } else if (run.startedPid) {
      log(`server pid ${run.startedPid}: ${isAlive(run.startedPid) ? 'STILL ALIVE' : 'stopped'}`);
    }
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
  run.startedPid = readPostmasterPid(run.dataDir)?.pid;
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

/** Signal handlers that exist only while main() runs. Returns the function that removes them. */
function installHandlers() {
  const onSignal = () => {
    run.interrupted = true;
    run.child?.kill();
  };
  const signals = ['SIGINT', 'SIGTERM', 'SIGHUP'];
  for (const signal of signals) process.on(signal, onSignal);
  process.on('exit', cleanup);
  return () => {
    for (const signal of signals) process.off(signal, onSignal);
    process.off('exit', cleanup);
  };
}

export async function main(argv, env) {
  const config = resolveConfig(argv, env, process.platform, process.arch, homedir());
  const removeHandlers = installHandlers();
  let exitCode = 1;
  try {
    mkdirSync(config.cacheDir, { recursive: true });
    const pg = ensurePgClient(config);
    checkNotInterrupted();
    const binaries = await ensureBinaries(config);
    checkNotInterrupted();

    const pgCtl = join(binaries, 'bin', exe('pg_ctl'));
    const reaped = reapStaleRuns(config.cacheDir, {
      isAlive,
      log,
      remove: (path) => rmSync(path, { recursive: true, force: true, maxRetries: 20, retryDelay: 250 }),
      stopServer: (dataDir) => runTool(pgCtl, ['-D', dataDir, '-m', 'immediate', '-w', '-t', '30', 'stop'], join(dirname(dataDir), 'pg_ctl.log'), 60000),
    });
    if (reaped.removed.length > 0) log(`removed ${reaped.removed.length} leftover folder(s) of killed runs; stopped ${reaped.stopped.length} server(s)`);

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
    removeHandlers();
  }
  return run.interrupted ? 130 : exitCode;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2), process.env).then((code) => process.exit(code), (error) => {
    console.error(`[test-postgres] ${error.message}`);
    process.exit(1);
  });
}
