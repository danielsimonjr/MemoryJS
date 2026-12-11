/**
 * Security and correctness fixes of the REST router, the auth middleware and the limiter.
 */

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { IncomingMessage } from 'node:http';
import { Socket } from 'node:net';
import { RestRouter, type RestRequest, type RestResponse } from '../../../src/adapters/RestRouter.js';
import { ApiKeyAuthMiddleware } from '../../../src/adapters/ApiKeyAuthMiddleware.js';
import { RateLimiter } from '../../../src/adapters/RateLimiter.js';
import { APIKeyStore } from '../../../src/security/APIKeyStore.js';
import type { ManagerContext } from '../../../src/core/ManagerContext.js';
import { logger } from '../../../src/utils/logger.js';

const ctx = {} as ManagerContext;

function request(partial: Partial<RestRequest>): RestRequest {
  return { method: 'GET', path: '/', params: {}, query: {}, body: null, headers: {}, ...partial };
}

async function serve(
  router: RestRouter,
  method: string,
  url: string,
  headers: Record<string, string | string[]> = {},
  chunks: string[] = [],
): Promise<{ status: number; body: unknown }> {
  const req = new IncomingMessage(new Socket());
  req.method = method;
  req.url = url;
  req.headers = headers as never;
  for (const chunk of chunks) req.push(Buffer.from(chunk));
  req.push(null);
  const output = { statusCode: 0, headersSent: false, setHeader: vi.fn(), getHeader: vi.fn(), end: vi.fn() };
  try {
    await router.serve(req, output as never);
    const raw = output.end.mock.calls[0]?.[0] as string | undefined;
    return { status: output.statusCode, body: raw === undefined ? null : JSON.parse(raw) };
  } finally {
    req.destroy();
  }
}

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

describe('S1: one canonical path for the scope lookup and the router', () => {
  const mappings = {
    prefix: (_m: string, p: string): readonly string[] => (p.startsWith('/admin') ? ['admin'] : []),
    exact: (_m: string, p: string): readonly string[] => (p === '/admin/x' ? ['admin'] : []),
  };
  const variants = [
    '//admin/x', '/admin/x/', '/admin//x', '/admin/./x', '/a/../admin/x', '/%2e%2e/admin/x',
    '/admin%2Fx', '/ADMIN/x', '/admin/x?q=1', '/%61dmin/x', '/admin/%2E/x',
  ];

  function setup(mapping: keyof typeof mappings) {
    const store = new APIKeyStore();
    const user = store.issue({ scopes: [] }).plaintext;
    const admin = store.issue({ scopes: ['admin'] }).plaintext;
    const auth = new ApiKeyAuthMiddleware({ store, requiredScopes: mappings[mapping] });
    const router = new RestRouter(ctx, { auth }).get('/admin/x', () => ({ status: 200, body: { ok: true } }));
    return { router, user: `Bearer ${user}`, admin: `Bearer ${admin}` };
  }

  for (const mapping of ['prefix', 'exact'] as const) {
    for (const path of variants) {
      it(`${mapping} mapping: ${path} never reaches the admin route without the scope (dispatch)`, async () => {
        const { router, user } = setup(mapping);
        const res = await router.dispatch(request({ path, headers: { authorization: user } }));
        expect([400, 403, 404]).toContain(res.status);
      });
      it(`${mapping} mapping: ${path} never reaches the admin route without the scope (serve)`, async () => {
        const { router, user } = setup(mapping);
        const res = await serve(router, 'GET', path, { authorization: user });
        expect([400, 403, 404]).toContain(res.status);
      });
    }
    it(`${mapping} mapping: equivalent spellings reach the route with the scope`, async () => {
      const { router, admin } = setup(mapping);
      for (const path of ['/admin/x', '//admin/x', '/admin/x/', '/admin//x', '/%61dmin/x']) {
        expect((await router.dispatch(request({ path, headers: { authorization: admin } }))).status).toBe(200);
        expect((await serve(router, 'GET', path, { authorization: admin })).status).toBe(200);
      }
    });
  }

  it('dot segments and encoded separators in a dispatch path get 400', async () => {
    const router = new RestRouter(ctx).get('/a/:b', () => ({ status: 200, body: null }));
    for (const path of ['/a/./b', '/a/../b', '/a/%2e%2E', '/a/b?x=1', '/a/b#f', 'a/b', '']) {
      expect((await router.dispatch(request({ path }))).status, path).toBe(400);
    }
  });

  it('an encoded slash stays inside one parameter', async () => {
    const router = new RestRouter(ctx).get('/e/:name', (req) => ({ status: 200, body: { name: req.params.name, path: req.path } }));
    const res = await router.dispatch(request({ path: '/e/a%2Fb/' }));
    expect(res).toEqual({ status: 200, body: { name: 'a/b', path: '/e/a%2Fb' } });
  });
});

