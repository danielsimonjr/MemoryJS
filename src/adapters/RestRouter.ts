/**
 * REST Router
 *
 * Phase 4 step 46 (§12.2) — framework-agnostic dispatch table that
 * maps HTTP method + path to handler functions. Designed to plug into
 * any Node HTTP framework (Fastify, Express, Hono, native http) by
 * adapting the framework's request/response into the small
 * `RestRequest` / `RestResponse` shapes defined here.
 *
 * **No external deps.** The library doesn't take on Fastify/Express
 * directly — callers wire whatever framework they prefer using the
 * `dispatch` method. A minimal `serve(req, res)` adapter for Node's
 * built-in `http` module is provided as a reference.
 *
 * @module adapters/RestRouter
 * @public `RestRequest` / `RestResponse` / `RouteDefinition` are
 *   stable. `withDefaults` mounts may gain routes additively in
 *   future minors.
 */

import type { IncomingMessage, ServerResponse } from 'http';
import { isIP } from 'net';
import type { ManagerContext } from '../core/ManagerContext.js';
import { logger } from '../utils/logger.js';
import { paginate, parsePaginationParams } from './pagination.js';
import type { ApiKeyAuthMiddleware, AuthContext } from './ApiKeyAuthMiddleware.js';
import { RateLimiter } from './RateLimiter.js';
import { ValidationError } from '../utils/errors.js';
import { UNSAFE_RECORD_KEYS, scanUnsafeKeys } from '../utils/ownValue.js';
import type { Entity } from '../types/types.js';

/** HTTP methods this router handles. */
export type RestMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

/** Framework-agnostic request envelope. */
export interface RestRequest {
  method: RestMethod;
  /**
   * Request path, without a query string. The router replaces it with its canonical form before
   * authentication (see {@link canonicalPath}), so the scope mapping, `onReject`, the route
   * matcher and the handler all see the same value.
   */
  path: string;
  /**
   * Path parameters extracted by the router (e.g. `{ name: 'alice' }`). The router is the only
   * writer: a handler gets exactly the parameters of its route, in an object without a prototype.
   * A value that the caller sets for a route parameter name must equal the path value, else the
   * request gets 400. Any other caller key is dropped.
   */
  params: Record<string, string>;
  /**
   * Parsed query string. Multi-valued params come through as comma-joined strings: `serve` joins a
   * repeated key, and `dispatch` joins a string array. A value of another type gets 400, and so does
   * a reserved key (`__proto__`, `constructor`, `prototype`). The handler gets a copy that holds
   * own string values and has no prototype.
   */
  query: Record<string, string>;
  /**
   * Parsed JSON body, or null when the request had none. A reserved key at any depth, or a nesting
   * deeper than 64 levels, gets 400. The body is never merged into `params` or `query`. `dispatch`
   * gives the handler a JSON copy of the body that it size-checked and scanned, so a getter, a
   * `Date` or an `undefined` field of the caller's object reaches the handler as plain JSON.
   */
  body: unknown;
  /**
   * Incoming headers. `dispatch` accepts any letter case and gives handlers lowercase keys.
   * A repeated value (an array) is joined with `, `, except for `authorization` and `x-api-key`:
   * a repeated or non-string credential header gets 400, because the router cannot tell which
   * copy a proxy wrote.
   */
  headers: Record<string, string>;
  /**
   * Authenticated principal, attached by the router when an
   * {@link ApiKeyAuthMiddleware} is configured (Sec9). Absent on
   * unauthenticated routers. The router is the only writer: `dispatch`
   * and `serve` drop a value that the caller puts here.
   */
  auth?: AuthContext;
  /**
   * Network address of the client. `serve()` fills it from the socket.
   * The router uses it only to key rate-limit buckets; it is never trusted
   * for authorization. Without it, the pre-authentication budget does not
   * apply. Behind a reverse proxy, set it from a header that only the proxy
   * can write. IPv6 addresses share a bucket per /64.
   */
  clientAddress?: string;
}

/** Framework-agnostic response envelope. */
export interface RestResponse {
  status: number;
  body: unknown;
  /** Optional response headers. */
  headers?: Record<string, string>;
}

/** Handler signature. Async; thrown errors become a 500 unless they carry
 * an integer HTTP error `status` from 400–599. The response body carries a
 * fixed message for the status; thrown error messages never reach clients. */
export type RestHandler = (
  req: RestRequest,
  ctx: ManagerContext,
) => Promise<RestResponse> | RestResponse;

/**
 * Pattern-based route definition. The pattern uses `:name` segments
 * (Express-style) which become `params[name]` on the dispatched
 * request. No regex support — keep the pattern simple so any HTTP
 * framework can adapt to it without surprises.
 */
export interface RouteDefinition {
  method: RestMethod;
  pattern: string;
  handler: RestHandler;
}

