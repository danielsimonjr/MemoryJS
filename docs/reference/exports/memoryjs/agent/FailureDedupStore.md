[MemoryJS Reference](../../index.md) / [agent](index.md) / FailureDedupStore

# FailureDedupStore

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/learning/Diagnoser.ts:87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/Diagnoser.ts#L87)

**Usage**

```ts
interface FailureDedupStore
```

Store of failure-record ids for dedup. The leaf learner supplies one backed by its persisted run, so a resumed run or a new `Diagnoser` instance never records the same failure twice.

## Import

```ts
import type { FailureDedupStore } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface FailureDedupStore
```

## Public Members

<a id="member-get"></a>
- `get(key: string): string | undefined` — Recorded failure id for a key, if any.
<a id="member-set"></a>
- `set(key: string, id: string): void | Promise<void>` — Remember a recorded failure id; awaited before the diagnosis continues.

## See Also

[`DiagnoseItem`](DiagnoseItem.md) · [`DiagnoseOptions`](DiagnoseOptions.md) · [`Diagnoser`](Diagnoser.md) · [`DiagnoserDeps`](DiagnoserDeps.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/Diagnoser.ts#L87`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/Diagnoser.ts#L87)

<!-- END GENERATED -->
