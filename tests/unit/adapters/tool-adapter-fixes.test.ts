/**
 * Fixes of the shared tool-adapter plumbing: argument scanning, error mapping, result bounds,
 * descriptor copies and the MCP observer.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { z } from '../../../src/utils/schema.js';
import { defineTool, makeToolSet, type RecursaToolResult } from '../../../src/adapters/recursaToolSupport.js';
import { logger } from '../../../src/utils/logger.js';

const echo = makeToolSet(
  [defineTool({ name: 't.echo', description: 'Echo.', schema: z.object({ v: z.unknown() }), run: async (a) => a.v })],
  (_t, r) => r,
);

/** A value with `depth` wrapper objects around `inner`. */
function nest(depth: number, inner: unknown): unknown {
  let value = inner;
  for (let i = 0; i < depth; i++) value = { w: value };
  return value;
}

const codeOf = (out: RecursaToolResult): string => (out.ok ? 'ok' : out.error.code);

let errorSpy: ReturnType<typeof vi.spyOn>;
let warnSpy: ReturnType<typeof vi.spyOn>;
beforeEach(() => {
  errorSpy = vi.spyOn(logger, 'error').mockImplementation(() => {});
  warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});
});
afterEach(() => {
  errorSpy.mockRestore();
  warnSpy.mockRestore();
});

describe('C4: the byte budget is validated', () => {
  it.each([NaN, 0, -1, 63, 1.5, Infinity])('boundResult and createRecursaTools refuse maxBytes %s', async (maxBytes) => {
    const { boundResult } = await import('../../../src/adapters/recursaToolBounds.js');
    const { createRecursaTools } = await import('../../../src/adapters/RecursaToolAdapter.js');
    expect(() => boundResult({ a: 1 }, maxBytes)).toThrow(RangeError);
    expect(() => createRecursaTools({} as never, { maxBytes })).toThrow(RangeError);
  });

  it('accepts the smallest budget and keeps a value that fits', async () => {
    const { boundResult } = await import('../../../src/adapters/recursaToolBounds.js');
    expect(boundResult({ a: 1 }, 64)).toEqual({ a: 1 });
  });
});

describe('C5: list() returns fresh descriptors', () => {
  it('a caller edit of a nested schema does not change later results', async () => {
    const { createRecursaTools } = await import('../../../src/adapters/RecursaToolAdapter.js');
    const tools = createRecursaTools({} as never);
    const before = JSON.stringify(tools.list());
    const first = tools.list();
    const props = first.find((d) => d.name === 'recursa.knowledge.load')!.inputSchema.properties as Record<string, { enum?: string[] }>;
    props.role!.enum!.push('x');
    first[0]!.name = 'changed';
    expect(JSON.stringify(tools.list())).toBe(before);
    const start = performance.now();
    for (let i = 0; i < 100; i++) tools.list();
    expect((performance.now() - start) / 100).toBeLessThan(5);
  });
});

describe('C6: an observer failure does not change the tool result', () => {
  it('observeComplete failing keeps the result, logs, and never calls observeError', async () => {
    const { MCPToolObserverAdapter } = await import('../../../src/adapters/MCPToolObserverAdapter.js');
    const observer = {
      observeStart: vi.fn(() => 'c1'),
      observeComplete: vi.fn(async () => { throw new Error('sink down'); }),
      observeError: vi.fn(async () => undefined),
    };
    const adapter = new MCPToolObserverAdapter(observer as never);
    await expect(adapter.wrapToolCall({ name: 't' }, async () => 42)).resolves.toBe(42);
    expect(observer.observeError).not.toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalled();
  });

  it('observeError failing keeps the original error', async () => {
    const { MCPToolObserverAdapter } = await import('../../../src/adapters/MCPToolObserverAdapter.js');
    const original = new Error('tool failed');
    const observer = {
      observeStart: vi.fn(() => 'c1'),
      observeComplete: vi.fn(async () => undefined),
      observeError: vi.fn(async () => { throw new Error('sink down'); }),
    };
    const adapter = new MCPToolObserverAdapter(observer as never);
    await expect(adapter.wrapToolCall({ name: 't' }, async () => { throw original; })).rejects.toBe(original);
  });
});