/** Optional router configuration. */
export interface RestRouterOptions {
  /**
   * Sec9: authentication middleware. When set, EVERY dispatched request
   * is authenticated (401 on missing/invalid key, 403 on insufficient
   * scope) before route matching, and the validated `{ keyId, scopes }`
   * is attached as `req.auth` for handlers. When omitted the router is
   * UNAUTHENTICATED — see the {@link RestRouter.withDefaults} warning.
   */
  auth?: ApiKeyAuthMiddleware;
  /** Maximum JSON request body size in bytes for serve(). Default: 1 MiB. */
  maxBodyBytes?: number;
  /**
   * Explicit opt-in to mount {@link RestRouter.withDefaults} routes without
   * authentication. Ignored when `auth` is set. Required when `auth` is
   * omitted — otherwise `withDefaults` throws.
   */
  allowUnauthenticated?: boolean;
  /**
   * Time limit in milliseconds for reading a request body in `serve()`.
   * A slower body gets 408. Default: 10 000.
   */
  bodyTimeoutMs?: number;
  /**
   * Budget for requests that FAIL authentication, keyed by
   * {@link RestRequest.clientAddress}. When the budget of an address is
   * empty, a request with an invalid key gets 429; a valid key still
   * passes, so a flood from a shared address cannot lock out valid keys.
   * Only failed attempts consume tokens, and no request body is read for
   * them. Default when `auth` is set: 60 failures, refilled at 1 per second,
   * at most 10 000 addresses.
   */
  preAuthLimiter?: RateLimiter;
  /**
   * Optional limiter for accepted requests, keyed by API key id (or by
   * client address on an unauthenticated router). No default.
   */
  rateLimiter?: RateLimiter;
  /** Input limits for the default routes. */
  limits?: Partial<RestLimits>;
}

/** Input limits applied by the {@link RestRouter.withDefaults} routes. */
export interface RestLimits {
  /** Maximum length of the `/search` query `q`. Default 1024. */
  maxQueryLength: number;
  /** Maximum length of an entity `name` (body or path) and `projectId`. Default 500, as the entity schema. */
  maxNameLength: number;
  /** Maximum length of `entityType`. Default 100, as the entity schema. */
  maxEntityTypeLength: number;
  /** Maximum number of observations on a created entity. Default 1000. */
  maxObservations: number;
  /** Maximum length of one observation. Default 5000, as the entity schema. */
  maxObservationLength: number;
}

const DEFAULT_LIMITS: RestLimits = {
  maxQueryLength: 1024,
  maxNameLength: 500,
  maxEntityTypeLength: 100,
  maxObservations: 1000,
  maxObservationLength: 5000,
};

/** Largest delay Node's `setTimeout` honors; larger values fire after about 1 ms. */
const MAX_TIMER_MS = 2_147_483_647;

/**
 * Dispatch table over typed routes.
 *
 * @example
 * ```typescript
 * const router = new RestRouter(ctx);
 * router.get('/entities/:name', async (req, ctx) => {
 *   const entity = await ctx.entityManager.getEntity(req.params.name);
 *   return entity ? { status: 200, body: entity } : { status: 404, body: { error: 'not found' } };
 * });
 * // Wire into your framework:
 * fastify.all('/api/*', async (req, reply) => reply.code(...).send(await router.dispatch(...)));
 * ```
 */
export class RestRouter {
  private readonly routes: RouteDefinition[] = [];
  private readonly auth?: ApiKeyAuthMiddleware;
  private readonly maxBodyBytes: number;
  private readonly bodyTimeoutMs: number;
  private readonly preAuthLimiter?: RateLimiter;
  private readonly rateLimiter?: RateLimiter;
  /** Input limits for the default routes. */
  readonly limits: Readonly<RestLimits>;

  constructor(private ctx: ManagerContext, options?: RestRouterOptions) {
    this.auth = options?.auth;
    this.maxBodyBytes = options?.maxBodyBytes ?? 1024 * 1024;
    if (!Number.isSafeInteger(this.maxBodyBytes) || this.maxBodyBytes < 0) {
      throw new RangeError('RestRouter: maxBodyBytes must be a non-negative safe integer');
    }
    this.bodyTimeoutMs = options?.bodyTimeoutMs ?? 10_000;
    if (!Number.isSafeInteger(this.bodyTimeoutMs) || this.bodyTimeoutMs < 1 || this.bodyTimeoutMs > MAX_TIMER_MS) {
      throw new RangeError(`RestRouter: bodyTimeoutMs must be an integer from 1 to ${MAX_TIMER_MS}`);
    }
    this.limits = { ...DEFAULT_LIMITS, ...options?.limits };
    for (const [name, value] of Object.entries(this.limits)) {
      if (!Number.isSafeInteger(value) || value < 0) {
        throw new RangeError(`RestRouter: limits.${name} must be a non-negative safe integer`);
      }
    }
    this.preAuthLimiter = options?.preAuthLimiter ??
      (this.auth ? new RateLimiter({ capacity: 60, refillPerSecond: 1 }) : undefined);
    this.rateLimiter = options?.rateLimiter;
    if (this.auth) warnUnscopedKeysOnce(this.auth.unscopedKeyCount());
  }

  /** Register a `GET` route. */
  get(pattern: string, handler: RestHandler): this {
    this.routes.push({ method: 'GET', pattern, handler });
    return this;
  }

  /** Register a `POST` route. */
  post(pattern: string, handler: RestHandler): this {
    this.routes.push({ method: 'POST', pattern, handler });
    return this;
  }

  /** Register a `PUT` route. */
  put(pattern: string, handler: RestHandler): this {
    this.routes.push({ method: 'PUT', pattern, handler });
    return this;
  }

