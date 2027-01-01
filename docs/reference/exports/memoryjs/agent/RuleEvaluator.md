[MemoryJS Reference](../../index.md) / [agent](index.md) / RuleEvaluator

# RuleEvaluator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/RuleEvaluator.ts:42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RuleEvaluator.ts#L42)

**Usage**

```ts
new RuleEvaluator()
```

Evaluates rule conditions against entities.

## Import

```ts
import { RuleEvaluator } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class RuleEvaluator
new RuleEvaluator(): RuleEvaluator
```

## Public Members

<a id="member-evaluate"></a>
- `evaluate(entity: AgentEntity, conditions: RuleConditions): RuleEvaluationResult` — Evaluate conditions against an entity.
<a id="member-clearcache"></a>
- `clearCache(): void` — Clear the evaluation cache.
<a id="member-getcachesize"></a>
- `getCacheSize(): number` — Get cache size for monitoring.
<a id="member-evaluaterule"></a>
- `evaluateRule(rule: EvaluatorRule, facts: Record<string, unknown>): boolean` — Evaluates a simple rule against a set of facts.

## Examples

**In[1]:=**
```ts
const evaluator = new RuleEvaluator();
const result = evaluator.evaluate(entity, {
  minConfidence: 0.8,
  minConfirmations: 2,
  memoryType: 'working',
});
console.log(`Passed: ${result.passed}`);
```
*Not executed during generation.*

## See Also

[`EvaluatorRule`](EvaluatorRule.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/RuleEvaluator.ts#L42`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/RuleEvaluator.ts#L42)

<!-- END GENERATED -->
