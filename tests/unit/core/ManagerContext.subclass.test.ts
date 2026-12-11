/**
 * A subclass of `ManagerContext` may declare fields of any name: the close state of the context is ES-private.
 * `bun run typecheck` compiles this file (tsconfig.probes.json), so a collision fails the typecheck.
 */
import { afterEach, describe, expect, it } from 'vitest';
import { join } from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

class AppContext extends ManagerContext {
  closing = 'app';
  writeGate = 1;
  storageClosed = false;
}

describe('ManagerContext subclass fields', () => {
  it('a subclass with the fields closing, writeGate and storageClosed compiles and closes', async () => {
    const ctx = new AppContext(join(makeTempDir('memoryjs-subclass-'), 'memory.jsonl'));
    await ctx.closeAsync();
    expect([ctx.closing, ctx.writeGate, ctx.storageClosed]).toEqual(['app', 1, false]);
  });
});
