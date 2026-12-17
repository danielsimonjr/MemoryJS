/**
 * TransitionLedger and a torn write.
 *
 * A write can stop in the middle of its text: a full disk, an I/O error, a process that dies. The ledger file
 * then ends with a part of a line and no newline. These tests make that file two ways: a real write that
 * stops after some bytes (the file system call is replaced by one that writes a part and then fails), and a
 * file that a crashed process left. Then they check the next open, the next read and the next append.
 *
 * The rules: a record that was complete before the tear is never lost, the torn text is never read as a
 * record, and the next append starts on a line of its own, so it never joins the torn text.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import nodeFs from 'node:fs';
import { syncBuiltinESMExports } from 'node:module';
import { join } from 'node:path';
import { TransitionLedger } from '../../../src/core/TransitionLedger.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => {
  vi.restoreAllMocks();
  // The named `appendFileSync` import of the ledger follows the module object only after this call.
  syncBuiltinESMExports();
  cleanupTempDirs();
});

const record = (name: string) => ({ entityId: name, field: 'f', from: 0, to: 1 });

/** Where the ledger of a fresh storage path keeps its lines. */
function newLedgerFile(): { storagePath: string; file: string } {
  const dir = makeTempDir('memoryjs-ledger-torn-');
  return { storagePath: join(dir, 'memory.jsonl'), file: join(dir, 'memory.ledger.jsonl') };
}

/** The ids of the records that a new ledger reads from the file. */
async function idsAfterOpen(storagePath: string): Promise<string[]> {
  const reopened = new TransitionLedger(storagePath);
  await reopened.load();
  return reopened.query({}).map((event) => event.entityId).sort();
}

/** The lines of the file that hold text. */
function textLines(file: string): string[] {
  return nodeFs.readFileSync(file, 'utf-8').split('\n').filter((line) => line.trim() !== '');
}

function isRecord(line: string): boolean {
  try {
    const value = JSON.parse(line) as { entityId?: unknown };
    return typeof value === 'object' && value !== null && typeof value.entityId === 'string';
  } catch {
    return false;
  }
}

/**
 * Make the next append call write only the first part of its text, then fail as a full disk does. Later calls
 * write in full. The part is written by the real function, so the file holds the torn text.
 *
 * @param keepBytes - Gives the number of bytes of the text that reach the file.
 * @returns A function that gives the last, unfinished line that the failed call left in the file.
 */
function failNextAppendAfter(keepBytes: (text: string) => number): () => string {
  const real = nodeFs.appendFileSync;
  let armed = true;
  let left = '';
  vi.spyOn(nodeFs, 'appendFileSync').mockImplementation(((file: string, data: string, options?: unknown) => {
    if (!armed) return real(file, data, options as never);
    armed = false;
    const part = Buffer.from(data, 'utf-8').subarray(0, keepBytes(data));
    real(file, part);
    left = part.toString('utf-8').split('\n').pop() ?? '';
    throw Object.assign(new Error('ENOSPC: no space left on device, write'), { code: 'ENOSPC' });
  }) as typeof real);
  syncBuiltinESMExports();
  return () => left;
}

/** Every line is one record, or it is the one torn fragment: no line holds two records. */
function expectNoJoinedLines(file: string, fragments: string[]): void {
  for (const line of textLines(file)) {
    expect(isRecord(line) || fragments.includes(line), `a line is neither a record nor a torn fragment: ${line}`).toBe(true);
  }
}

describe('a failed batch that wrote only a part of its text', () => {
  const cuts: Array<{ name: string; batch: string[]; keep: (text: string) => number; cutRecords: string[] }> = [
    {
      name: 'in the middle of the only line',
      batch: ['torn-1'],
      keep: (text) => Math.floor(text.length / 2),
      cutRecords: ['torn-1'],
    },
    {
      name: 'after the first line, in the middle of the second',
      batch: ['torn-1', 'torn-2'],
      keep: (text) => text.indexOf('\n') + 1 + 20,
      cutRecords: ['torn-2'],
    },
    {
      name: 'after a whole line, before its newline',
      batch: ['torn-1'],
      keep: (text) => text.length - 1,
      cutRecords: ['torn-1'],
    },
  ];

  it.each(cuts)('$name: earlier records stay, the next append is a line of its own', async ({ batch, keep, cutRecords }) => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before-1'));
    await ledger.append(record('before-2'));
    const leftover = failNextAppendAfter(keep);

    const results = await Promise.allSettled(batch.map((name) => ledger.append(record(name))));
    expect(results.map((result) => result.status)).toEqual(batch.map(() => 'rejected'));
    expect(leftover()).not.toBe('');
    // Memory holds the events that are on disk by the rule of the ledger, so it holds none of the failed batch.
    expect(ledger.query({}).map((event) => event.entityId).sort()).toEqual(['before-1', 'before-2']);

    await ledger.append(record('after'));

    expect(ledger.query({}).map((event) => event.entityId).sort()).toEqual(['after', 'before-1', 'before-2']);
    expectNoJoinedLines(file, [leftover()]);
    // A failed append leaves nothing on disk: no record of the failed batch comes back after a reopen,
    // also not a line that reached the disk whole.
    const ids = await idsAfterOpen(storagePath);
    expect(ids).toEqual(['after', 'before-1', 'before-2']);
    for (const name of cutRecords) expect(ids).not.toContain(name);
  });

  it('two failed batches in a row leave two torn fragments on lines of their own, and the next append is read', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before'));
    const first = failNextAppendAfter((text) => Math.floor(text.length / 2));
    await expect(ledger.append(record('torn-1'))).rejects.toThrow(/ENOSPC/);
    vi.restoreAllMocks();
    const second = failNextAppendAfter((text) => Math.floor(text.length / 3));
    await expect(ledger.append(record('torn-2'))).rejects.toThrow(/ENOSPC/);
    vi.restoreAllMocks();
    syncBuiltinESMExports();
    await ledger.append(record('after'));

    expectNoJoinedLines(file, [first(), second()]);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before']);
  });

  it('a failed append rejects with the error of the write, and the next append is stored', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before'));
    failNextAppendAfter((text) => Math.floor(text.length / 2));
    await expect(ledger.append(record('torn'))).rejects.toMatchObject({ code: 'ENOSPC' });
    // The next append works although the file ends in the middle of a line.
    await expect(ledger.append(record('after'))).resolves.toMatchObject({ entityId: 'after' });
    expect(textLines(file).filter(isRecord)).toHaveLength(2);
  });
});

