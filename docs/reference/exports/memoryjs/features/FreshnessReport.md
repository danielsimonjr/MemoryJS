[MemoryJS Reference](../../index.md) / [features](index.md) / FreshnessReport

# FreshnessReport

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/features/FreshnessManager.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FreshnessManager.ts#L20)

**Usage**

```ts
interface FreshnessReport
```

A freshness report categorising all entities in storage.

## Import

```ts
import type { FreshnessReport } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FreshnessReport
```

## Public Members

<a id="member-fresh"></a>
- `fresh: Entity[]` — Entities with freshness score >= threshold
<a id="member-stale"></a>
- `stale: Entity[]` — Entities with freshness score < threshold but not expired
<a id="member-expired"></a>
- `expired: Entity[]` — Entities that have passed their TTL expiry
<a id="member-averagefreshness"></a>
- `averageFreshness: number` — Average freshness score across all entities (0-1)

## See Also

[`FreshnessManager`](FreshnessManager.md) · [`FreshnessManagerConfig`](FreshnessManagerConfig.md) · [`AMR_COMMIT_MESSAGE_MAX_CHARS`](AMR_COMMIT_MESSAGE_MAX_CHARS.md) · [`AMR_GIT_DEFAULTS`](AMR_GIT_DEFAULTS.md) · [`AMR_READER_DEFAULTS`](AMR_READER_DEFAULTS.md) · [`AMR_SYNC_DEFAULTS`](AMR_SYNC_DEFAULTS.md)

## Reference

- [Public API index](../../../API.md)
- [features category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/features/FreshnessManager.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/features/FreshnessManager.ts#L20)

<!-- END GENERATED -->
