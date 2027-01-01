[MemoryJS Reference](../../index.md) / [agent](index.md) / ExclusionCheckResult

# ExclusionCheckResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExclusionManager.ts:52`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExclusionManager.ts#L52)

**Usage**

```ts
interface ExclusionCheckResult
```

Result of `check()`.

## Import

```ts
import type { ExclusionCheckResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ExclusionCheckResult
```

## Public Members

<a id="member-blocked"></a>
- `blocked: boolean` — *Unverified: no doc comment*
<a id="member-ruleid"></a>
- `ruleId?: string` — Id of the rule that matched (when `blocked === true`).
<a id="member-reason"></a>
- `reason?: string` — Free-text reason copied from the rule (when supplied).

## See Also

[`AddExclusionRuleInput`](AddExclusionRuleInput.md) · [`ExclusionManager`](ExclusionManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExclusionManager.ts#L52`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExclusionManager.ts#L52)

<!-- END GENERATED -->
