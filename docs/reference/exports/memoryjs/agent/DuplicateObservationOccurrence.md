[MemoryJS Reference](../../index.md) / [agent](index.md) / DuplicateObservationOccurrence

# DuplicateObservationOccurrence

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ObservationDedupManager.ts:37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L37)

**Usage**

```ts
interface DuplicateObservationOccurrence
```

A single occurrence of a duplicated observation.

## Import

```ts
import type { DuplicateObservationOccurrence } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DuplicateObservationOccurrence
```

## Public Members

<a id="member-entityname"></a>
- `entityName: string` — *Unverified: no doc comment*
<a id="member-observationindex"></a>
- `observationIndex: number` — Index into the entity's `observations` array.

## See Also

[`DuplicateObservationGroup`](DuplicateObservationGroup.md) · [`ObservationDedupFilter`](ObservationDedupFilter.md) · [`ObservationDedupManager`](ObservationDedupManager.md) · [`ObservationDedupManagerConfig`](ObservationDedupManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ObservationDedupManager.ts#L37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ObservationDedupManager.ts#L37)

<!-- END GENERATED -->
