[MemoryJS Reference](../../index.md) / [agent](index.md) / InteractionSpill

# InteractionSpill

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L23)

**Usage**

```ts
interface InteractionSpill
```

Pointer to content that was written out of line to a blob file.

## Import

```ts
import type { InteractionSpill } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface InteractionSpill
```

## Public Members

<a id="member-path"></a>
- `path: string` — Blob path relative to the directory that holds the log file.
<a id="member-originalbytes"></a>
- `originalBytes: number` — Full UTF-8 byte length of the content before truncation.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionLogOptions`](InteractionLogOptions.md) · [`InteractionRecord`](InteractionRecord.md) · [`RangeOptions`](RangeOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L23`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L23)

<!-- END GENERATED -->