  /** Register a `DELETE` route. */
  delete(pattern: string, handler: RestHandler): this {
    this.routes.push({ method: 'DELETE', pattern, handler });
    return this;
  }

  /** Register a `PATCH` route. */
  patch(pattern: string, handler: RestHandler): this {
    this.routes.push({ method: 'PATCH', pattern, handler });
    return this;
  }

  /** Register a route with an explicit method. */
  route(def: RouteDefinition): this {
    this.routes.push(def);
    return this;
  }

  /** Read-only list of registered routes (useful for OpenAPI generation). */
  list(): ReadonlyArray<Readonly<RouteDefinition>> {
    return this.routes;
  }

  /**
   * Dispatch a request through the registered routes. Returns a 404
   * response when no route matches, a 500 (or the thrown error's
   * `.status`) when the matched handler throws.
   *
   * When an auth middleware is configured (see {@link RestRouterOptions}),
   * authentication + scope checks run FIRST — before route matching — so
   * unauthenticated probes cannot distinguish existing from missing
   * routes, and `req.auth` is populated for the matched handler.
   */
  async dispatch(req: RestRequest): Promise<RestResponse> {
    const authorized = this.authorize(req);
    if (!authorized.ok) return authorized.response;
    // Serialize the body once. The size check, the reserved-key scan and the handler all see this
    // one JSON copy, so a getter on the caller's object cannot return another value later.
    let bound = authorized.req;
    const { body } = bound;
    if (body !== null && body !== undefined) {
      let bytes: number;
      let copy: unknown;
      try {
        const text = JSON.stringify(body);
        bytes = Buffer.byteLength(text);
        copy = JSON.parse(text);
      } catch {
        return errorResponse(new HttpInputError(400, 'Invalid request body'));
      }
      if (bytes > this.maxBodyBytes) return errorResponse(new HttpInputError(413, 'Request body too large'));
      bound = { ...bound, body: copy };
    }
    return this.dispatchRoutes(bound);
  }

  /**
   * Apply the pre-authentication budget, authentication and the accepted-
   * request limiter. Returns the request with `auth` attached, or the
   * rejection response, as a tagged result that no request field can forge.
   */
  private authorize(original: RestRequest): Authorization {
    const req = snapshot(original);
    if (req === undefined) return reject(errorResponse(new HttpInputError(400, 'Invalid request')));
    const path = canonicalPath(req.path);
    if (path instanceof HttpInputError) return reject(errorResponse(path));
    const headers = normalizeHeaders(req.headers);
    if (headers instanceof HttpInputError) return reject(errorResponse(headers));
    if (req.clientAddress !== undefined && typeof req.clientAddress !== 'string') {
      return reject(errorResponse(new HttpInputError(400, 'Invalid client address')));
    }
    // The router is the only writer of `auth`: a caller-supplied value must not choose the
    // tenancy scope or the limiter bucket.
    let checked: RestRequest = { ...req, path, headers };
    delete checked.auth;
    const client = checked.clientAddress ? `addr:${clientBucket(checked.clientAddress)}` : undefined;
    if (this.auth) {
      const outcome = this.auth.authenticate(checked);
      if (!outcome.ok) {
        if (outcome.response.status !== 401 || !this.preAuthLimiter || !client) return reject(outcome.response);
        const verdict = this.preAuthLimiter.check(client);
        return reject(verdict.allowed ? outcome.response : tooManyRequests(verdict.resetAt));
      }
      checked = { ...checked, auth: outcome.auth };
    }
    if (this.rateLimiter) {
      const verdict = this.rateLimiter.check(checked.auth ? `key:${checked.auth.keyId}` : client ?? 'addr:unknown');
      if (!verdict.allowed) return reject(tooManyRequests(verdict.resetAt));
    }
    return { ok: true, req: checked };
  }

  private async dispatchRoutes(req: RestRequest): Promise<RestResponse> {
    for (const route of this.routes) {
      if (route.method !== req.method) continue;
      try {
        const matched = matchPath(route.pattern, req.path);
        if (!matched) continue;
        const bound = bindInput(req, matched);
        if (bound instanceof HttpInputError) return errorResponse(bound);
        return await route.handler(bound, this.ctx);
      } catch (err) {
        const response = errorResponse(err);
        logFailure(response, `[RestRouter] ${route.method} ${route.pattern} threw:`, err);
        return response;
      }
    }
    return notFound();
  }

