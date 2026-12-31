[MemoryJS Reference](../../index.md) / [agent](index.md) / SearchOptions

# SearchOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:258`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L258)

**Usage**

```ts
interface SearchOptions
```

Options for InteractionLog.search.

## Import

```ts
import type { SearchOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface SearchOptions
```

## Public Members

<a id="member-kinds"></a>
- `kinds?: ("feedback" | "model" | "note" | "tool_call" | "tool_output")[]` — Only records of these kinds. Omit for all kinds.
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
- Source [`src/agent/harness/InteractionLogFormat.ts#L258`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L258)

<!-- END GENERATED -->
