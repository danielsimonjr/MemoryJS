[MemoryJS Reference](../../index.md) / [utils](index.md) / assertNonEmptyString

# assertNonEmptyString

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/utils/validation.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/validation.ts#L20)

**Usage**

```ts
assertNonEmptyString(value, label, context)
```

Assert that a value is a string with at least one non-whitespace character.

## Import

```ts
import { assertNonEmptyString } from '@danielsimonjr/memoryjs';
```

## Details

- Throws a plain `Error` with the message `<context>: <label> must be a non-empty string; received <received>`, where `<received>` is the quoted string value (`'value'`) for strings and the `typeof` result otherwise.
- **Param:** value - Value to check
- **Param:** label - Argument name shown in the message (e.g. `sessionId`)
- **Param:** context - Qualified caller name shown as the message prefix (e.g. `ReflectionStage.runOnSessionEnd`)
- **Throws:** Error when `value` is not a string or is blank after trimming

### TypeScript signatures

```ts
function assertNonEmptyString(value: unknown, label: string, context: string): asserts value is string
```

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md) · [`addUniqueTags`](addUniqueTags.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/validation.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/validation.ts#L20)

<!-- END GENERATED -->