  /**
   * Build a default route table covering common entity operations.
   * Mounts `GET /entities`, `GET /entities/:name`, `POST /entities`,
   * `DELETE /entities/:name`, `GET /search?q=...`. Callers can
   * extend with `router.get(...)` etc.
   *
   * ## ⚠️ SECURITY WARNING — unauthenticated by default
   *
   * Without `options.auth`, mounting these routes exposes an
   * **unauthenticated read/WRITE HTTP surface**: anyone who can reach
   * the listener can enumerate every entity (`GET /entities`), create
   * entities (`POST /entities`), and delete them
   * (`DELETE /entities/:name`). Only mount the default routes without
   * auth on a loopback/trusted-network listener. For anything else,
   * pass an {@link ApiKeyAuthMiddleware}:
   *
   * ```typescript
   * const auth = new ApiKeyAuthMiddleware({ store: apiKeyStore });
   * const router = RestRouter.withDefaults(ctx, { auth });
   * // Local-only dev listener — explicit opt-in required:
   * const devRouter = RestRouter.withDefaults(ctx, { allowUnauthenticated: true });
   * ```
   *
   * With auth configured, mutations additionally require the
   * `entities:write` scope (default scope mapping).
   *
   * ## Project scoping
   *
   * A key with `projectIds` (see `APIKeyStore.issue`) sees only entities
   * whose `projectId` is in that list. Entities without a `projectId` are
   * hidden from such keys. List and search filter before pagination.
   * A direct read or delete of an entity outside the list returns 404, the
   * same response as a missing entity, so existence is not revealed.
   * Creation must name an allowed `projectId` (403 otherwise). Because names
   * are unique across projects, a scoped key that creates an existing name
   * gets 409. A key without `projectIds`, and an unauthenticated router,
   * keep full access.
   *
   * **Security note.** The two 409 answers show that a hidden entity exists:
   * a scoped `POST` of a name that another project holds, and a scoped
   * `DELETE` of an entity with a relation to an entity the key cannot see.
   * Names are unique across projects, so any answer other than 201 for a
   * taken name reveals the name. Do not put secret data in entity names.
   */
  static withDefaults(ctx: ManagerContext, options?: RestRouterOptions): RestRouter {
    if (!options?.auth && !options?.allowUnauthenticated) {
      throw new Error(
        'RestRouter.withDefaults requires either options.auth or options.allowUnauthenticated=true. ' +
          'Mounting unauthenticated entity CRUD on a network listener is unsafe.',
      );
    }
    const router = new RestRouter(ctx, options);
    const limits = router.limits;
    router
      .get('/entities', async (req, c) => {
        const graph = await c.storage.loadGraph();
        const params = parsePaginationParams(req.query);
        // Filter before pagination so totals and cursors count only visible entities.
        const result = paginate(visibleEntities(req, graph.entities), params);
        return { status: 200, body: { entities: result.page, total: result.total, nextCursor: result.nextCursor } };
      })
      .get('/entities/:name', async (req, c) => {
        if (req.params.name!.length > limits.maxNameLength) {
          return { status: 400, body: { error: 'Field length out of range' } };
        }
        const entity = await c.entityManager.getEntity(req.params.name!);
        // An entity outside the key's projects is reported exactly like a missing one.
        return entity && canAccess(req, entity) ? { status: 200, body: entity } : notFound();
      })
      .post('/entities', async (req, c) => {
        const body = req.body as Record<string, unknown> | null;
        if (
          !body ||
          typeof body !== 'object' ||
          typeof body.name !== 'string' ||
          typeof body.entityType !== 'string' ||
          !Array.isArray(body.observations) ||
          !body.observations.every((o) => typeof o === 'string') ||
          (body.projectId !== undefined && typeof body.projectId !== 'string')
        ) {
          return {
            status: 400,
            body: {
              error:
                'Body must be an Entity object with string `name`, string `entityType`, string[] `observations` and optional string `projectId`',
            },
          };
        }
        const { name, entityType } = body;
        const projectId = body.projectId as string | undefined;
        const observations = body.observations as string[];
        // Mirror the entity schema at the boundary: a schema failure must be a 400, not a 500.
        if (
          name.trim().length === 0 || name.length > limits.maxNameLength ||
          entityType.trim().length === 0 || entityType.length > limits.maxEntityTypeLength ||
          observations.some((o) => o.length === 0) ||
          (projectId !== undefined && projectId.length > limits.maxNameLength)
        ) {
          return { status: 400, body: { error: 'Field length out of range' } };
        }
        if (
          observations.length > limits.maxObservations ||
          observations.some((o) => o.length > limits.maxObservationLength)
        ) {
          return { status: 413, body: { error: 'Too many or too large observations' } };
        }
        const scope = projectScope(req);
        if (scope) {
          // A project-scoped key must name one of its projects.
          if (projectId === undefined || !scope.has(projectId)) {
            return { status: 403, body: { error: 'forbidden' } };
          }
          // Names are unique across projects; report any existing name as a conflict.
          if (await c.entityManager.getEntity(name)) {
            return { status: 409, body: { error: 'Conflict' } };
          }
        }
        let created: Entity[];
        try {
          created = await c.entityManager.createEntities([
            { name, entityType, observations, ...(projectId !== undefined ? { projectId } : {}) },
          ]);
        } catch (err) {
          // Schema details stay server-side; the client gets a fixed message.
          if (err instanceof ValidationError) return { status: 400, body: { error: 'Invalid entity' } };
          throw err;
        }
        // A concurrent create of the same name makes createEntities skip it.
        if (scope && created.length === 0) return { status: 409, body: { error: 'Conflict' } };
        return { status: 201, body: { created } };
      })
      .delete('/entities/:name', async (req, c) => {
        if (req.params.name!.length > limits.maxNameLength) {
          return { status: 400, body: { error: 'Field length out of range' } };
        }
        if (projectScope(req)) {
          const name = req.params.name!;
          const entity = await c.entityManager.getEntity(name);
          if (!entity || !canAccess(req, entity)) return notFound();
          // Deleting an entity also deletes its relations. Refuse when one
          // of them reaches an existing entity the key cannot see. Uses the
          // relation index, not a full graph load.
          for (const r of await c.relationManager.getRelations(name)) {
            const other = await c.entityManager.getEntity(r.from === name ? r.to : r.from);
            if (other && !canAccess(req, other)) return { status: 409, body: { error: 'Conflict' } };
          }
        }
        await c.entityManager.deleteEntities([req.params.name!]);
        return { status: 204, body: null };
      })
      .get('/search', async (req, c) => {
        const q = req.query.q ?? '';
        if (q.length > limits.maxQueryLength) {
          return { status: 400, body: { error: 'Query too long' } };
        }
        // For a few projects, push each one down to the search layer, so the
        // search result cap is not consumed by other tenants' matches. Above
        // MAX_PUSHDOWN_PROJECTS, run one search to bound the cost per request.
        // Filter again before pagination. Relations are not returned.
        const scope = projectScope(req);
        let found: Entity[];
        if (!scope || scope.size > MAX_PUSHDOWN_PROJECTS) {
          found = (await c.searchManager.searchNodes(q)).entities;
        } else {
          const seen = new Set<string>();
          found = [];
          for (const projectId of scope) {
            for (const e of (await c.searchManager.searchNodes(q, { projectId })).entities) {
              if (seen.has(e.name)) continue;
              seen.add(e.name);
              found.push(e);
            }
          }
        }
        const params = parsePaginationParams(req.query);
        const paginated = paginate(visibleEntities(req, found), params);
        return {
          status: 200,
          body: {
            entities: paginated.page,
            total: paginated.total,
            nextCursor: paginated.nextCursor,
          },
        };
      });
    return router;
  }

