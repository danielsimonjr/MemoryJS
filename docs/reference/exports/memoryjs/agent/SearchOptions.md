[MemoryJS Reference](../../index.md) / [agent](index.md) / SearchOptions

# SearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:258`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/InteractionLogFormat.ts#L258)

**Usage**

```ts
interface SearchOptions
```

Options for {@link InteractionLog.search }.

## Import

```ts
import type { SearchOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface SearchOptions
```

## Public Members

<a id="member-kinds"></a>
- `kinds?: ("tool_output" | "model" | "tool_call" | "note" | "feedback")[]` — Only records of these kinds. Omit for all kinds.
<a id="member-sessionid"></a>
- `sessionId?: string` — Only records with this session id.
<a id="member-limit"></a>
- `limit?: number` — Maximum hits returned, 1 to 1000. Defaults to 10.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L258`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/InteractionLogFormat.ts#L258)

<!-- END GENERATED -->