describe('S5: unexpected errors carry no internal text', () => {
  const throwing = (err: unknown) =>
    makeToolSet(
      [defineTool({ name: 't.x', description: 'Throw.', schema: z.object({}), run: async () => { throw err; } })],
      (_t, r) => r,
    );

  it.each([
    new TypeError('this.storage.ensureLoaded is not a function'),
    new RangeError('Invalid array length at /srv/app/lib.js'),
    new Error('ENOENT: /srv/data/secret.jsonl'),
  ])('maps %s to internal_error with a generic message and logs the detail', async (err) => {
    const out = await throwing(err).call('t.x', {});
    expect(out).toEqual({ ok: false, error: { code: 'internal_error', message: 'Internal error' } });
    expect(errorSpy).toHaveBeenCalledWith(expect.stringContaining('internal error'), err);
  });

  it('keeps argument and protocol errors', async () => {
    const { ValidationError } = await import('../../../src/utils/errors.js');
    expect(codeOf(await throwing(new ValidationError('bad', ['x'])).call('t.x', {}))).toBe('invalid_args');
    expect(await throwing(new Error('LearningTrace: unknown trace t1')).call('t.x', {})).toMatchObject({ error: { code: 'not_found' } });
    const library = new RangeError('LeafLearner: budget.maxRounds must be an integer >= 1');
    expect(await throwing(library).call('t.x', {})).toEqual({ ok: false, error: { code: 'invalid_args', message: library.message } });
    const payload = new TypeError('LeafLearner: judge result for a must be an array or null');
    expect(codeOf(await throwing(payload).call('t.x', {}))).toBe('invalid_args');
    expect(codeOf(await echo.call('t.echo', 'not an object'))).toBe('invalid_args');
  });

  it.each([
    new TypeError('SQLiteError: no such table: entities in /srv/data/memory.db'),
    new RangeError('Error: ENOENT: no such file or directory, open /srv/data/x.jsonl'),
    new TypeError('ERR_INVALID_ARG_TYPE: The "path" argument must be of type string'),
    new Error('SQLITE_BUSY: unknown trace while reading /srv/data/memory.db'),
    new Error('pool: task did not complete at /srv/app/node_modules/x/index.js'),
  ])('keeps the text of a foreign error that looks like a library error out of the result: %s', async (err) => {
    const out = await throwing(err).call('t.x', {});
    expect(out).toEqual({ ok: false, error: { code: 'internal_error', message: 'Internal error' } });
  });

  it('maps storage and file errors of the library to internal_error', async () => {
    const { FileOperationError, StorageNotLoadedError, ImportError } = await import('../../../src/utils/errors.js');
    for (const err of [
      new FileOperationError('read', '/srv/data/memory.jsonl', new Error('EACCES')),
      new StorageNotLoadedError('/srv/data/memory.db', 'closed'),
      new ImportError('json', 'bad byte in /srv/data/in.json'),
    ]) {
      expect(await throwing(err).call('t.x', {})).toEqual({ ok: false, error: { code: 'internal_error', message: 'Internal error' } });
    }
    const { EntityNotFoundError } = await import('../../../src/utils/errors.js');
    expect(codeOf(await throwing(new EntityNotFoundError('a')).call('t.x', {}))).toBe('ENTITY_NOT_FOUND');
  });
});

describe('S4: argument nesting fails closed', () => {
  const reserved = () => JSON.parse('{"__proto__":1}') as unknown;

  it('finds a reserved key at the depth limit', async () => {
    expect(codeOf(await echo.call('t.echo', { v: nest(62, reserved()) }))).toBe('invalid_args');
  });

  it('refuses a reserved key one level past the old limit, and any input deeper than the limit', async () => {
    expect(codeOf(await echo.call('t.echo', { v: nest(70, reserved()) }))).toBe('invalid_args');
    const deep = await echo.call('t.echo', { v: nest(70, 1) });
    expect(deep).toMatchObject({ ok: false, error: { code: 'invalid_args' } });
    expect(deep.ok ? '' : deep.error.message).toMatch(/nested deeper than 64/);
  });

  it('accepts input at the limit and refuses 10 000 levels without a stack overflow', async () => {
    expect(codeOf(await echo.call('t.echo', { v: nest(62, 1) }))).toBe('ok');
    expect(codeOf(await echo.call('t.echo', { v: nest(10_000, reserved()) }))).toBe('invalid_args');
    const arrays: unknown[] = [];
    let cur = arrays;
    for (let i = 0; i < 10_000; i++) {
      const next: unknown[] = [];
      cur.push(next);
      cur = next;
    }
    expect(codeOf(await echo.call('t.echo', { v: arrays }))).toBe('invalid_args');
  });

  it('terminates on a cyclic argument', async () => {
    const cyclic: Record<string, unknown> = {};
    cyclic.self = cyclic;
    expect(codeOf(await echo.call('t.echo', { v: cyclic }))).toBe('invalid_args');
  });

  it('ends fast on a cycle with two edges', async () => {
    const twice: Record<string, unknown> = {};
    twice.a = twice;
    twice.b = twice;
    const start = Date.now();
    expect(codeOf(await echo.call('t.echo', { v: twice }))).toBe('invalid_args');
    expect(Date.now() - start).toBeLessThan(2_000);
  });

  it('returns an error result, not a throw, for a getter that throws', async () => {
    const getter = { get bad(): unknown { throw new Error('getter'); } };
    expect(codeOf(await echo.call('t.echo', { v: getter }))).not.toBe('ok');
  });
});