  /**
   * Minimal Node `http` adapter. Converts an `IncomingMessage` /
   * `ServerResponse` pair into a `RestRequest`, runs `dispatch`, and
   * writes the response. Authenticates before reading a JSON body, limits it
   * to `maxBodyBytes` (default 1 MiB) and `bodyTimeoutMs` (default 10 s), and
   * returns 400 for malformed JSON, 408 for a slow body or 413 for an
   * oversized body. Header-phase timeouts belong to the Node `http.Server`
   * (`headersTimeout`, `requestTimeout`). Non-JSON content leaves `body` as `null`.
   *
   * @example
   * ```typescript
   * import { createServer } from 'http';
   * const router = RestRouter.withDefaults(ctx);
   * createServer((req, res) => router.serve(req, res)).listen(3000);
   * ```
   */
  async serve(req: IncomingMessage, res: ServerResponse): Promise<void> {
    try {
      const method = (req.method ?? 'GET').toUpperCase() as RestMethod;
      const target = splitTarget(req.url ?? '/');
      const query: Record<string, string> = Object.create(null);
      // A repeated key is comma-joined, as the RestRequest.query contract says.
      for (const [k, v] of new URLSearchParams(target.query)) query[k] = k in query ? `${query[k]},${v}` : v;
      const restReq: RestRequest = {
        method,
        path: target.path,
        params: {},
        query,
        body: null,
        // The authorization step checks and lowercases the headers, as for dispatch.
        headers: distinctHeaders(req) as Record<string, string>,
        clientAddress: req.socket?.remoteAddress,
      };
      // Reject unauthorized requests before buffering or parsing their body.
      let restRes: RestResponse;
      const authorized = this.authorize(restReq);
      if (!authorized.ok) {
        restRes = authorized.response;
        res.setHeader('connection', 'close');
      } else {
        const body = await readJsonBody(req, authorized.req.headers, this.maxBodyBytes, this.bodyTimeoutMs);
        restRes = await this.dispatchRoutes({ ...authorized.req, body });
      }

      res.statusCode = restRes.status;
      if (restRes.headers) {
        for (const [k, v] of Object.entries(restRes.headers)) res.setHeader(k, v);
      }
      if (restRes.body === null || restRes.body === undefined) {
        res.end();
        return;
      }
      if (!res.getHeader('content-type')) {
        res.setHeader('content-type', 'application/json');
      }
      res.end(JSON.stringify(restRes.body));
    } catch (err) {
      const response = errorResponse(err);
      logFailure(response, '[RestRouter.serve] request failed:', err);
      if (!res.headersSent) {
        res.statusCode = response.status;
        // A rejected body may be unread. Close after sending the response.
        res.setHeader('connection', 'close');
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify(response.body));
      }
    }
  }
}

/**
 * Read the request body and parse as JSON when the content-type
 * suggests JSON. Returns `null` for empty bodies or non-JSON
 * content-types so handlers can branch on shape.
 */
