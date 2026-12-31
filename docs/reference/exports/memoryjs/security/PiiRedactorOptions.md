[MemoryJS Reference](../../index.md) / [security](index.md) / PiiRedactorOptions

# PiiRedactorOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/PiiRedactor.ts:77`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/PiiRedactor.ts#L77)

**Usage**

```ts
interface PiiRedactorOptions
```

Options that select the pattern bank for a `PiiRedactor`.

## Import

```ts
import type { PiiRedactorOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface PiiRedactorOptions
```

## Public Members

<a id="member-patterns"></a>
- `patterns?: readonly PiiPattern[]` — Replace the default pattern bank entirely.
<a id="member-additionalpatterns"></a>
- `additionalPatterns?: readonly PiiPattern[]` — Append additional patterns to the default (or to `patterns` when set).

## See Also

[`DEFAULT_PII_PATTERNS`](DEFAULT_PII_PATTERNS.md) · [`PiiPattern`](PiiPattern.md) · [`PiiRedactor`](PiiRedactor.md) · [`RedactionResult`](RedactionResult.md) · [`RedactionStats`](RedactionStats.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/PiiRedactor.ts#L77`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/PiiRedactor.ts#L77)

<!-- END GENERATED -->
