[MemoryJS Reference](../../index.md) / [agent](index.md) / SelectOptions

# SelectOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:286`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L286)

**Usage**

```ts
interface SelectOptions
```

Options for InteractionLog.select.

## Import

```ts
import type { SelectOptions } from '@danielsimonjr/memoryjs';
```

## Details

- `fields` cannot be combined with `lines` or `regex`. Matching works on the record's bounded text: the inline content, read from the blob head for a spilled record, capped at `maxInlineBytes`.

### TypeScript signatures

```ts
interface SelectOptions
```

## Public Members

<a id="member-regex"></a>
- `regex?: string` — Regex source (no flags). Keeps only the lines that match. Max 256 characters, must compile, and must pass the shape checks in `InteractionLogRegex` (no nested quantifiers, no alternation inside a quantified group, at most two unbounded quantifiers in total). Each line is matched on its first 4 KiB (256 bytes when the pattern has two unbounded quantifiers), and the whole pass has a 200 ms budget.
<a id="member-lines"></a>
- `lines?: [number, number]` — 1-based inclusive line range `[from, to]` of the bounded text. `to` is clamped to the last line. Applied before `regex`.
<a id="member-fields"></a>
- `fields?: string[]` — Record fields to return instead of lines. Any of the keys of InteractionRecord. `content` returns the bounded text.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L286`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L286)

<!-- END GENERATED -->
