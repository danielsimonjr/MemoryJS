[MemoryJS Reference](../../index.md) / [agent](index.md) / Bootstrapper

# Bootstrapper

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/bootstrap/Bootstrapper.ts:117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/Bootstrapper.ts#L117)

**Usage**

```ts
new Bootstrapper(deps)
```

Runs the bootstrap pipeline over a corpus.

## Import

```ts
import { Bootstrapper } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class Bootstrapper
new Bootstrapper(deps: BootstrapperDeps): Bootstrapper
```

## Public Members

<a id="member-run"></a>
- `run(input: BootstrapRunInput): Promise<BootstrapResult>` — Map the corpus, record boundaries, write notes, generate practice tasks, run one learning pass (when a solver is given) and snapshot the knowledge repository as `bootstrap`.

## Examples

**In[1]:=**
```ts
const boot = new Bootstrapper({ storage, skills, repository });
const out = await boot.run({ sources, solver, budget: { maxRounds: 3 }, corpusLabel: 'invoices' });
```
*Not executed during generation.*

## See Also

[`BootstrapLearner`](BootstrapLearner.md) · [`BootstrapperDeps`](BootstrapperDeps.md) · [`BootstrapResult`](BootstrapResult.md) · [`BootstrapRunInput`](BootstrapRunInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/Bootstrapper.ts#L117`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/bootstrap/Bootstrapper.ts#L117)

<!-- END GENERATED -->
