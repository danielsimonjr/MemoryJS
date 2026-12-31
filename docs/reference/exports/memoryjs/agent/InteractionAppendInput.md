[MemoryJS Reference](../../index.md) / [agent](index.md) / InteractionAppendInput

# InteractionAppendInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:54`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/InteractionLogFormat.ts#L54)

**Usage**

```ts
interface InteractionAppendInput
```

Caller input for `InteractionLog.append`. `addr`, `bytes` and `spill` are computed.

## Import

```ts
import type { InteractionAppendInput } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface InteractionAppendInput
```

## Public Members

<a id="member-sessionid"></a>
- `sessionId: string` — Session the record belongs to. Must be a non-empty string.
<a id="member-kind"></a>
- `kind: "tool_output" | "model" | "tool_call" | "note" | "feedback"` — Record kind.
<a id="member-tag"></a>
- `tag?: string` — Optional free-form label.
<a id="member-content"></a>
- `content: string` — Full text of the interaction.
<a id="member-ts"></a>
- `ts?: string` — Optional timestamp; defaults to the current time.

## See Also

[`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md) · [`RangeOptions`](RangeOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L54`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/InteractionLogFormat.ts#L54)

<!-- END GENERATED -->