describe('C1: repeated query keys are comma-joined', () => {
  it('serve joins ?q=a&q=b as a,b', async () => {
    const router = new RestRouter(ctx).get('/q', (req) => ({ status: 200, body: req.query }));
    expect(await serve(router, 'GET', '/q?q=a&q=b&r=1')).toEqual({ status: 200, body: { q: 'a,b', r: '1' } });
  });
});

describe('C2: JSON media type', () => {
  const router = () => new RestRouter(ctx).post('/b', (req) => ({ status: 200, body: { body: req.body } }));
  it.each(['application/json', 'Application/JSON', 'application/json; charset=utf-8', 'application/merge-patch+json', ' APPLICATION/LD+JSON ;q=1'])(
    '%s is parsed', async (type) => {
      expect(await serve(router(), 'POST', '/b', { 'content-type': type }, ['{"a":1}'])).toEqual({ status: 200, body: { body: { a: 1 } } });
    },
  );
  it.each(['text/notjsonreally', 'text/plain', 'application/jsonx', 'json', 'application/x-json-stream'])('%s is not parsed', async (type) => {
    expect(await serve(router(), 'POST', '/b', { 'content-type': type }, ['{"a":1}'])).toEqual({ status: 200, body: { body: null } });
  });
});

describe('C3: expected client errors are not logged at error level', () => {
  it('413, 400 bad JSON and 400 bad URL encoding log at warn; a 500 logs at error', async () => {
    const router = new RestRouter(ctx, { maxBodyBytes: 4 })
      .post('/b', () => ({ status: 200, body: null }))
      .get('/e/:n', () => ({ status: 200, body: null }))
      .get('/boom', () => { throw new Error('boom'); });
    const json = { 'content-type': 'application/json' };
    expect((await serve(router, 'POST', '/b', json, ['{"a":12345}'])).status).toBe(413);
    expect((await serve(router, 'POST', '/b', json, ['{x'])).status).toBe(400);
    expect((await router.dispatch(request({ path: '/e/%E0%A4%A' }))).status).toBe(400);
    expect(errorSpy).not.toHaveBeenCalled();
    expect((await router.dispatch(request({ path: '/boom' }))).status).toBe(500);
    expect(errorSpy).toHaveBeenCalledTimes(1);
  });
});

