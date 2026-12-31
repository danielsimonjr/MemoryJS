[MemoryJS Reference](../../index.md) / [security](index.md) / RedactionStats

# RedactionStats

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/PiiRedactor.ts:85`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/PiiRedactor.ts#L85)

**Usage**

```ts
interface RedactionStats
```

Per-call redaction stats.

## Import

```ts
import type { RedactionStats } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RedactionStats
```

## Public Members

<a id="member-totalredactedbytes"></a>
- `totalRedactedBytes: number` — Total bytes redacted across all patterns.
<a id="member-countsbypattern"></a>
- `countsByPattern: Map<string, number>` — Per-pattern counts.

## See Also

[`DEFAULT_PII_PATTERNS`](DEFAULT_PII_PATTERNS.md) · [`PiiPattern`](PiiPattern.md) · [`PiiRedactor`](PiiRedactor.md) · [`PiiRedactorOptions`](PiiRedactorOptions.md) · [`RedactionResult`](RedactionResult.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/PiiRedactor.ts#L85`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/security/PiiRedactor.ts#L85)

<!-- END GENERATED -->
