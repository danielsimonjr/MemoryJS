[MemoryJS Reference](../../index.md) / [utils](index.md) / generateSuggestions

# generateSuggestions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/errorSuggestions.ts:29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errorSuggestions.ts#L29)

**Usage**

```ts
generateSuggestions(code, context?)
```

Generate context-specific suggestions based on error code and context.

## Import

```ts
import { generateSuggestions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function generateSuggestions(code: ErrorCode | string, context?: Record<string, unknown>): string[]
```

## See Also

[`getQuickHint`](getQuickHint.md) · [`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/errorSuggestions.ts#L29`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/errorSuggestions.ts#L29)

<!-- END GENERATED -->
