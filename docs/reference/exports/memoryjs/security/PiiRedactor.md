[MemoryJS Reference](../../index.md) / [security](index.md) / PiiRedactor

# PiiRedactor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/security/PiiRedactor.ts:103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/PiiRedactor.ts#L103)

**Usage**

```ts
new PiiRedactor(options?)
```

Replaces personally identifiable information in text with placeholder tokens.

## Import

```ts
import { PiiRedactor } from '@danielsimonjr/memoryjs';
```

## Details

- The redactor applies each regex pattern in order. It uses the default pattern bank unless the options replace it.

### TypeScript signatures

```ts
class PiiRedactor
new PiiRedactor(options?: PiiRedactorOptions): PiiRedactor
```

## Public Members

<a id="member-redact"></a>
- `redact(text: string): string` — Redact PII in `text`. Returns the cleaned string. Patterns are applied in declaration order.
<a id="member-redactwithstats"></a>
- `redactWithStats(text: string): RedactionResult` — Redact PII and return per-pattern statistics. Useful for compliance audit trails — proves how many SSNs / emails / etc. were stripped from an export without surfacing the actual values.
<a id="member-redactgraph"></a>
- `redactGraph<T extends { entities: ReadonlyArray<{ observations: ReadonlyArray<string>; }>; }>(graph: T): T` — Redact every observation on every entity in a graph-shaped object. Returns a shallow clone with redacted observations — does NOT touch the input. Accepts both mutable `Entity[]` and `ReadonlyArray<Entity>` shapes (e.g. `ReadonlyKnowledgeGraph` from `storage.loadGraph()`).

## See Also

[`DEFAULT_PII_PATTERNS`](DEFAULT_PII_PATTERNS.md) · [`PiiPattern`](PiiPattern.md) · [`PiiRedactorOptions`](PiiRedactorOptions.md) · [`RedactionResult`](RedactionResult.md) · [`RedactionStats`](RedactionStats.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/PiiRedactor.ts#L103`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/PiiRedactor.ts#L103)

<!-- END GENERATED -->
