/**
 * JsonlColumnStore reads while a write is in flight.
 *
 * A write changes the in-memory map before its flush lands and restores the map when
 * the flush fails. A read that runs between the two must not see the value that never
 * reached the disk, so every read waits for the write.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { JsonlColumnStore } from '../../../../src/core/columns/JsonlColumnStore.js';

describe('JsonlColumnStore reads during a failing write', () => {
  let dir: string;
  let sidecar: string;

  beforeEach(async () => {
    dir = await fs.mkdtemp(join(tmpdir(), 'memoryjs-column-reads-'));
    sidecar = join(dir, 'obs.jsonl');
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    await fs.rm(dir, { recursive: true, force: true });
  });

  /** Starts a write that holds its flush open and fails after `release`. */
  async function startBlockedFailingWrite(write: () => Promise<void>) {
    let release!: () => void;
    let started!: () => void;
    const blocked = new Promise<void>(resolve => { release = resolve; });
    const entered = new Promise<void>(resolve => { started = resolve; });
    vi.spyOn(fs, 'rename').mockImplementationOnce(async () => {
      started();
      await blocked;
      throw new Error('injected write failure');
    });
    const failed = expect(write()).rejects.toThrow('injected');
    await entered;
    return { release, failed };
  }

  async function seeded(): Promise<JsonlColumnStore<string[]>> {
    const store = new JsonlColumnStore<string[]>(sidecar);
    await store.put('old', ['committed']);
    return store;
  }

  it('get does not return a value of a put whose flush fails', async () => {
    const store = await seeded();
    const { release, failed } = await startBlockedFailingWrite(() => store.put('new', ['uncommitted']));
    const read = store.get('new');
    release();
    await failed;
    expect(await read).toBeUndefined();
  });

  it('has does not report a key of a put whose flush fails', async () => {
    const store = await seeded();
    const { release, failed } = await startBlockedFailingWrite(() => store.put('new', ['uncommitted']));
    const read = store.has('new');
    release();
    await failed;
    expect(await read).toBe(false);
  });

  it('size, entries and keys show committed entries only', async () => {
    const store = await seeded();
    const { release, failed } = await startBlockedFailingWrite(() => store.put('new', ['uncommitted']));
    const size = store.size();
    const entries = store.entries();
    const keys = (async () => {
      const seen: string[] = [];
      for await (const key of store.keys()) seen.push(key);
      return seen;
    })();
    release();
    await failed;
    expect(await size).toBe(1);
    expect((await entries).map(e => e.name)).toEqual(['old']);
    expect(await keys).toEqual(['old']);
  });

  it('get shows the old value of a key whose batchPut flush fails', async () => {
    const store = await seeded();
    const { release, failed } = await startBlockedFailingWrite(() =>
      store.batchPut([{ name: 'old', value: ['uncommitted'] }, { name: 'new', value: ['uncommitted'] }]),
    );
    const readOld = store.get('old');
    const readNew = store.get('new');
    release();
    await failed;
    expect(await readOld).toEqual(['committed']);
    expect(await readNew).toBeUndefined();
  });

  it('get shows the value of a key whose delete flush fails', async () => {
    const store = await seeded();
    const { release, failed } = await startBlockedFailingWrite(async () => {
      await store.delete('old');
    });
    const read = store.get('old');
    release();
    await failed;
    expect(await read).toEqual(['committed']);
  });

  it('reads after a successful write see the new value', async () => {
    const store = await seeded();
    await store.put('new', ['fresh']);
    expect(await store.get('new')).toEqual(['fresh']);
    expect(await store.size()).toBe(2);
    const reopened = new JsonlColumnStore<string[]>(sidecar);
    expect(await reopened.get('new')).toEqual(['fresh']);
  });
});
