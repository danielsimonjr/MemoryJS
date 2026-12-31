[MemoryJS Reference](../../index.md) / [types](index.md) / ProcedureMatch

# ProcedureMatch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/procedure.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/procedure.ts#L59)

**Usage**

```ts
interface ProcedureMatch
```

Result of a `matchProcedure` call.

## Import

```ts
import type { ProcedureMatch } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ProcedureMatch
```

## Public Members

<a id="member-procedure"></a>
- `procedure: Procedure` — *Unverified: no doc comment*
<a id="member-score"></a>
- `score: number` — Match quality in [0, 1] — overlap between context tokens and triggers.

## See Also

[`Procedure`](Procedure.md) · [`ProcedureFeedback`](ProcedureFeedback.md) · [`ProcedureStep`](ProcedureStep.md) · [`AccessContext`](AccessContext.md) · [`AccessContextBuilder`](AccessContextBuilder.md) · [`AccessPattern`](AccessPattern.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/procedure.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/procedure.ts#L59)

<!-- END GENERATED -->
