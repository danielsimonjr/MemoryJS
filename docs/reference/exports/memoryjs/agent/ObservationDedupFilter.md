[MemoryJS Reference](../../index.md) / [agent](index.md) / ObservationDedupFilter

# ObservationDedupFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObservationDedupManager.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L57)

**Usage**

```ts
interface ObservationDedupFilter
```

Optional filter for `findDuplicateObservations`.

## Import

```ts
import type { ObservationDedupFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ObservationDedupFilter
```

## Public Members

<a id="member-entitytype"></a>
- `entityType?: string | string[]` — Single type or list of types to include. Default: all.
<a id="member-projectid"></a>
- `projectId?: string` — Restrict to entities with this `projectId`.
<a id="member-sessionid"></a>
- `sessionId?: string` — Restrict to entities with this `sessionId`.
<a id="member-minoccurrences"></a>
- `minOccurrences?: number` — Minimum occurrences to count as a group. Default 2.
<a id="member-maxgroups"></a>
- `maxGroups?: number` — Cap on groups returned (sorted by occurrences desc). Default 100.

## See Also

[`DuplicateObservationGroup`](DuplicateObservationGroup.md) · [`DuplicateObservationOccurrence`](DuplicateObservationOccurrence.md) · [`ObservationDedupManager`](ObservationDedupManager.md) · [`ObservationDedupManagerConfig`](ObservationDedupManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObservationDedupManager.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L57)

<!-- END GENERATED -->