describe('a failed append is rolled back to the size of the file before the write', () => {
  /** Make the next append call fail with the code of a rollback that cannot work. */
  function failTruncate(): ReturnType<typeof vi.spyOn> {
    const spy = vi.spyOn(nodeFs, 'truncateSync').mockImplementation(() => {
      throw Object.assign(new Error('EPERM: operation not permitted, truncate'), { code: 'EPERM' });
    });
    syncBuiltinESMExports();
    return spy;
  }

  /** Make the next append call fail before any byte reaches the file, as a read-only file does. */
  function failAppendBeforeAnyByte(): void {
    vi.spyOn(nodeFs, 'appendFileSync').mockImplementationOnce(() => {
      throw Object.assign(new Error('EPERM: operation not permitted, open'), { code: 'EPERM' });
    });
    syncBuiltinESMExports();
  }

  it('throws the plain write error, with no cut, when no byte reached the disk', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before'));
    const stored = nodeFs.readFileSync(file, 'utf-8');
    failAppendBeforeAnyByte();
    const cut = failTruncate();

    const failure = await ledger.append(record('torn')).then(() => undefined, (error: unknown) => error);

    expect(failure).not.toBeInstanceOf(AggregateError);
    expect(failure).toMatchObject({ code: 'EPERM', message: expect.stringMatching(/open/) });
    expect(cut).not.toHaveBeenCalled();
    expect(nodeFs.readFileSync(file, 'utf-8')).toBe(stored);

    vi.restoreAllMocks();
    syncBuiltinESMExports();
    await ledger.append(record('after'));
    expect(nodeFs.readFileSync(file, 'utf-8').includes('\n\n')).toBe(false);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before']);
  });

  it('regression guard: keeps the newline guard of a stored torn tail when no byte reached the disk', async () => {
    const { storagePath, file } = newLedgerFile();
    const whole = (name: string): string => JSON.stringify({ id: `txn_1_${name}`, entityId: name, field: 'f', from: 0, to: 1, timestamp: '2026-01-01T00:00:00.000Z' });
    const torn = whole('stored-torn').slice(0, 40);
    const stored = `${whole('before')}\n${torn}`;
    nodeFs.writeFileSync(file, stored, 'utf-8');
    const ledger = new TransitionLedger(storagePath);
    failAppendBeforeAnyByte();
    failTruncate();

    await expect(ledger.append(record('torn'))).rejects.toMatchObject({ code: 'EPERM' });
    expect(nodeFs.readFileSync(file, 'utf-8')).toBe(stored);

    vi.restoreAllMocks();
    syncBuiltinESMExports();
    await ledger.append(record('after'));
    expectNoJoinedLines(file, [torn]);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before']);
  });

  it.skipIf(process.getuid?.() === 0)('regression guard: a read-only file: the append rejects with the write error alone and the file keeps its bytes', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before'));
    const stored = nodeFs.readFileSync(file, 'utf-8');
    nodeFs.chmodSync(file, 0o444);
    try {
      const failure = await ledger.append(record('torn')).then(() => undefined, (error: unknown) => error);

      expect(failure).not.toBeInstanceOf(AggregateError);
      expect(failure).toMatchObject({ code: expect.stringMatching(/^(EPERM|EACCES)$/) });
      expect((failure as Error).message).not.toMatch(/can stay in the file/);
      expect(nodeFs.readFileSync(file, 'utf-8')).toBe(stored);
    } finally {
      nodeFs.chmodSync(file, 0o644);
    }
  });

  it('removes a text that reached the disk whole before the call failed', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before'));
    const sizeBefore = nodeFs.statSync(file).size;
    failNextAppendAfter((text) => text.length);

    await expect(ledger.append(record('torn'))).rejects.toMatchObject({ code: 'ENOSPC' });

    expect(nodeFs.statSync(file).size).toBe(sizeBefore);
    expect(await idsAfterOpen(storagePath)).toEqual(['before']);
    await ledger.append(record('after'));
    const content = nodeFs.readFileSync(file, 'utf-8');
    expect(content.startsWith('\n') || content.includes('\n\n')).toBe(false);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before']);
  });

  it('leaves no record when the file did not exist before the failed call', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    failNextAppendAfter((text) => text.length);

    await expect(ledger.append(record('torn'))).rejects.toMatchObject({ code: 'ENOSPC' });

    expect(nodeFs.existsSync(file) ? textLines(file) : []).toEqual([]);
    expect(await idsAfterOpen(storagePath)).toEqual([]);
  });

  it('keeps the newline guard of a stored torn tail after the rollback', async () => {
    const { storagePath, file } = newLedgerFile();
    const whole = (name: string): string => JSON.stringify({ id: `txn_1_${name}`, entityId: name, field: 'f', from: 0, to: 1, timestamp: '2026-01-01T00:00:00.000Z' });
    const torn = whole('stored-torn').slice(0, 40);
    const stored = `${whole('before')}\n${torn}`;
    nodeFs.writeFileSync(file, stored, 'utf-8');
    const ledger = new TransitionLedger(storagePath);
    failNextAppendAfter((text) => text.length);

    await expect(ledger.append(record('torn'))).rejects.toMatchObject({ code: 'ENOSPC' });
    expect(nodeFs.readFileSync(file, 'utf-8')).toBe(stored);

    await ledger.append(record('after'));
    expectNoJoinedLines(file, [torn]);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before']);
  });

  it('rejects with both errors when the rollback fails too, and keeps the newline guard', async () => {
    const { storagePath, file } = newLedgerFile();
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('before'));
    const leftover = failNextAppendAfter((text) => Math.floor(text.length / 2));
    failTruncate();

    const failure = await ledger.append(record('torn')).then(() => undefined, (error: unknown) => error);

    expect(failure).toBeInstanceOf(AggregateError);
    const { errors, message } = failure as AggregateError;
    expect(errors.map((error: { code?: string }) => error.code)).toEqual(['ENOSPC', 'EPERM']);
    expect(message).toMatch(/ENOSPC/);
    expect(message).toMatch(/EPERM/);
    // Memory holds only the events that are on disk by the rule of the ledger, so the failed event is gone.
    expect(ledger.query({}).map((event) => event.entityId)).toEqual(['before']);

    vi.restoreAllMocks();
    syncBuiltinESMExports();
    await ledger.append(record('after'));
    expectNoJoinedLines(file, [leftover()]);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before']);
  });
});

