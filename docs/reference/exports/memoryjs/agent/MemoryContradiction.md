[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryContradiction

# MemoryContradiction

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/MemoryValidator.ts:59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryValidator.ts#L59)

**Usage**

```ts
interface MemoryContradiction
```

Per-spec extended `MemoryContradiction` shape with a conflict type and severity tag. The lighter `ContradictionDetector.Contradiction` shape (similarity-only) is converted up at the boundary.

## Import

```ts
import type { MemoryContradiction } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface MemoryContradiction
```

## Public Members

<a id="member-observation1"></a>
- `observation1: string` — *Unverified: no doc comment*
<a id="member-observation2"></a>
- `observation2: string` — *Unverified: no doc comment*
<a id="member-conflicttype"></a>
- `conflictType: "factual" | "temporal" | "logical"` — *Unverified: no doc comment*
<a id="member-severity"></a>
- `severity: "low" | "medium" | "high"` — *Unverified: no doc comment*
<a id="member-resolution"></a>
- `resolution?: string` — Optional resolved/repaired observation that supersedes both inputs.

## See Also

[`MemoryValidationIssue`](MemoryValidationIssue.md) · [`MemoryValidationResult`](MemoryValidationResult.md) · [`MemoryValidator`](MemoryValidator.md) · [`MemoryValidatorConfig`](MemoryValidatorConfig.md) · [`MemoryValidatorContradiction`](MemoryValidatorContradiction.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/MemoryValidator.ts#L59`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/MemoryValidator.ts#L59)

<!-- END GENERATED -->
