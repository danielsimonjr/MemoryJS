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
});
