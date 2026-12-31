[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureLookupOptions

# FailureLookupOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/FailureManager.ts:84`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/FailureManager.ts#L84)

**Usage**

```ts
interface FailureLookupOptions
```

Options for `lookupForTask`.

## Import

```ts
import type { FailureLookupOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface FailureLookupOptions
```

## Public Members

<a id="member-limit"></a>
- `limit?: number` — Maximum records to return. Default: see `defaultLookupLimit` (5).
<a id="member-status"></a>
- `status?: "all" | "resolved" | "open"` — Filter by lifecycle status. Default: `'open'`. `'all'` returns both.

## See Also

[`FailureEntityOptions`](FailureEntityOptions.md) · [`FailureGetAllOptions`](FailureGetAllOptions.md) · [`FailureInput`](FailureInput.md) · [`FailureManager`](FailureManager.md) · [`FailureManagerConfig`](FailureManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureManager.ts#L84`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/FailureManager.ts#L84)

<!-- END GENERATED -->
