[MemoryJS Reference](../../index.md) / [security](index.md) / DEFAULT_PII_PATTERNS

# DEFAULT_PII_PATTERNS

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/security/PiiRedactor.ts:37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/PiiRedactor.ts#L37)

**Usage**

```ts
DEFAULT_PII_PATTERNS
```

Default pattern bank. ASCII-only, conservative — false positives are preferred over false negatives for PII. Callers exporting to a regulated environment should layer additional patterns.

## Import

```ts
import { DEFAULT_PII_PATTERNS } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
const DEFAULT_PII_PATTERNS: readonly PiiPattern[]
```

## See Also

[`PiiPattern`](PiiPattern.md) · [`PiiRedactor`](PiiRedactor.md) · [`PiiRedactorOptions`](PiiRedactorOptions.md) · [`RedactionResult`](RedactionResult.md) · [`RedactionStats`](RedactionStats.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/PiiRedactor.ts#L37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/PiiRedactor.ts#L37)

<!-- END GENERATED -->
