[MemoryJS Reference](../../index.md) / [agent](index.md) / ListDecisionsOptions

# ListDecisionsOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/DecisionManager.ts:86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L86)

**Usage**

```ts
interface ListDecisionsOptions
```

Options for `list()`.

## Import

```ts
import type { ListDecisionsOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface ListDecisionsOptions
```

## Public Members

<a id="member-status"></a>
- `status?: "accepted" | "proposed" | "rejected" | "superseded"` — *Unverified: no doc comment*
<a id="member-sourcesessionid"></a>
- `sourceSessionId?: string` — *Unverified: no doc comment*
<a id="member-sourceprojectid"></a>
- `sourceProjectId?: string` — *Unverified: no doc comment*
<a id="member-limit"></a>
- `limit?: number` — *Unverified: no doc comment*

## See Also

[`AcceptDecisionResult`](AcceptDecisionResult.md) · [`DecisionEntityOptions`](DecisionEntityOptions.md) · [`DecisionInput`](DecisionInput.md) · [`DecisionManager`](DecisionManager.md) · [`RejectDecisionResult`](RejectDecisionResult.md) · [`SupersedeDecisionResult`](SupersedeDecisionResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/DecisionManager.ts#L86`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/DecisionManager.ts#L86)

<!-- END GENERATED -->
