[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureInput

# FailureInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/agent/FailureManager.ts:66`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/FailureManager.ts#L66)

**Usage**

```ts
type FailureInput
```

Input shape for `record()` — id / timestamp / lifecycle are manager-managed.

## Import

```ts
import type { FailureInput } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
type FailureInput = Omit<FailureRecord, 'id' | 'timestamp' | 'lifecycle'>;
```

## See Also

[`FailureEntityOptions`](FailureEntityOptions.md) · [`FailureGetAllOptions`](FailureGetAllOptions.md) · [`FailureLookupOptions`](FailureLookupOptions.md) · [`FailureManager`](FailureManager.md) · [`FailureManagerConfig`](FailureManagerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/FailureManager.ts#L66`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/FailureManager.ts#L66)

<!-- END GENERATED -->