describe('S7 and S8: header names in any letter case, malformed header values', () => {
  function setup() {
    const store = new APIKeyStore();
    const key = store.issue({ scopes: [] }).plaintext;
    const auth = new ApiKeyAuthMiddleware({ store });
    const router = new RestRouter(ctx, { auth }).get('/x', () => ({ status: 200, body: { ok: true } }));
    return { router, auth, key };
  }

  it('reads Authorization and X-Api-Key in any letter case (dispatch and extractKey)', async () => {
    const { router, auth, key } = setup();
    for (const headers of [{ Authorization: `Bearer ${key}` }, { AUTHORIZATION: `bearer ${key}` }, { 'X-API-Key': key }]) {
      expect((await router.dispatch(request({ path: '/x', headers }))).status).toBe(200);
      expect(auth.extractKey(request({ headers }))).toBe(key);
    }
  });

  it('answers 400, never rejects, for a repeated or non-string credential header', async () => {
    const { router, key } = setup();
    const bad: unknown[] = [
      { authorization: [`Bearer ${key}`] },
      { authorization: [`Bearer ${key}`, 'Bearer other'] },
      { 'x-api-key': 42 },
      { authorization: `Bearer ${key}`, Authorization: 'Bearer other' },
      { accept: { nested: true } },
    ];
    for (const headers of bad) {
      expect((await router.dispatch(request({ path: '/x', headers: headers as never }))).status).toBe(400);
    }
  });

  it('treats missing headers as empty and refuses a non-string clientAddress', async () => {
    const { router, key } = setup();
    expect((await router.dispatch(request({ path: '/x', headers: undefined as never }))).status).toBe(401);
    const res = await router.dispatch(
      request({ path: '/x', headers: { authorization: `Bearer ${key}` }, clientAddress: 7 as never }),
    );
    expect(res.status).toBe(400);
    const joined = await new RestRouter(ctx, { allowUnauthenticated: true })
      .get('/h', (req) => ({ status: 200, body: req.headers }))
      .dispatch(request({ path: '/h', headers: { Accept: ['a', 'b'] as never } }));
    expect(joined).toEqual({ status: 200, body: { accept: 'a, b' } });
  });

  it('serve on a real socket refuses a repeated credential header', async () => {
    const http = await import('node:http');
    const net = await import('node:net');
    const { router, key } = setup();
    const server = http.createServer((q, s) => void router.serve(q, s));
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
    const port = (server.address() as import('node:net').AddressInfo).port;
    const send = (head: string): Promise<string> =>
      new Promise((resolve) => {
        const c = net.connect(port, '127.0.0.1', () => c.write(`GET /x HTTP/1.1\r\nHost: h\r\nConnection: close\r\n${head}\r\n\r\n`));
        let data = '';
        c.on('data', (b) => (data += b));
        c.on('close', () => resolve(data.split('\r\n')[0]!));
      });
    try {
      expect(await send(`Authorization: Bearer ${key}\r\nAuthorization: Bearer other`)).toContain(' 400 ');
      expect(await send(`X-Api-Key: ${key}\r\nX-Api-Key: other`)).toContain(' 400 ');
      expect(await send(`Authorization: Bearer ${key}`)).not.toContain(' 400 ');
    } finally {
      await new Promise((r) => server.close(r));
    }
  });

  it('reads each request field once and answers 400 for a request that throws on read', async () => {
    const router = new RestRouter(ctx, { allowUnauthenticated: true, rateLimiter: new RateLimiter({ capacity: 5, refillPerSecond: 0 }) })
      .get('/b', () => ({ status: 200, body: null }));
    let reads = 0;
    const flip = { ...request({ path: '/b' }), get clientAddress() { return reads++ === 0 ? '192.0.2.1' : ({} as string); } };
    expect((await router.dispatch(flip as RestRequest)).status).toBe(200);
    const trap = new Proxy(request({ path: '/b' }), { get() { throw new Error('trap'); }, ownKeys() { throw new Error('trap'); } });
    expect((await router.dispatch(trap)).status).toBe(400);
  });

  it('checks the size of the same body that the handler gets', async () => {
    let reads = 0;
    const big = 'x'.repeat(64);
    const req = { ...request({ path: '/b' }), get body() { return reads++ === 0 ? big : 'ok'; } };
    const router = new RestRouter(ctx, { allowUnauthenticated: true, maxBodyBytes: 16 })
      .get('/b', (r) => ({ status: 200, body: r.body }));
    expect((await router.dispatch(req as RestRequest)).status).toBe(413);
  });

  it('serve applies the same header rules as dispatch', async () => {
    const { router, key } = setup();
    expect((await serve(router, 'GET', '/x', { authorization: [`Bearer ${key}`, 'Bearer other'] })).status).toBe(400);
    expect((await serve(router, 'GET', '/x', { 'x-api-key': [key] })).status).toBe(400);
    const echo = new RestRouter(ctx, { allowUnauthenticated: true }).get('/h', (req) => ({ status: 200, body: req.headers }));
    expect(await serve(echo, 'GET', '/h', { accept: ['a', 'b'] })).toEqual({ status: 200, body: { accept: 'a, b' } });
  });
});

