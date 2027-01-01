[MemoryJS Reference](../../index.md) / [features](index.md) / FreshnessManagerConfig

# FreshnessManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/FreshnessManager.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FreshnessManager.ts#L36)

**Usage**

```ts
interface FreshnessManagerConfig
```

Configuration for FreshnessManager.

## Import

```ts
import type { FreshnessManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FreshnessManagerConfig
```

## Public Members

<a id="member-defaulthalflifehours"></a>
- `defaultHalfLifeHours?: number` — Default half-life in hours used when no TTL is set (default: 168 = 1 week). After this many hours an entity's freshness score falls to ~0.5.
<a id="member-defaultstalethreshold"></a>
- `defaultStaleThreshold?: number` — Freshness threshold below which an entity is considered stale (default: 0.3).
<a id="member-ttlweight"></a>
- `ttlWeight?: number` — Weight given to the TTL component of the freshness formula (default: 0.6). The remaining weight is given to the confidence component.

## See Also

[`FreshnessManager`](FreshnessManager.md) · [`FreshnessReport`](FreshnessReport.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FreshnessManager.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FreshnessManager.ts#L36)

<!-- END GENERATED -->
