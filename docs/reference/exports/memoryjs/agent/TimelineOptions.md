[MemoryJS Reference](../../index.md) / [agent](index.md) / TimelineOptions

# TimelineOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/EpisodicMemoryManager.ts:68`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EpisodicMemoryManager.ts#L68)

**Usage**

```ts
interface TimelineOptions
```

Options for timeline queries.

## Import

```ts
import type { TimelineOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface TimelineOptions
```

## Public Members

<a id="member-order"></a>
- `order?: "asc" | "desc"` — Order: ascending (oldest first) or descending (newest first)
<a id="member-starttime"></a>
- `startTime?: string` — Start time filter (ISO 8601)
<a id="member-endtime"></a>
- `endTime?: string` — End time filter (ISO 8601)
<a id="member-limit"></a>
- `limit?: number` — Maximum results
<a id="member-offset"></a>
- `offset?: number` — Offset for pagination

## See Also

[`CreateEpisodeOptions`](CreateEpisodeOptions.md) · [`EpisodicMemoryConfig`](EpisodicMemoryConfig.md) · [`EpisodicMemoryManager`](EpisodicMemoryManager.md) · [`EpisodicRelations`](EpisodicRelations.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/EpisodicMemoryManager.ts#L68`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/EpisodicMemoryManager.ts#L68)

<!-- END GENERATED -->
