[MemoryJS Reference](../../index.md) / [agent](index.md) / AddExclusionRuleInput

# AddExclusionRuleInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExclusionManager.ts:38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExclusionManager.ts#L38)

**Usage**

```ts
interface AddExclusionRuleInput
```

Input shape for `add`.

## Import

```ts
import type { AddExclusionRuleInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface AddExclusionRuleInput
```

## Public Members

<a id="member-pattern"></a>
- `pattern: string` — Non-empty substring pattern (case-insensitive).
<a id="member-mode"></a>
- `mode?: "substring"` — Reserved for future expansion. Default and only supported value: `'substring'`.
<a id="member-scope"></a>
- `scope?: ExclusionScope` — When the rule applies. Default `'both'`.
<a id="member-entitytype"></a>
- `entityType?: string` — Optional restriction by `entityType`.
<a id="member-reason"></a>
- `reason?: string` — Optional free-text justification (e.g. "GDPR request 2026-05-15").

## See Also

[`ExclusionCheckResult`](ExclusionCheckResult.md) · [`ExclusionManager`](ExclusionManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExclusionManager.ts#L38`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExclusionManager.ts#L38)

<!-- END GENERATED -->
