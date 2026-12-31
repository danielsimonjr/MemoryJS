[MemoryJS Reference](../../index.md) / [agent](index.md) / DuplicateObservationGroup

# DuplicateObservationGroup

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObservationDedupManager.ts:44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObservationDedupManager.ts#L44)

**Usage**

```ts
interface DuplicateObservationGroup
```

A group of duplicate occurrences for one observation.

## Import

```ts
import type { DuplicateObservationGroup } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface DuplicateObservationGroup
```

## Public Members

<a id="member-observation"></a>
- `observation: string` — Canonical (normalized) observation text — lowercased, whitespace collapsed. The original casing/whitespace lives on each occurrence's source entity.
<a id="member-occurrences"></a>
- `occurrences: DuplicateObservationOccurrence[]` — *Unverified: no doc comment*
<a id="member-tier"></a>
- `tier: "exact" | "jaccard"` — Detection tier: `'exact'` or `'jaccard'`.

## See Also

[`DuplicateObservationOccurrence`](DuplicateObservationOccurrence.md) · [`ObservationDedupFilter`](ObservationDedupFilter.md) · [`ObservationDedupManager`](ObservationDedupManager.md) · [`ObservationDedupManagerConfig`](ObservationDedupManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObservationDedupManager.ts#L44`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ObservationDedupManager.ts#L44)

<!-- END GENERATED -->
