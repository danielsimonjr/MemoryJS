[MemoryJS Reference](../../index.md) / [adapters](index.md) / RateLimiterConfig

# RateLimiterConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/adapters/RateLimiter.ts:26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RateLimiter.ts#L26)

**Usage**

```ts
interface RateLimiterConfig
```

RateLimiter — in-memory token-bucket rate limiter for REST handlers.

## Import

```ts
import type { RateLimiterConfig } from '@danielsimonjr/memoryjs';
```

## Details

- Classic token bucket: each `key` (client id / IP / API key) gets a bucket holding up to `capacity` tokens; tokens refill at `refillPerSecond`. Each `check(key)` consumes one token if available, otherwise denies and reports when the next token will be available.
- Memory is bounded: a bucket idle for `bucketTtlMs` expires, and at most `maxBuckets` buckets exist. When the cap is reached, the least recently used bucket is evicted. An evicted bucket restarts full, so a very large key population weakens the limit for the least active keys only.
- **Single-process scope.** State lives in this process. Each process (and each host) keeps its own buckets, so N processes allow N times the rate. Multi-process deployments need a shared backend (Redis, etc.).
- **Clock steps.** Time comes from `Date.now`. When the clock steps back, the elapsed time counts as zero and the bucket refills from the new time on, so a client is not locked out. A step back and then forward can add at most `capacity` tokens.

### TypeScript signatures

```ts
interface RateLimiterConfig
```

## Public Members

<a id="member-capacity"></a>
- `capacity: number` — Maximum tokens a bucket can hold.
<a id="member-refillpersecond"></a>
- `refillPerSecond: number` — Token refill rate.
<a id="member-maxbuckets"></a>
- `maxBuckets?: number` — Maximum number of buckets kept. Default 10 000.
<a id="member-bucketttlms"></a>
- `bucketTtlMs?: number` — Idle time after which a bucket expires. Default: the time a bucket needs to refill completely, and at least 60 seconds.

## See Also

[`RateLimiter`](RateLimiter.md) · [`RateLimitVerdict`](RateLimitVerdict.md) · [`AmrToolDeps`](AmrToolDeps.md) · [`AmrToolDescriptor`](AmrToolDescriptor.md) · [`AmrToolResult`](AmrToolResult.md) · [`AmrToolSet`](AmrToolSet.md)

## Reference

- [Public API index](../../../API.md)
- [adapters category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/adapters/RateLimiter.ts#L26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/adapters/RateLimiter.ts#L26)

<!-- END GENERATED -->