describe('S6: a request target that new URL refuses', () => {
  it.each(['//[', '/[', '//[::1', 'http://[/x'])('%s gets a 4xx before authentication and logs no error', async (url) => {
    const store = new APIKeyStore();
    const router = new RestRouter(ctx, { auth: new ApiKeyAuthMiddleware({ store }) });
    const res = await serve(router, 'GET', url);
    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.status).toBeLessThan(500);
    expect(JSON.stringify(res.body)).not.toMatch(/at |\\|\/src\//);
    expect(errorSpy).not.toHaveBeenCalled();
  });

  it('a target that is not origin-form or absolute-form gets 400', async () => {
    const router = new RestRouter(ctx).get('/x', () => ({ status: 200, body: null }));
    expect((await serve(router, 'GET', '*')).status).toBe(400);
    expect((await serve(router, 'GET', 'x')).status).toBe(400);
    expect((await serve(router, 'GET', 'http://host.example/x?a=1')).status).toBe(200);
  });

  it('the authority of an absolute-form target ends at ?, # or /', async () => {
    const router = new RestRouter(ctx).get('/x', () => ({ status: 200, body: null }));
    expect((await serve(router, 'GET', 'http://host.example?/x')).status).toBe(404);
    expect((await serve(router, 'GET', 'http://host.example#/x')).status).toBe(404);
    expect((await serve(router, 'GET', 'http://host.example:8080/x')).status).toBe(200);
  });
});

describe('S9: the limiter survives a clock step back', () => {
  it('a step back neither locks a client out nor grants tokens; a step forward refills from the new anchor', () => {
    let now = 1_000_000;
    const clock = vi.spyOn(Date, 'now').mockImplementation(() => now);
    try {
      const limiter = new RateLimiter({ capacity: 3, refillPerSecond: 1 });
      expect(limiter.check('k')).toMatchObject({ allowed: true, remaining: 2 });
      now -= 10_000;
      expect(limiter.peek('k')).toMatchObject({ allowed: true, remaining: 2 });
      expect(limiter.check('k')).toMatchObject({ allowed: true, remaining: 1 });
      expect(limiter.check('k')).toMatchObject({ allowed: true, remaining: 0 });
      const denied = limiter.check('k');
      expect(denied.allowed).toBe(false);
      expect(Date.parse(denied.resetAt!) - now).toBe(1000);
      now += 1000;
      expect(limiter.check('k')).toMatchObject({ allowed: true, remaining: 0 });
      expect(limiter.prune(60_000)).toBe(0);
    } finally {
      clock.mockRestore();
    }
  });
});

describe('S3: a request field cannot pose as a rejection', () => {
  it('a request with a status field still reaches its route', async () => {
    const router = new RestRouter(ctx).get('/x', () => ({ status: 200, body: { ok: true } }));
    const forged = { ...request({ path: '/x' }), status: 418 } as RestRequest;
    expect(await router.dispatch(forged)).toEqual({ status: 200, body: { ok: true } });
    const viaServe = await serve(router, 'GET', '/x');
    expect(viaServe).toEqual({ status: 200, body: { ok: true } });
  });
});

describe('S2: the router is the only writer of req.auth', () => {
  it('drops a caller-supplied auth on an unauthenticated router (handler and limiter key)', async () => {
    const rateLimiter = new RateLimiter({ capacity: 1, refillPerSecond: 0 });
    const router = new RestRouter(ctx, { allowUnauthenticated: true, rateLimiter })
      .get('/who', (req) => ({ status: 200, body: { auth: req.auth ?? null } }));
    const forged = (keyId: string) =>
      request({ path: '/who', clientAddress: '192.0.2.1', auth: { keyId, scopes: [], projectIds: ['p'] } });
    expect(await router.dispatch(forged('k1'))).toEqual({ status: 200, body: { auth: null } });
    expect((await router.dispatch(forged('k2'))).status).toBe(429);
  });

  it('replaces a caller-supplied auth with the key of the request', async () => {
    const store = new APIKeyStore();
    const key = store.issue({ scopes: ['entities:read'], projectIds: ['mine'] }).plaintext;
    const router = new RestRouter(ctx, { auth: new ApiKeyAuthMiddleware({ store }) })
      .get('/who', (req) => ({ status: 200, body: { projectIds: req.auth?.projectIds ?? null } }));
    const res = await router.dispatch(
      request({ path: '/who', headers: { authorization: `Bearer ${key}` }, auth: { keyId: 'x', scopes: ['*'] } }),
    );
    expect(res).toEqual({ status: 200, body: { projectIds: ['mine'] } });
  });
});
