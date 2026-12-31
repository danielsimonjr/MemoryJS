[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureManagerConfig

# FailureManagerConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/FailureManager.ts:55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureManager.ts#L55)

**Usage**

```ts
interface FailureManagerConfig
```

Configuration for `FailureManager`.

## Import

```ts
import type { FailureManagerConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FailureManagerConfig
```

## Public Members

<a id="member-defaultlookuplimit"></a>
- `defaultLookupLimit?: number` — Default limit for `lookupForTask` results. Default: 5.
<a id="member-findplannodeowners"></a>
- `findPlanNodeOwners?: ((nodeId: string) => Promise<readonly string[]>)` — Required only when a record blames a `plan-node`. Return every plan id whose tree contains the node id.

## See Also

[`FailureEntityOptions`](FailureEntityOptions.md) · [`FailureGetAllOptions`](FailureGetAllOptions.md) · [`FailureInput`](FailureInput.md) · [`FailureLookupOptions`](FailureLookupOptions.md) · [`FailureManager`](FailureManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureManager.ts#L55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/FailureManager.ts#L55)

<!-- END GENERATED -->
