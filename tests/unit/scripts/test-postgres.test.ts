/**
 * scripts/test-postgres.mjs: the parts that need no server and no network.
 *
 * The script's value is that it runs on a machine with no PostgreSQL. These tests pin the
 * configuration order (argument, then environment variable, then default), the Maven Central
 * address of the binaries, and the zip reader that lifts the .txz archive out of the jar.
 */
import { deflateRawSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import {
  artifactBase,
  defaultCacheDir,
  parseArgs,
  readZipEntry,
  resolveConfig,
} from '../../../scripts/test-postgres.mjs';

const resolveFor = (argv: string[], env: Record<string, string> = {}, platform = 'linux', arch = 'x64') =>
  resolveConfig(argv, env, platform, arch, '/srv/acct');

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
  it('reads --name value and --name=value, and keeps what follows -- for vitest', () => {
    const { options, vitestArgs } = parseArgs(['--port', '5544', '--pg-version=17.2.0', '--', 'tests/x.test.ts', '-t', 'name']);
    expect(options).toEqual({ port: '5544', 'pg-version': '17.2.0' });
    expect(vitestArgs).toEqual(['tests/x.test.ts', '-t', 'name']);
  });

  it('passes a plain argument to vitest and refuses an option without a value', () => {
    expect(parseArgs(['tests/x.test.ts', '--port', '1'])).toEqual({ options: { port: '1' }, vitestArgs: ['tests/x.test.ts'] });
    expect(() => parseArgs(['--port'])).toThrow(/needs a value/);
    expect(() => parseArgs(['--port='])).toThrow(/needs a value/);
  });

  it('applies the argument, then the environment variable, then the default', () => {
    expect(resolveFor([]).version).toBe('18.7.0');
    expect(resolveFor([], { MEMORYJS_PG_VERSION: '17.2.0' }).version).toBe('17.2.0');
    expect(resolveFor(['--pg-version', '16.4.0'], { MEMORYJS_PG_VERSION: '17.2.0' }).version).toBe('16.4.0');
    expect(resolveFor([]).port).toBe(0);
    expect(resolveFor([], { MEMORYJS_PG_PORT: '5544' }).port).toBe(5544);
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

  it('maps each supported platform to its Maven Central name', () => {
    expect(resolveFor([], { LOCALAPPDATA: 'C:/L' }, 'win32', 'x64').target).toBe('windows-amd64');
    expect(resolveFor([], {}, 'linux', 'arm64').target).toBe('linux-arm64v8');
    expect(resolveFor([], {}, 'darwin', 'arm64').target).toBe('darwin-arm64v8');
  });
});

describe('test-postgres script: cache folder and download address', () => {
  it('derives a per-user cache folder and fails when the platform gives no base folder', () => {
    expect(defaultCacheDir('win32', { LOCALAPPDATA: 'C:/Local' }, '/h').replaceAll('\\', '/')).toBe('C:/Local/memoryjs/postgres-cache');
    expect(defaultCacheDir('darwin', {}, '/srv/acct').replaceAll('\\', '/')).toBe('/srv/acct/Library/Caches/memoryjs/postgres-cache');
    expect(defaultCacheDir('linux', { XDG_CACHE_HOME: '/x' }, '/h').replaceAll('\\', '/')).toBe('/x/memoryjs/postgres-cache');
    expect(defaultCacheDir('linux', {}, '/srv/acct').replaceAll('\\', '/')).toBe('/srv/acct/.cache/memoryjs/postgres-cache');
    expect(() => defaultCacheDir('win32', {}, '/h')).toThrow(/LOCALAPPDATA/);
  });

  it('builds the artifact address from the mirror, platform and version', () => {
    const config = resolveFor(['--mirror', 'https://mirror.example/maven/', '--pg-version', '17.2.0'], {}, 'linux', 'x64');
    expect(artifactBase(config)).toBe(
      'https://mirror.example/maven/io/zonky/test/postgres/embedded-postgres-binaries-linux-amd64/17.2.0/embedded-postgres-binaries-linux-amd64-17.2.0',
    );
  });
});

describe('test-postgres script: zip reader', () => {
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
});
