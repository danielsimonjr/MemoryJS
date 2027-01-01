[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryValidatorContradiction

# MemoryValidatorContradiction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryValidator.ts:59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L59)

**Usage**

```ts
interface MemoryValidatorContradiction
```

Per-spec extended `MemoryContradiction` shape with a conflict type and severity tag. The lighter `ContradictionDetector.Contradiction` shape (similarity-only) is converted up at the boundary.

## Import

```ts
import type { MemoryValidatorContradiction } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface MemoryValidatorContradiction
```

## Public Members

<a id="member-observation1"></a>
- `observation1: string` — *Unverified: no doc comment*
<a id="member-observation2"></a>
- `observation2: string` — *Unverified: no doc comment*
<a id="member-conflicttype"></a>
- `conflictType: "factual" | "logical" | "temporal"` — *Unverified: no doc comment*
<a id="member-severity"></a>
- `severity: "high" | "low" | "medium"` — *Unverified: no doc comment*
<a id="member-resolution"></a>
- `resolution?: string` — Optional resolved/repaired observation that supersedes both inputs.

## See Also

[`MemoryContradiction`](MemoryContradiction.md) · [`MemoryValidationIssue`](MemoryValidationIssue.md) · [`MemoryValidationResult`](MemoryValidationResult.md) · [`MemoryValidator`](MemoryValidator.md) · [`MemoryValidatorConfig`](MemoryValidatorConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryValidator.ts#L59`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/MemoryValidator.ts#L59)

<!-- END GENERATED -->
