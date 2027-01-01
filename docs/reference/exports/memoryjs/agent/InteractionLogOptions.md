[MemoryJS Reference](../../index.md) / [agent](index.md) / InteractionLogOptions

# InteractionLogOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLogFormat.ts:240`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L240)

**Usage**

```ts
interface InteractionLogOptions
```

Construction options for InteractionLog.

## Import

```ts
import type { InteractionLogOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface InteractionLogOptions
```

## Public Members

<a id="member-maxinlinebytes"></a>
- `maxInlineBytes?: number` — Largest content kept inline, in UTF-8 bytes. Larger content spills to a blob. Must be a positive integer. Defaults to the `MEMORY_INTERACTION_LOG_INLINE_BYTES` env var, else 16384. An env value that is not a strict positive decimal integer (`'0'`, `'-5'`, `'abc'`, `'1e3'`) is ignored and the 16384 default applies; an invalid option value throws.

## See Also

[`InteractionAppendInput`](InteractionAppendInput.md) · [`InteractionKind`](InteractionKind.md) · [`InteractionLogError`](InteractionLogError.md) · [`InteractionRecord`](InteractionRecord.md) · [`InteractionSpill`](InteractionSpill.md) · [`RangeOptions`](RangeOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLogFormat.ts#L240`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/harness/InteractionLogFormat.ts#L240)

<!-- END GENERATED -->
