[MemoryJS Reference](../../index.md) / [agent](index.md) / RevisionValidator

# RevisionValidator

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/RevisionValidator.ts:219`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L219)

**Usage**

```ts
new RevisionValidator()
```

Validates revisions against a scratch copy of `K` (spec RS-17).

## Import

```ts
import { RevisionValidator } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class RevisionValidator
new RevisionValidator(): RevisionValidator
```

## Public Members

<a id="member-validate"></a>
- `validate(revision: KnowledgeRevisionRecord, options: ValidateOptions): Promise<ValidationVerdictResult>` — Validate a revision: plan, run every repeat of solve and judge over the affected and sampled tasks, then decide.

## Examples

**In[1]:=**
```ts
const verdict = await new RevisionValidator().validate(revision, { ...options, solver, judge });
if (verdict.verdict === 'accept') { /* apply to live K with expectedSnapshotId *\/ }
```
*Not executed during generation.*

## See Also

[`decideValidation`](decideValidation.md) · [`planValidation`](planValidation.md) · [`ValidateOptions`](ValidateOptions.md) · [`ValidationPlan`](ValidationPlan.md) · [`ValidationPlanOptions`](ValidationPlanOptions.md) · [`ValidationPlanResult`](ValidationPlanResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/RevisionValidator.ts#L219`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/learning/RevisionValidator.ts#L219)

<!-- END GENERATED -->
