[MemoryJS Reference](../../index.md) / [adapters](index.md) / RateLimiter

# RateLimiter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/adapters/RateLimiter.ts:65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RateLimiter.ts#L65)

**Usage**

```ts
new RateLimiter(config)
```

Token-bucket limiter with idle expiry and a hard bucket cap (LRU eviction). State is per process.

## Import

```ts
import { RateLimiter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RateLimiter
new RateLimiter(config: RateLimiterConfig): RateLimiter
```

## Public Members

<a id="member-check"></a>
- `check(key: string): RateLimitVerdict` — Consume one token for `key`. Allowed when the (refilled) bucket has at least one token; otherwise denied. Bucket creation is lazy on first `check(key)`.
<a id="member-peek"></a>
- `peek(key: string): RateLimitVerdict` — Report whether `check(key)` would be allowed, without consuming a token and without creating a bucket.
<a id="member-prune"></a>
- `prune(maxAgeMs: number): number` — Drop buckets that haven't been touched in the last `maxAgeMs`. Expiry and the bucket cap already bound memory; this method stays for callers that want a tighter age.
<a id="member-size"></a>
- `size(): number` — Current bucket count — mostly for diagnostics / tests.

## See Also

[`RateLimiterConfig`](RateLimiterConfig.md) · [`RateLimitVerdict`](RateLimitVerdict.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RateLimiter.ts#L65`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RateLimiter.ts#L65)

<!-- END GENERATED -->
