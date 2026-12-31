[MemoryJS Reference](../../index.md) / [utils](index.md) / generateSuggestions

# generateSuggestions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/errorSuggestions.ts:29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/errorSuggestions.ts#L29)

**Usage**

```ts
generateSuggestions(code, context)
```

Generate context-specific suggestions based on error code and context.

## Import

```ts
import { generateSuggestions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
function generateSuggestions(code: ErrorCode | string, context?: Record<string, unknown>): string[]
```

## See Also

[`getQuickHint`](getQuickHint.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errorSuggestions.ts#L29`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/utils/errorSuggestions.ts#L29)

<!-- END GENERATED -->
