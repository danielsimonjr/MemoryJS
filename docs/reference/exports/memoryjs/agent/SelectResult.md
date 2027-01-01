[MemoryJS Reference](../../index.md) / [agent](index.md) / SelectResult

# SelectResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:316`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L316)

**Usage**

```ts
interface SelectResult
```

Excerpt returned by InteractionLog.select.

## Import

```ts
import type { SelectResult } from '@danielsimonjr/memoryjs';
```

## Details

- With no options, `lines` holds every line of the bounded text.
- With `lines`, only lines in the range. With `regex`, only matching lines. With both, lines in the range that also match.
- With `fields`, `lines` is empty and `fields` holds the picked values.

### TypeScript signatures

```ts
interface SelectResult
```

## Public Members

<a id="member-addr"></a>
- `addr: string` — Address of the selected record.
<a id="member-kind"></a>
- `kind: "feedback" | "model" | "note" | "tool_call" | "tool_output"` — Kind of the selected record.
<a id="member-lines"></a>
- `lines: { line: number; text: string; }[]` — Selected lines with 1-based numbers. Empty when `fields` was given.
<a id="member-fields"></a>
- `fields?: Record<string, unknown>` — Picked record fields, present only when `fields` was given.
<a id="member-totallines"></a>
- `totalLines: number` — Number of lines in the bounded text, before any filtering.
<a id="member-bounded"></a>
- `bounded: boolean` — True when the record is spilled, so only its first `maxInlineBytes` were matched.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L316`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L316)

<!-- END GENERATED -->
