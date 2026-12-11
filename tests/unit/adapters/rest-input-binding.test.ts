/**
 * REST input binding: the router owns `params`, copies `query` as own string values, refuses
 * reserved keys, and every documented request of the default routes still succeeds.
 *
 * Section 1 holds cases that hold before and after the fix (the handler fields are separate and
 * identity comes from the key). Section 2 holds the cases that the binding step changes.
 * Section 3 sends the documented requests of each default route through `dispatch` and `serve`.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { IncomingMessage } from 'node:http';
import { Socket } from 'node:net';
import { RestRouter, type RestRequest, type RestResponse } from '../../../src/adapters/RestRouter.js';
import { ApiKeyAuthMiddleware } from '../../../src/adapters/ApiKeyAuthMiddleware.js';
import { APIKeyStore } from '../../../src/security/APIKeyStore.js';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { logger } from '../../../src/utils/logger.js';
import type { Entity } from '../../../src/types/types.js';

type Reply = { status: number; body: unknown };

const base = (partial: Partial<RestRequest>): RestRequest => ({
  method: 'GET', path: '/', params: {}, query: {}, body: null, headers: {}, ...partial,
});

/** Split `/path?a=1&a=2` into a `dispatch` request: repeated keys are comma-joined, as `serve` does. */
function viaDispatch(router: RestRouter) {
  return async (method: RestRequest['method'], target: string, body: unknown = null): Promise<Reply> => {
    const url = new URL(target, 'http://localhost');
    const query: Record<string, string> = {};
    for (const [k, v] of url.searchParams) query[k] = k in query ? `${query[k]},${v}` : v;
    const res = await router.dispatch(base({ method, path: url.pathname, query, body }));
    return { status: res.status, body: res.body };
  };
}

/** Send a request through `serve` with a JSON body when `body` is given as text. */
function viaServe(router: RestRouter) {
  return async (method: RestRequest['method'], target: string, body: unknown = null): Promise<Reply> => {
    const req = new IncomingMessage(new Socket());
    req.method = method;
    req.url = target;
    const text = body === null ? undefined : typeof body === 'string' ? body : JSON.stringify(body);
    req.headers = (text === undefined ? {} : { 'content-type': 'application/json' }) as never;
    if (text !== undefined) req.push(Buffer.from(text));
    req.push(null);
    const output = { statusCode: 0, headersSent: false, setHeader: vi.fn(), getHeader: vi.fn(), end: vi.fn() };
    try {
      await router.serve(req, output as never);
      const raw = output.end.mock.calls[0]?.[0] as string | undefined;
      return { status: output.statusCode, body: raw === undefined ? null : JSON.parse(raw) };
    } finally {
      req.destroy();
    }
  };
}

const NAMES = ['Alice', 'Bob', 'Carol', 'Dave', 'Eve', 'a/b'];

let ctx: ManagerContext;
let dir: string;
let warnSpy: ReturnType<typeof vi.spyOn>;
let errorSpy: ReturnType<typeof vi.spyOn>;

