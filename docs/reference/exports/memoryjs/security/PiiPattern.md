[MemoryJS Reference](../../index.md) / [security](index.md) / PiiPattern

# PiiPattern

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/security/PiiRedactor.ts:23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/PiiRedactor.ts#L23)

**Usage**

```ts
interface PiiPattern
```

Single redaction rule.

## Import

```ts
import type { PiiPattern } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface PiiPattern
```

## Public Members

<a id="member-name"></a>
- `name: string` — Stable name for diagnostics / metrics.
<a id="member-regex"></a>
- `regex: RegExp` — Regex matched against text. Use `/.../g` for multiple matches.
<a id="member-replacement"></a>
- `replacement: string` — Replacement string. May reference capture groups via `$1` etc.

## See Also

[`DEFAULT_PII_PATTERNS`](DEFAULT_PII_PATTERNS.md) · [`PiiRedactor`](PiiRedactor.md) · [`PiiRedactorOptions`](PiiRedactorOptions.md) · [`RedactionResult`](RedactionResult.md) · [`RedactionStats`](RedactionStats.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/PiiRedactor.ts#L23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/PiiRedactor.ts#L23)

<!-- END GENERATED -->
