[MemoryJS Reference](../../index.md) / [security](index.md) / RowPredicate

# RowPredicate

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** type · **Entry:** `.` · **Source:** [`src/security/RowLevelFilter.ts:20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/RowLevelFilter.ts#L20)

**Usage**

```ts
type RowPredicate
```

A predicate that decides whether `subject` may see `row`.

## Import

```ts
import type { RowPredicate } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
type RowPredicate<TRow> = (subject: Record<string, unknown>, row: TRow) => boolean;
```

## See Also

[`RowLevelFilter`](RowLevelFilter.md) · [`ABACCondition`](ABACCondition.md) · [`ABACContext`](ABACContext.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACOp`](ABACOp.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/RowLevelFilter.ts#L20`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/RowLevelFilter.ts#L20)

<!-- END GENERATED -->
