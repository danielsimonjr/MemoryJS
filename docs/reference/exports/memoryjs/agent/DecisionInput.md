[MemoryJS Reference](../../index.md) / [agent](index.md) / DecisionInput

# DecisionInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L35)

**Usage**

```ts
interface DecisionInput
```

Input shape for `propose()`.

## Import

```ts
import type { DecisionInput } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DecisionInput
```

## Public Members

<a id="member-context"></a>
- `context: string` — *Unverified: no doc comment*
<a id="member-decision"></a>
- `decision: string` — *Unverified: no doc comment*
<a id="member-alternatives"></a>
- `alternatives: string[]` — *Unverified: no doc comment*
<a id="member-consequences"></a>
- `consequences: string[]` — *Unverified: no doc comment*
<a id="member-relatedfiles"></a>
- `relatedFiles?: string[]` — *Unverified: no doc comment*
<a id="member-supersedes"></a>
- `supersedes?: DecisionId` — *Unverified: no doc comment*
<a id="member-sourcesessionid"></a>
- `sourceSessionId?: string` — *Unverified: no doc comment*
<a id="member-sourceprojectid"></a>
- `sourceProjectId?: string` — *Unverified: no doc comment*

## See Also

[`AcceptDecisionResult`](AcceptDecisionResult.md) · [`DecisionEntityOptions`](DecisionEntityOptions.md) · [`DecisionManager`](DecisionManager.md) · [`ListDecisionsOptions`](ListDecisionsOptions.md) · [`RejectDecisionResult`](RejectDecisionResult.md) · [`SupersedeDecisionResult`](SupersedeDecisionResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecisionManager.ts#L35`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L35)

<!-- END GENERATED -->
