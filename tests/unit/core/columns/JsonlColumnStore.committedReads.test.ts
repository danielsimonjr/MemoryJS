/**
 * JsonlColumnStore reads while a write is in flight.
 *
 * A write builds a copy of the entries and flushes the copy. The copy becomes the committed
 * entries only after the flush lands. A read takes no lock and sees committed entries only,
 * so it never sees a value that did not reach the disk, and a failed flush leaves the
 * committed entries as they were.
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

  it('a reload during a flush does not publish a map that lacks the write', async () => {
    const store = await seeded();
    let release!: () => void;
    let started!: () => void;
    const blocked = new Promise<void>(resolve => { release = resolve; });
    const entered = new Promise<void>(resolve => { started = resolve; });
    const realRename = fs.rename.bind(fs);
    vi.spyOn(fs, 'rename').mockImplementationOnce(async (from, to) => {
      started();
      await blocked;
      return realRename(from, to);
    });
    const write = store.put('new', ['kept']);
    await entered;
    // The reload drops the cache while the flush is open. A read now loads the file as it was
    // before the flush and would publish that map as the committed entries.
    await store.reload();
    expect(await store.get('new')).toBeUndefined();
    release();
    await write;
    await store.put('later', ['x']);

    const reopened = new JsonlColumnStore<string[]>(sidecar);
    expect(await reopened.get('new')).toEqual(['kept']);
    expect(await reopened.get('later')).toEqual(['x']);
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