async function readJsonBody(
  req: IncomingMessage,
  headers: Record<string, string>,
  maxBodyBytes: number,
  timeoutMs: number,
): Promise<unknown> {
  const declaredLength = Number(headers['content-length']);
  if (Number.isFinite(declaredLength) && declaredLength > maxBodyBytes) {
    throw new HttpInputError(413, 'Request body too large');
  }
  if (!isJsonMediaType(headers['content-type'] ?? '')) return null;
  let timedOut = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      timedOut = true;
      reject(new HttpInputError(408, 'Request body timeout'));
    }, timeoutMs);
  });
  const collect = (async (): Promise<string | null> => {
    const chunks: Buffer[] = [];
    let bytes = 0;
    // Keep the socket alive long enough to send 408/413 when stopping early.
    const input = req.iterator({ destroyOnReturn: false });
    for await (const chunk of input) {
      // After the deadline, drop data until the connection closes.
      if (timedOut) return null;
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk as string);
      bytes += buffer.length;
      if (bytes > maxBodyBytes) throw new HttpInputError(413, 'Request body too large');
      chunks.push(buffer);
    }
    return Buffer.concat(chunks, bytes).toString('utf-8');
  })();
  // The losing promise must not surface as an unhandled rejection.
  collect.catch(() => undefined);
  let text: string | null;
  try {
    text = await Promise.race([collect, deadline]);
  } finally {
    clearTimeout(timer);
  }
  if (text === null || text.trim().length === 0) return null;
  try {
    return JSON.parse(text);
  } catch {
    throw new HttpInputError(400, 'Invalid JSON request body');
  }
}

/**
 * Whether a `Content-Type` value names JSON: the media type `application/json` or any
 * `type/subtype+json`, compared without letter case, with parameters ignored.
 *
 * @param value - Header value.
 * @returns `true` for a JSON media type.
 */
