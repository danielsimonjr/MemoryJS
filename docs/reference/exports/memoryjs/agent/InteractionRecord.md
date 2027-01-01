[MemoryJS Reference](../../index.md) / [agent](index.md) / InteractionRecord

# InteractionRecord

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L34)

**Usage**

```ts
interface InteractionRecord
```

One stored interaction. `content` holds at most `maxInlineBytes` bytes when `spill` is set; the full text lives in the blob at `spill.path`.

## Import

```ts
import type { InteractionRecord } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface InteractionRecord
```

## Public Members

<a id="member-addr"></a>
- `addr: string` — Address `e<n>`, where `n` is a positive integer.
<a id="member-ts"></a>
- `ts: string` — ISO-8601 timestamp of the append.
<a id="member-sessionid"></a>
- `sessionId: string` — Session the record belongs to.
<a id="member-kind"></a>
- `kind: "feedback" | "model" | "note" | "tool_call" | "tool_output"` — Record kind.
<a id="member-tag"></a>
- `tag?: string` — Optional free-form label.
<a id="member-content"></a>
- `content: string` — Inline text (the full text when not spilled).
<a id="member-bytes"></a>
- `bytes: number` — Full UTF-8 byte length of the original content.
<a id="member-spill"></a>
- `spill?: InteractionSpill` — Present only when the content was written to a blob.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionSpill`](InteractionSpill.md) · [`RangeOptions`](RangeOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L34`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L34)

<!-- END GENERATED -->
