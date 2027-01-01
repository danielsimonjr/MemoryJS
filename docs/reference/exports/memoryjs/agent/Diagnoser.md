[MemoryJS Reference](../../index.md) / [agent](index.md) / Diagnoser

# Diagnoser

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/learning/Diagnoser.ts:291`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/Diagnoser.ts#L291)

**Usage**

```ts
new Diagnoser(deps)
```

Diagnoses failed tasks and records failure memory for knowledge and behaviour failures.

## Import

```ts
import { Diagnoser } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class Diagnoser
new Diagnoser(deps: DiagnoserDeps): Diagnoser
```

## Public Members

<a id="member-diagnose"></a>
- `diagnose(round: number, items: DiagnoseItem[], knowledge: LoadedKnowledge, opts?: DiagnoseOptions): Promise<Diagnosis[]>` — Diagnose every failed item of one round.

## Examples

**In[1]:=**
```ts
const diagnoser = new Diagnoser({ failureManager, interactionLog, llmProvider });
const diagnoses = await diagnoser.diagnose(round, items, knowledge, { sessionId });
```
*Not executed during generation.*

## See Also

[`DiagnoseItem`](DiagnoseItem.md) · [`DiagnoseOptions`](DiagnoseOptions.md) · [`DiagnoserDeps`](DiagnoserDeps.md) · [`FailureDedupStore`](FailureDedupStore.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/learning/Diagnoser.ts#L291`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/learning/Diagnoser.ts#L291)

<!-- END GENERATED -->