describe('a ledger file that a crashed process left with a torn last line', () => {
  /** A file with two whole lines and the first half of a third, with no newline at the end. */
  function writeTornFile(file: string): string {
    const whole = (name: string): string => JSON.stringify({ id: `txn_1_${name}`, entityId: name, field: 'f', from: 0, to: 1, timestamp: '2026-01-01T00:00:00.000Z' });
    const torn = whole('torn').slice(0, 40);
    nodeFs.writeFileSync(file, `${whole('before-1')}\n${whole('before-2')}\n${torn}`, 'utf-8');
    return torn;
  }

  it('reads the whole lines and not the torn one, with load() and without it', async () => {
    const { storagePath, file } = newLedgerFile();
    writeTornFile(file);

    const cold = new TransitionLedger(storagePath);
    expect(cold.size).toBe(2);
    const loaded = new TransitionLedger(storagePath);
    await loaded.load();
    expect(loaded.query({}).map((event) => event.entityId).sort()).toEqual(['before-1', 'before-2']);
  });

  it.each([
    ['without load()', false],
    ['after load()', true],
  ])('appends a record on a line of its own %s', async (_label, withLoad) => {
    const { storagePath, file } = newLedgerFile();
    const torn = writeTornFile(file);
    const ledger = new TransitionLedger(storagePath);
    if (withLoad) await ledger.load();

    await ledger.append(record('after'));

    expectNoJoinedLines(file, [torn]);
    expect(await idsAfterOpen(storagePath)).toEqual(['after', 'before-1', 'before-2']);
    expect(ledger.query({}).map((event) => event.entityId).sort()).toEqual(['after', 'before-1', 'before-2']);
  });

  it('keeps the torn fragment out of the records after compact()', async () => {
    const { storagePath, file } = newLedgerFile();
    writeTornFile(file);
    const ledger = new TransitionLedger(storagePath);
    await ledger.append(record('after'));

    const removed = await ledger.compact(new Date('2026-06-01T00:00:00.000Z'));

    expect(removed).toBe(2);
    expect(textLines(file).every(isRecord)).toBe(true);
    expect(await idsAfterOpen(storagePath)).toEqual(['after']);
  });
});
