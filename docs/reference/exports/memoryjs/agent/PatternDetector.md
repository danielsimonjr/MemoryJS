[MemoryJS Reference](../../index.md) / [agent](index.md) / PatternDetector

# PatternDetector

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/PatternDetector.ts:57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/PatternDetector.ts#L57)

**Usage**

```ts
new PatternDetector(options?)
```

Detects recurring patterns in text observations.

## Import

```ts
import { PatternDetector } from '@danielsimonjr/memoryjs';
```

## Details

- PatternDetector identifies common templates by comparing tokenized observations and finding shared structure with variable parts.

### TypeScript signatures

```ts
class PatternDetector
new PatternDetector(options?: PatternDetectorOptions): PatternDetector
```

## Public Members

<a id="member-detectpatterns"></a>
- `detectPatterns(observations: string[], minOccurrences?: number, entityNames?: string[]): PatternResult[]` — Detect patterns in a list of observations. Compares pairs of observations to identify common templates with variable slots. Patterns must appear at least minOccurrences times to be returned.
<a id="member-mergeconsecutivevariables"></a>
- `mergeConsecutiveVariables(pattern: string): string` — Merge variable slots in a pattern where consecutive {X} tokens appear. This creates more generalized patterns.
<a id="member-calculatepatternspecificity"></a>
- `calculatePatternSpecificity(pattern: string): number` — Calculate the specificity of a pattern. Higher values indicate more specific (less generalized) patterns.

## Examples

**In[1]:=**
```ts
const detector = new PatternDetector();

const observations = [
  'User prefers Italian food',
  'User prefers Mexican food',
  'User prefers Japanese food',
  'Meeting scheduled for Monday',
];

const patterns = detector.detectPatterns(observations, 2);
// Returns: [{ pattern: 'User prefers {X} food', variables: ['Italian', 'Mexican', 'Japanese'], ... }]
```
*Not executed during generation.*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/PatternDetector.ts#L57`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/PatternDetector.ts#L57)

<!-- END GENERATED -->
