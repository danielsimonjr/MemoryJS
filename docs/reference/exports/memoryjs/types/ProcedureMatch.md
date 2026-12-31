[MemoryJS Reference](../../index.md) / [types](index.md) / ProcedureMatch

# ProcedureMatch

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/procedure.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/procedure.ts#L59)

**Usage**

```ts
interface ProcedureMatch
```

Result of a `matchProcedure` call.

## Import

```ts
import type { ProcedureMatch } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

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
- Source [`src/types/procedure.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/procedure.ts#L59)

<!-- END GENERATED -->
