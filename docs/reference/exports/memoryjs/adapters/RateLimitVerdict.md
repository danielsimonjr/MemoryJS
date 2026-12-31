[MemoryJS Reference](../../index.md) / [adapters](index.md) / RateLimitVerdict

# RateLimitVerdict

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/RateLimiter.ts:41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RateLimiter.ts#L41)

**Usage**

```ts
interface RateLimitVerdict
```

Outcome of RateLimiter.check or RateLimiter.peek.

## Import

```ts
import type { RateLimitVerdict } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface RateLimitVerdict
```

## Public Members

<a id="member-allowed"></a>
- `allowed: boolean` — Whether the request is allowed (a token was consumed).
<a id="member-remaining"></a>
- `remaining: number` — Tokens remaining in the bucket after this check.
<a id="member-resetat"></a>
- `resetAt?: string` — ISO timestamp when the next token becomes available. Only set when the bucket is empty (i.e. `allowed === false` or `remaining === 0`).

## See Also

[`RateLimiter`](RateLimiter.md) · [`RateLimiterConfig`](RateLimiterConfig.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RateLimiter.ts#L41`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RateLimiter.ts#L41)

<!-- END GENERATED -->
