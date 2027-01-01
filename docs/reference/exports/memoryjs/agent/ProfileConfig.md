[MemoryJS Reference](../../index.md) / [agent](index.md) / ProfileConfig

# ProfileConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ContextProfileManager.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextProfileManager.ts#L42)

**Usage**

```ts
interface ProfileConfig
```

Configuration for a context profile.

## Import

```ts
import type { ProfileConfig } from '@danielsimonjr/memoryjs';
```

## Details

- Defines salience weights, temporal focus, budget allocation, and optional entity type preferences for memory retrieval.

### TypeScript signatures

```ts
interface ProfileConfig
```

## Public Members

<a id="member-salienceweights"></a>
- `salienceWeights: { importanceWeight: number; recencyWeight: number; frequencyWeight: number; contextWeight: number; noveltyWeight: number; }` — Weights for salience scoring components
<a id="member-temporalfocus"></a>
- `temporalFocus: TemporalFocus` — Temporal focus for retrieval prioritization
<a id="member-budgetallocation"></a>
- `budgetAllocation: { working: number; episodic: number; semantic: number; }` — Budget allocation percentages (should sum to ~100)
<a id="member-preferredentitytypes"></a>
- `preferredEntityTypes?: string[]` — Preferred entity types for filtering
<a id="member-maxtokens"></a>
- `maxTokens?: number` — Override max tokens for this profile
<a id="member-retrieval"></a>
- `retrieval?: { composeHops?: 0 | 1; summarizeExcluded?: boolean; }` — Retrieval settings that the context window manager applies when the caller does not set them.

## Examples

**In[1]:=**
```ts
const config: ProfileConfig = {
  salienceWeights: {
    importanceWeight: 0.35,
    recencyWeight: 0.10,
    frequencyWeight: 0.15,
    contextWeight: 0.30,
    noveltyWeight: 0.10,
  },
  temporalFocus: 'historical',
  budgetAllocation: { working: 20, episodic: 30, semantic: 50 },
  preferredEntityTypes: ['concept', 'project', 'architecture'],
};
```
*Not executed during generation.*

## See Also

[`ContextProfileManager`](ContextProfileManager.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextProfileManager.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextProfileManager.ts#L42)

<!-- END GENERATED -->