beforeEach(async () => {
  warnSpy = vi.spyOn(logger, 'warn').mockImplementation(() => {});
  errorSpy = vi.spyOn(logger, 'error').mockImplementation(() => {});
  dir = join(tmpdir(), `memoryjs-rest-binding-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  await fs.mkdir(dir, { recursive: true });
  ctx = new ManagerContext(join(dir, 'mem.jsonl'));
  await ctx.storage.saveGraph({
    entities: NAMES.map((name) => ({ name, entityType: 'person', observations: [`developer ${name}`] })),
    relations: [],
  });
});

afterEach(async () => {
  warnSpy.mockRestore();
  errorSpy.mockRestore();
  ctx.storage.clearCache();
  await fs.rm(dir, { recursive: true, force: true });
});

const names = async (): Promise<string[]> => (await ctx.storage.loadGraph()).entities.map((e) => e.name).sort();
const defaults = () => RestRouter.withDefaults(ctx, { allowUnauthenticated: true });

/** Router with a custom route per method that echoes what the handler receives. */
function echoRouter(options: ConstructorParameters<typeof RestRouter>[1] = { allowUnauthenticated: true }) {
  const seen = vi.fn();
  const echo = (req: RestRequest): RestResponse => {
    seen(req);
    return {
      status: 200,
      body: {
        params: { ...req.params },
        paramsProto: Object.getPrototypeOf(req.params) === null ? 'null' : 'object',
        paramsInherited: typeof (req.params as Record<string, unknown>).constructor,
        query: { ...req.query },
        queryQ: req.query.q ?? null,
        queryProto: Object.getPrototypeOf(req.query) === null ? 'null' : 'object',
        body: req.body,
        auth: req.auth ?? null,
      },
    };
  };
  const router = new RestRouter(ctx, options);
  for (const method of ['get', 'post', 'put', 'patch', 'delete'] as const) {
    router[method]('/items', echo);
    router[method]('/things/:id', echo);
  }
  return { router, seen };
}

describe('1. cases that hold before and after the fix', () => {
  it('the handler gets params, query and body as separate fields', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({
      method: 'PATCH', path: '/things/42', query: { id: 'from-query' }, body: { id: 'from-body' },
    }));
    expect(res.status).toBe(200);
    const body = res.body as { params: unknown; query: unknown; body: unknown };
    expect(body.params).toEqual({ id: '42' });
    expect(body.query).toEqual({ id: 'from-query' });
    expect(body.body).toEqual({ id: 'from-body' });
  });

  it('identity comes from the key: agentId, role, actor and keyId in body, query and params change nothing', async () => {
    const store = new APIKeyStore();
    const { plaintext, record } = store.issue({ scopes: ['entities:write'], projectIds: ['mine'] });
    const { router } = echoRouter({ auth: new ApiKeyAuthMiddleware({ store }) });
    const forged = { agentId: 'evil', role: 'admin', actor: 'evil', keyId: 'evil', ownerId: 'evil', projectIds: ['other'] };
    const res = await router.dispatch(base({
      method: 'POST',
      path: '/things/42',
      query: { ...forged, projectIds: 'other' },
      body: forged,
      params: { agentId: 'evil' },
      headers: { authorization: `Bearer ${plaintext}` },
      auth: { keyId: 'evil', scopes: ['*'] },
    }));
    expect(res.status).toBe(200);
    const auth = (res.body as { auth: { keyId: string; projectIds?: string[] } }).auth;
    expect(auth.keyId).toBe(record.keyId);
    expect(auth.projectIds).toEqual(['mine']);
  });

  it('POST /entities/:name is not a route, so a body name cannot reach another entity', async () => {
    const res = await viaDispatch(defaults())('POST', '/entities/Alice', { name: 'Eve', entityType: 'person', observations: [] });
    expect(res.status).toBe(404);
    expect(await names()).toEqual([...NAMES].sort());
  });

  it('DELETE /entities/:name deletes the path name, not a body or query name', async () => {
    const router = defaults();
    const res = await router.dispatch(base({
      method: 'DELETE', path: '/entities/Alice', query: { name: 'Bob' }, body: { name: 'Carol' },
    }));
    expect(res.status).toBe(204);
    expect(await names()).toEqual(NAMES.filter((n) => n !== 'Alice').sort());
  });

  it('a limit above the server maximum is clamped', async () => {
    await ctx.storage.saveGraph({
      entities: Array.from({ length: 250 }, (_, i) => ({ name: `e${i}`, entityType: 'person', observations: ['developer'] })),
      relations: [],
    });
    for (const call of [viaDispatch(defaults()), viaServe(defaults())]) {
      const list = await call('GET', '/entities?limit=100000');
      expect((list.body as { entities: unknown[]; nextCursor: string }).entities).toHaveLength(200);
      expect((list.body as { nextCursor: string }).nextCursor).toBe('200');
      const found = await call('GET', '/search?q=developer&limit=100000');
      expect((found.body as { entities: unknown[] }).entities.length).toBeLessThanOrEqual(200);
    }
  });

  it('a reserved key in a POST body never sets a prototype or reaches the stored entity', async () => {
    const text = '{"name":"Zed","entityType":"person","observations":[],"__proto__":{"isAdmin":true},"constructor":{"prototype":{"isAdmin":true}}}';
    await viaDispatch(defaults())('POST', '/entities', JSON.parse(text));
    await viaServe(defaults())('POST', '/entities', text);
    expect(({} as Record<string, unknown>).isAdmin).toBeUndefined();
    const stored = (await ctx.storage.loadGraph()).entities.find((e) => e.name === 'Zed') as Record<string, unknown> | undefined;
    if (stored) {
      expect(stored.isAdmin).toBeUndefined();
      expect(Object.getPrototypeOf(stored)).toBe(Object.prototype);
    }
  });

  it('a reserved word as a value (not a key) still passes', async () => {
    const res = await viaDispatch(defaults())('POST', '/entities', {
      name: 'constructor', entityType: 'prototype', observations: ['__proto__', 'constructor'],
    });
    expect(res.status).toBe(201);
  });
});

describe('2. the router binds the input', () => {
  it('a custom route sees only its own path parameters, not caller params', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/items', params: { id: 'x', role: 'admin' } }));
    expect(res.status).toBe(200);
    expect((res.body as { params: unknown }).params).toEqual({});
  });

  it('params and query have no prototype', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/things/42', query: { a: 'b' } }));
    const body = res.body as { paramsProto: string; paramsInherited: string; queryProto: string };
    expect(body.paramsProto).toBe('null');
    expect(body.paramsInherited).toBe('undefined');
    expect(body.queryProto).toBe('null');
  });

  it('a params value that differs from the path value gets 400 and the handler does not run', async () => {
    const { router, seen } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/things/42', params: { id: '7' } }));
    expect(res.status).toBe(400);
    expect((res.body as { error: string }).error).toMatch(/id/);
    expect(seen).not.toHaveBeenCalled();
  });

  it('a params value that equals the path value passes', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/things/42', params: { id: '42' } }));
    expect(res.status).toBe(200);
    expect((res.body as { params: unknown }).params).toEqual({ id: '42' });
  });

  it('a params value of another type than the path value gets 400', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/things/42', params: { id: 42 as never } }));
    expect(res.status).toBe(400);
  });

  it('an array query value is joined with a comma, as serve does', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/items', query: { q: ['a', 'b'] as never } }));
    expect(res.status).toBe(200);
    expect((res.body as { query: unknown }).query).toEqual({ q: 'a,b' });
  });

  it('GET /search measures the joined length of an array q (no length bypass)', async () => {
    const res = await viaDispatch(defaults())('GET', '/search?q=a');
    expect(res.status).toBe(200);
    const bypass = await defaults().dispatch(base({ method: 'GET', path: '/search', query: { q: ['x'.repeat(5000)] as never } }));
    expect(bypass.status).toBe(400);
    expect(bypass.body).toEqual({ error: 'Query too long' });
  });

  it.each([
    ['an object', { length: 0 }],
    ['a number', 5],
    ['a nested array', [['a']]],
    ['an array that holds a number', ['a', 1]],
    ['null', null],
  ])('%s as a query value gets 400', async (_label, value) => {
    const { router, seen } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/items', query: { q: value as never } }));
    expect(res.status).toBe(400);
    expect(seen).not.toHaveBeenCalled();
  });

  it.each([
    ['query as text', { query: 'a=b' }],
    ['query as an array', { query: ['a'] }],
    ['params as text', { params: 'id=1' }],
    ['params as an array', { params: ['1'] }],
  ])('%s gets 400', async (_label, partial) => {
    const { router, seen } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/items', ...(partial as Partial<RestRequest>) }));
    expect(res.status).toBe(400);
    expect(seen).not.toHaveBeenCalled();
  });

  it('a missing query or params field counts as empty', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/items', query: undefined as never, params: null as never }));
    expect(res.status).toBe(200);
    expect((res.body as { query: unknown }).query).toEqual({});
  });

  it('a query value whose getter throws gets 400, not 500', async () => {
    const { router } = echoRouter();
    const query = Object.defineProperty({}, 'q', { enumerable: true, get: () => { throw new Error('boom'); } });
    const res = await router.dispatch(base({ method: 'GET', path: '/items', query: query as Record<string, string> }));
    expect(res.status).toBe(400);
  });

  it('an undefined query value counts as absent', async () => {
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'GET', path: '/items', query: { q: undefined as never, a: 'b' } }));
    expect(res.status).toBe(200);
    expect((res.body as { query: unknown }).query).toEqual({ a: 'b' });
  });

  it('an inherited query key is not read', async () => {
    const { router } = echoRouter();
    const query = Object.create({ q: 'inherited' }) as Record<string, string>;
    query.a = 'b';
    const res = await router.dispatch(base({ method: 'GET', path: '/items', query }));
    expect((res.body as { query: unknown; queryQ: unknown }).query).toEqual({ a: 'b' });
    expect((res.body as { queryQ: unknown }).queryQ).toBeNull();
  });

  describe.each([['__proto__'], ['constructor'], ['prototype']])('reserved key %s', (key) => {
    it('in the query gets 400 (dispatch)', async () => {
      const { router, seen } = echoRouter();
      const query = JSON.parse(`{"${key}":"x"}`) as Record<string, string>;
      const res = await router.dispatch(base({ method: 'GET', path: '/items', query }));
      expect(res.status).toBe(400);
      expect((res.body as { error: string }).error).toBe('Reserved key in the query');
      expect(seen).not.toHaveBeenCalled();
    });

    it('in the query gets 400 (serve)', async () => {
      const { router, seen } = echoRouter();
      const res = await viaServe(router)('GET', `/items?${key}=x`);
      expect(res.status).toBe(400);
      expect(seen).not.toHaveBeenCalled();
    });

    it('in a body gets 400 at any depth, in objects and arrays (dispatch and serve)', async () => {
      for (const send of [viaDispatch, viaServe]) {
        const { router, seen } = echoRouter();
        const text = `{"a":[{"b":{"${key}":1}}]}`;
        const res = await send(router)('POST', '/items', send === viaServe ? text : JSON.parse(text));
        expect(res.status).toBe(400);
        expect((res.body as { error: string }).error).toBe('Reserved key in the body');
        expect(seen).not.toHaveBeenCalled();
      }
    });

    it('in a POST /entities body gets 400 and creates nothing', async () => {
      const text = `{"name":"Zed","entityType":"person","observations":[],"${key}":{"isAdmin":true}}`;
      for (const send of [viaDispatch, viaServe]) {
        const res = await send(defaults())('POST', '/entities', send === viaServe ? text : JSON.parse(text));
        expect(res.status).toBe(400);
      }
      expect(await names()).toEqual([...NAMES].sort());
    });
  });

  it('a body nested deeper than the scan limit gets 400 (fails closed)', async () => {
    let value: unknown = JSON.parse('{"__proto__":1}');
    for (let i = 0; i < 80; i++) value = { next: value };
    const { router, seen } = echoRouter();
    const res = await router.dispatch(base({ method: 'POST', path: '/items', body: value }));
    expect(res.status).toBe(400);
    expect(seen).not.toHaveBeenCalled();
  });

  it('a body at the scan limit without a reserved key passes', async () => {
    let value: unknown = { leaf: 'x' };
    for (let i = 0; i < 60; i++) value = { next: value };
    const { router } = echoRouter();
    const res = await router.dispatch(base({ method: 'POST', path: '/items', body: value }));
    expect(res.status).toBe(200);
  });

  it('the handler gets the JSON copy that was size-checked and scanned, so a deep getter cannot change it', async () => {
    let reads = 0;
    const inner = Object.defineProperty({}, 'b', {
      enumerable: true,
      get: () => (reads++ === 0 ? { ok: 1 } : JSON.parse('{"__proto__":{"x":1}}')),
    });
    const hostile = { a: inner };
    let readsAtHandler = -1;
    let received: { a: object } | undefined;
    const router = new RestRouter(ctx, { allowUnauthenticated: true }).post('/probe', (req) => {
      readsAtHandler = reads;
      received = req.body as { a: object };
      return { status: 200, body: null };
    });
    const res = await router.dispatch(base({ method: 'POST', path: '/probe', body: hostile }));
    expect(res.status).toBe(200);
    expect(readsAtHandler).toBe(1);
    expect(received === (hostile as unknown)).toBe(false);
    expect(Object.getOwnPropertyDescriptor(received!.a, 'b')?.get).toBeUndefined();
    expect(received).toEqual({ a: { b: { ok: 1 } } });
  });

  it('a handler cannot change the request of the caller through query or params', async () => {
    const router = new RestRouter(ctx, { allowUnauthenticated: true })
      .get('/things/:id', (req) => {
        (req.query as Record<string, string>).q = 'changed';
        (req.params as Record<string, string>).id = 'changed';
        return { status: 200, body: null };
      });
    const query = { q: 'original' };
    const params = { id: '42' };
    await router.dispatch(base({ method: 'GET', path: '/things/42', query, params }));
    expect(query).toEqual({ q: 'original' });
    expect(params).toEqual({ id: '42' });
  });
});

describe.each([
  ['dispatch', viaDispatch],
  ['serve', viaServe],
])('3. documented requests of the default routes through %s', (_label, send) => {
  it('GET /entities lists entities with total', async () => {
    const res = await send(defaults())('GET', '/entities');
    expect(res.status).toBe(200);
    const body = res.body as { entities: Entity[]; total: number; nextCursor?: string };
    expect(body.entities.map((e) => e.name).sort()).toEqual([...NAMES].sort());
    expect(body.total).toBe(NAMES.length);
    expect(body.nextCursor).toBeUndefined();
  });

  it('GET /entities?limit=&offset= pages and reports nextCursor', async () => {
    const router = defaults();
    const first = (await send(router)('GET', '/entities?limit=2')).body as { entities: Entity[]; nextCursor?: string };
    expect(first.entities).toHaveLength(2);
    expect(first.nextCursor).toBe('2');
    const second = (await send(router)('GET', `/entities?limit=2&offset=${first.nextCursor}`)).body as { entities: Entity[]; nextCursor?: string };
    expect(second.entities).toHaveLength(2);
    expect(second.nextCursor).toBe('4');
    const last = (await send(router)('GET', '/entities?limit=2&offset=4')).body as { entities: Entity[]; nextCursor?: string };
    expect(last.entities).toHaveLength(2);
    expect(last.nextCursor).toBeUndefined();
  });

  it('GET /entities/:name returns the entity, 404 for a missing one', async () => {
    const router = defaults();
    const hit = await send(router)('GET', '/entities/Alice');
    expect(hit.status).toBe(200);
    expect((hit.body as Entity).name).toBe('Alice');
    expect((await send(router)('GET', '/entities/Nobody')).status).toBe(404);
  });

  it('GET /entities/:name decodes %2F once', async () => {
    const res = await send(defaults())('GET', '/entities/a%2Fb');
    expect(res.status).toBe(200);
    expect((res.body as Entity).name).toBe('a/b');
  });

  it('POST /entities creates an entity (201 with created)', async () => {
    const res = await send(defaults())('POST', '/entities', {
      name: 'Zed', entityType: 'person', observations: ['tester'], projectId: 'p1',
    });
    expect(res.status).toBe(201);
    const created = (res.body as { created: Entity[] }).created;
    expect(created.map((e) => e.name)).toEqual(['Zed']);
    expect(await names()).toContain('Zed');
  });

  it('POST /entities without projectId creates an entity', async () => {
    const res = await send(defaults())('POST', '/entities', { name: 'Zoe', entityType: 'person', observations: [] });
    expect(res.status).toBe(201);
  });

  it('DELETE /entities/:name answers 204 and removes the entity', async () => {
    const res = await send(defaults())('DELETE', '/entities/Bob');
    expect(res.status).toBe(204);
    expect(await names()).not.toContain('Bob');
  });

  it('GET /search?q= returns matches with total', async () => {
    const res = await send(defaults())('GET', '/search?q=developer');
    expect(res.status).toBe(200);
    const body = res.body as { entities: Entity[]; total: number };
    expect(body.total).toBe(NAMES.length);
    expect(body.entities.length).toBe(NAMES.length);
  });

  it('GET /search?q=&limit=&offset= pages and reports nextCursor', async () => {
    const router = defaults();
    const first = (await send(router)('GET', '/search?q=developer&limit=4&offset=0')).body as { entities: Entity[]; nextCursor?: string };
    expect(first.entities).toHaveLength(4);
    expect(first.nextCursor).toBe('4');
    const rest = (await send(router)('GET', '/search?q=developer&limit=4&offset=4')).body as { entities: Entity[]; nextCursor?: string };
    expect(rest.entities).toHaveLength(2);
    expect(rest.nextCursor).toBeUndefined();
  });

  it('GET /search without q answers 200', async () => {
    expect((await send(defaults())('GET', '/search')).status).toBe(200);
  });

  it('a repeated query key reaches the handler comma-joined', async () => {
    const { router } = echoRouter();
    const res = await send(router)('GET', '/items?q=a&q=b');
    expect((res.body as { query: unknown }).query).toEqual({ q: 'a,b' });
  });
});

describe('4. documented requests with a key', () => {
  it('a key with read and write scope lists, creates and deletes', async () => {
    const store = new APIKeyStore();
    const { plaintext } = store.issue({ scopes: ['entities:read', 'entities:write'] });
    const router = RestRouter.withDefaults(ctx, { auth: new ApiKeyAuthMiddleware({ store }) });
    const authed = async (method: RestRequest['method'], path: string, body: unknown = null) =>
      router.dispatch(base({ method, path, body, headers: { authorization: `Bearer ${plaintext}` } }));
    expect((await authed('GET', '/entities')).status).toBe(200);
    expect((await authed('POST', '/entities', { name: 'Zed', entityType: 'person', observations: [] })).status).toBe(201);
    expect((await authed('DELETE', '/entities/Zed')).status).toBe(204);
  });
});
