[MemoryJS Reference](../../index.md) / [security](index.md) / RowLevelFilter

# RowLevelFilter

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/security/RowLevelFilter.ts:36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/RowLevelFilter.ts#L36)

**Usage**

```ts
new RowLevelFilter()
```

Composable row-level filter. Predicates are AND-ed together so stacking `byTenant` + `byClassificationCap` produces the strictest union.

## Import

```ts
import { RowLevelFilter } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RowLevelFilter<TRow>
new RowLevelFilter<TRow>(): RowLevelFilter<TRow>
```

## Public Members

<a id="member-static-entities"></a>
- `static entities(): RowLevelFilter<Entity>` — *Unverified: no doc comment*
<a id="member-static-relations"></a>
- `static relations(): RowLevelFilter<Relation>` — *Unverified: no doc comment*
<a id="member-static-byattribute"></a>
- `static byAttribute<TRow extends Record<string, unknown>>(attribute: string, options?: { denyOnMissing?: boolean; }): RowPredicate<TRow>` — Allow rows whose `attribute` equals the subject's `attribute`. If the row carries no value for the attribute, deny by default (callers can opt into permissive behavior via `denyOnMissing: false`). Use for: tenant isolation, owner-scoped reads.
<a id="member-static-bytenant"></a>
- `static byTenant<TRow extends Record<string, unknown>>(attribute?: string): RowPredicate<TRow>` — Sugar for the common `tenantId` case.
<a id="member-static-byclassificationcap"></a>
- `static byClassificationCap<TRow extends Record<string, unknown>>(subjectAttr: string, rowAttr: string, ranking: readonly string[]): RowPredicate<TRow>` — Cap row visibility by classification level. `ranking` describes the ordering — e.g. `['public', 'internal', 'classified', 'secret']`. The subject's clearance must be >= the row's classification.
<a id="member-static-bytagoverlap"></a>
- `static byTagOverlap(subjectAllowedTagsAttr: string, rowTagsAttr?: string): RowPredicate<Entity>` — Allow rows whose `tags` array intersects the subject's tag allow-list. Useful for label-based row-level security.
<a id="member-add"></a>
- `add(predicate: RowPredicate<TRow>): RowLevelFilter<TRow>` — *Unverified: no doc comment*
<a id="member-apply"></a>
- `apply(subject: Record<string, unknown>, rows: TRow[]): TRow[]` — Apply all registered predicates (AND) to `rows`.
<a id="member-permits"></a>
- `permits(subject: Record<string, unknown>, row: TRow): boolean` — True when a single row passes every predicate.

## Examples

**In[1]:=**
```ts
const filter = RowLevelFilter.entities()
  .add(RowLevelFilter.byTenant('tenantId'))
  .add(RowLevelFilter.byClassificationCap('clearance', 'classification', RANKING));

const visible = filter.apply({ tenantId: 't1', clearance: 'secret' }, allEntities);
```
*Not executed during generation.*

## See Also

[`RowPredicate`](RowPredicate.md) · [`ABACCondition`](ABACCondition.md) · [`ABACContext`](ABACContext.md) · [`ABACDecision`](ABACDecision.md) · [`ABACEffect`](ABACEffect.md) · [`ABACOp`](ABACOp.md)

## Reference

- [Public API index](../../../API.md)
- [security category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/security/RowLevelFilter.ts#L36`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/security/RowLevelFilter.ts#L36)

<!-- END GENERATED -->