function isJsonMediaType(value: string): boolean {
  const media = value.split(';', 1)[0]!.trim().toLowerCase();
  const match = /^([a-z0-9!#$&^_.+-]+)\/([a-z0-9!#$&^_.+-]+)$/.exec(media);
  if (!match) return false;
  return media === 'application/json' || match[2]!.endsWith('+json');
}

/**
 * Match a request path against a pattern. Returns the extracted
 * params on success, `null` on miss. Patterns use `:name` segments.
 */
function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = pattern.split('/').filter((s) => s.length > 0);
  const pathParts = path.split('/').filter((s) => s.length > 0);
  if (patternParts.length !== pathParts.length) return null;

  const params: Record<string, string> = Object.create(null);
  for (let i = 0; i < patternParts.length; i++) {
    const pat = patternParts[i]!;
    const seg = pathParts[i]!;
    // The path is canonical (see canonicalPath), so each segment decodes without error.
    const value = decodeURIComponent(seg);
    if (pat.startsWith(':')) {
      params[pat.slice(1)] = value;
    } else if (pat !== value) {
      return null;
    }
  }
  return params;
}

/** Deepest nesting of objects and arrays that a request body may have. A deeper body gets 400. */
const MAX_BODY_DEPTH = 64;

/**
 * Build the request that a handler receives. This is the only place where the three input sources
 * meet, and they stay apart: `params`, `query` and `body` are separate fields and never merge.
 *
 * - `params` holds exactly the parameters of the matched route, in an object without a prototype.
 *   A value that the caller put in `params` for the same name must equal the path value, else 400;
 *   any other caller key is dropped.
 * - `query` is a copy without a prototype that holds own string values. A string array is joined
 *   with `,`, as `serve` joins a repeated key; `undefined` counts as absent; any other value gets 400.
 * - A reserved key (`__proto__`, `constructor`, `prototype`) in `query`, or at any depth in `body`,
 *   gets 400, and so does a body nested deeper than {@link MAX_BODY_DEPTH}.
 *
 * @param req - Request after authorization.
 * @param matched - Parameters that the route pattern extracted from the path.
 * @returns The request for the handler, or the 400 error to answer.
 */
function bindInput(req: RestRequest, matched: Record<string, string>): RestRequest | HttpInputError {
  try {
    const caller: unknown = req.params ?? {};
    if (typeof caller !== 'object' || caller === null || Array.isArray(caller)) {
      return new HttpInputError(400, 'Invalid request params');
    }
    const params: Record<string, string> = Object.create(null);
    for (const [name, value] of Object.entries(matched)) {
      if (Object.hasOwn(caller, name) && (caller as Record<string, unknown>)[name] !== value) {
        return new HttpInputError(400, `Request params differ from the route parameter "${name}"`);
      }
      params[name] = value;
    }

    const source: unknown = req.query ?? {};
    if (typeof source !== 'object' || source === null || Array.isArray(source)) return new HttpInputError(400, 'Invalid query');
    const query: Record<string, string> = Object.create(null);
    for (const key of Object.keys(source)) {
      if (UNSAFE_RECORD_KEYS.has(key)) return new HttpInputError(400, 'Reserved key in the query');
      const value = (source as Record<string, unknown>)[key];
      if (value === undefined) continue;
      if (typeof value === 'string') query[key] = value;
      else if (Array.isArray(value) && value.every((v) => typeof v === 'string')) query[key] = value.join(',');
      else return new HttpInputError(400, 'Invalid query value');
    }

    const found = scanUnsafeKeys(req.body, '', 0, MAX_BODY_DEPTH);
    if (found) {
      return new HttpInputError(400, found.kind === 'reserved' ? 'Reserved key in the body' : 'Request body nested too deeply');
    }
    return { ...req, params, query };
  } catch {
    // A getter or proxy of the caller threw while the router read the input.
    return new HttpInputError(400, 'Invalid request');
  }
}

/** Headers that carry a credential: a repeated value is refused, never merged or picked. */
const CREDENTIAL_HEADERS: ReadonlySet<string> = new Set(['authorization', 'x-api-key']);

/**
 * Lowercase the header names and check the values. Missing headers count as none.
 *
 * @param raw - Headers as received.
 * @returns Headers with lowercase keys, or the 400 error to answer.
 */
function normalizeHeaders(raw: unknown): Record<string, string> | HttpInputError {
  const out: Record<string, string> = Object.create(null);
  if (raw === undefined || raw === null) return out;
  const invalid = new HttpInputError(400, 'Invalid request header');
  if (typeof raw !== 'object' || Array.isArray(raw)) return invalid;
  for (const [key, value] of Object.entries(raw)) {
    if (value === undefined) continue;
    const name = key.toLowerCase();
    const credential = CREDENTIAL_HEADERS.has(name);
    let text: string;
    if (typeof value === 'string') text = value;
    else if (!credential && Array.isArray(value) && value.every((v) => typeof v === 'string')) text = value.join(', ');
    else return invalid;
    if (name in out) {
      if (credential) return invalid;
      out[name] = `${out[name]}, ${text}`;
    } else {
      out[name] = text;
    }
  }
  return out;
}

/**
 * Headers of an incoming message with each copy of a repeated header kept. Node keeps only the
 * first `Authorization` and joins a repeated `X-Api-Key` into one value, so the router reads the raw
 * header list. A message without a raw list gives its `headers` object.
 *
 * @param req - Incoming message.
 * @returns Header values: a string, or an array for a repeated header.
 */
function distinctHeaders(req: IncomingMessage): Record<string, string | string[]> {
  const raw = req.rawHeaders;
  if (!Array.isArray(raw) || raw.length === 0) return req.headers as Record<string, string | string[]>;
  const out: Record<string, string | string[]> = Object.create(null);
  for (let i = 0; i + 1 < raw.length; i += 2) {
    const name = raw[i]!.toLowerCase();
    const value = raw[i + 1]!;
    const prev = out[name];
    out[name] = prev === undefined ? value : Array.isArray(prev) ? [...prev, value] : [prev, value];
  }
  return out;
}

/** Fields of a request that the router reads; each is read once, also from a prototype. */
const REQUEST_FIELDS = ['method', 'path', 'params', 'query', 'body', 'headers', 'clientAddress'] as const;

/**
 * Copy a request to a plain object, reading each field once, so that a getter cannot give the
 * checks one value and the handler another. Other own fields are kept.
 *
 * @param req - Request as received.
 * @returns The copy, or `undefined` when reading the request throws.
 */
function snapshot(req: RestRequest): RestRequest | undefined {
  try {
    const copy: Record<string, unknown> = { ...req };
    for (const field of REQUEST_FIELDS) copy[field] = Object.prototype.hasOwnProperty.call(copy, field) ? copy[field] : req[field];
    return copy as unknown as RestRequest;
  } catch {
    return undefined;
  }
}

/** Outcome of the router's authorization step. */
type Authorization = { ok: true; req: RestRequest } | { ok: false; response: RestResponse };

function reject(response: RestResponse): Authorization {
  return { ok: false, response };
}

/** Characters that `encodeURIComponent` escapes but a path segment may hold literally (RFC 3986 pchar). */
const SEGMENT_LITERALS = /%(24|26|2B|2C|3B|3D|3A|40)/g;

/**
 * Canonical form of a request path. The router computes it once, before authentication, and gives
 * the same value to the scope mapping, `onReject`, the route matcher and the handler, so the
 * three can never disagree about which route a request reaches.
 *
 * Rule: the path starts with `/` and holds no `?` or `#`. Empty segments are dropped (repeated
 * and trailing slashes collapse). Each segment is percent-decoded and encoded again in one
 * spelling, so `%61` becomes `a` and an encoded slash stays `%2F` inside its segment. A segment
 * that decodes to `.` or `..` is refused, because the router does not resolve dot segments.
 * Letter case is kept: route matching is case-sensitive, so a scope mapping must compare
 * case-sensitively as well.
 *
 * @param raw - Path as received.
 * @returns The canonical path, or the 400 error to answer.
 */
function canonicalPath(raw: unknown): string | HttpInputError {
  if (typeof raw !== 'string' || !raw.startsWith('/') || /[?#]/.test(raw)) {
    return new HttpInputError(400, 'Invalid request path');
  }
  const segments: string[] = [];
  for (const segment of raw.split('/')) {
    if (segment === '') continue;
    let decoded: string;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      return new HttpInputError(400, 'Invalid URL encoding');
    }
    if (decoded === '.' || decoded === '..') return new HttpInputError(400, 'Invalid request path');
    segments.push(encodeURIComponent(decoded).replace(SEGMENT_LITERALS, (m) => decodeURIComponent(m)));
  }
  return `/${segments.join('/')}`;
}

/**
 * Split an HTTP request target into its path and query string without resolving it. An
 * absolute-form target (`http://host/path`) keeps only its path and query. A target that is
 * neither gives a path that {@link canonicalPath} refuses.
 *
 * @param target - `IncomingMessage.url`.
 * @returns The raw path and the query string (without `?`).
 */
function splitTarget(target: string): { path: string; query: string } {
  let rest = target;
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(rest)) {
    // The authority ends at the first `/`, `?` or `#` (RFC 3986); what follows is the path.
    const after = rest.indexOf('//') + 2;
    const end = rest.slice(after).search(/[/?#]/);
    rest = end < 0 ? '/' : rest.slice(after + end);
    if (!rest.startsWith('/')) rest = `/${rest}`;
  }
  const hash = rest.indexOf('#');
  if (hash >= 0) rest = rest.slice(0, hash);
  const q = rest.indexOf('?');
  return q < 0 ? { path: rest, query: '' } : { path: rest.slice(0, q), query: rest.slice(q + 1) };
}

class HttpInputError extends Error {
  constructor(readonly status: number, message: string) {
    super(message);
  }
}

/** Fixed client-facing messages for 4xx statuses. */
const CLIENT_ERROR_MESSAGES: Readonly<Record<number, string>> = {
  400: 'Bad Request', 401: 'Unauthorized', 403: 'Forbidden', 404: 'Not Found',
  405: 'Method Not Allowed', 408: 'Request Timeout', 409: 'Conflict',
  413: 'Payload Too Large', 415: 'Unsupported Media Type',
  422: 'Unprocessable Entity', 429: 'Too Many Requests',
};

/**
 * Map a thrown error to a response. Messages of router-raised input errors
 * are fixed strings and are kept. Any other error gets a fixed message for
 * its status, so internal text never reaches clients.
 */
function errorResponse(error: unknown): RestResponse {
  const status = (error as { status?: unknown } | null)?.status;
  const validStatus = typeof status === 'number' && Number.isInteger(status) &&
    status >= 400 && status <= 599 ? status : 500;
  if (validStatus >= 500) return { status: validStatus, body: { error: 'Internal Server Error' } };
  const message = error instanceof HttpInputError
    ? error.message
    : CLIENT_ERROR_MESSAGES[validStatus] ?? 'Client Error';
  return { status: validStatus, body: { error: message } };
}

/** Above this many allowed projects, a scoped search runs once and filters. */
const MAX_PUSHDOWN_PROJECTS = 8;

let unscopedKeyWarningLogged = false;

/** Log the default-open key count once per process. Logs no key material. */
function warnUnscopedKeysOnce(count: number): void {
  if (unscopedKeyWarningLogged || count === 0) return;
  unscopedKeyWarningLogged = true;
  logger.warn(
    `[RestRouter] ${count} API ${count === 1 ? 'key has' : 'keys have'} no projectIds and can access all projects`,
  );
}

/**
 * Rate-limit bucket for a client address. IPv6 addresses group by /64,
 * because one host usually controls a whole /64.
 */
function clientBucket(address: string): string {
  const host = address.split('%')[0]!.toLowerCase();
  const version = isIP(host);
  if (version === 4) return host;
  if (version !== 6) return 'invalid';
  const [head = '', tail = ''] = host.split('::');
  const expand = (part: string): string[] => {
    if (!part) return [];
    const groups = part.split(':');
    const last = groups[groups.length - 1]!;
    if (isIP(last) === 4) {
      // Embedded IPv4 (for example ::ffff:1.2.3.4): two 16-bit groups.
      const [a, b, c, d] = last.split('.').map(Number) as [number, number, number, number];
      groups.splice(-1, 1, ((a << 8) | b).toString(16), ((c << 8) | d).toString(16));
    }
    return groups;
  };
  const headParts = expand(head);
  const tailParts = expand(tail);
  const fill = host.includes('::') ? 8 - headParts.length - tailParts.length : 0;
  const groups = [...headParts, ...Array<string>(fill).fill('0'), ...tailParts].map((g) => parseInt(g, 16));
  // IPv4-mapped (::ffff:a.b.c.d in any spelling) buckets as the IPv4 address.
  if (groups.slice(0, 5).every((g) => g === 0) && groups[5] === 0xffff) {
    return [groups[6]! >> 8, groups[6]! & 255, groups[7]! >> 8, groups[7]! & 255].join('.');
  }
  return `${groups.slice(0, 4).map((g) => g.toString(16)).join(':')}::/64`;
}

/** Log a failed request: error level for a 5xx, warn level for an expected 4xx. */
function logFailure(response: RestResponse, message: string, err: unknown): void {
  if (response.status >= 500) logger.error(message, err);
  else logger.warn(message, err);
}

function notFound(): RestResponse {
  return { status: 404, body: { error: 'Not Found' } };
}

function tooManyRequests(resetAt: string | undefined): RestResponse {
  const seconds = resetAt ? Math.max(1, Math.ceil((Date.parse(resetAt) - Date.now()) / 1000)) : 1;
  return { status: 429, body: { error: 'Too Many Requests' }, headers: { 'retry-after': String(seconds) } };
}

/** Allowed projects of the caller, or `null` for full access. */
function projectScope(req: RestRequest): ReadonlySet<string> | null {
  const ids = req.auth?.projectIds;
  return ids ? new Set(ids) : null;
}

function inScope(scope: ReadonlySet<string>, entity: Entity): boolean {
  return entity.projectId !== undefined && scope.has(entity.projectId);
}

function canAccess(req: RestRequest, entity: Entity): boolean {
  const scope = projectScope(req);
  return !scope || inScope(scope, entity);
}

function visibleEntities(req: RestRequest, entities: readonly Entity[]): Entity[] {
  const scope = projectScope(req);
  if (!scope) return [...entities];
  return entities.filter((e) => inScope(scope, e));
}
