[MemoryJS Reference](../../index.md) / [agent](index.md) / BootstrapLearner

# BootstrapLearner

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/bootstrap/Bootstrapper.ts:43`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/Bootstrapper.ts#L43)

**Usage**

```ts
interface BootstrapLearner
```

Anything with the `learn` method of LeafLearner.

## Import

```ts
import type { BootstrapLearner } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface BootstrapLearner
```

## Public Members

<a id="member-learn"></a>
- `learn(opts: LeafStartOptions, deps: LearningDeps): Promise<LearnResult>` — Run one learning pass.

## See Also

[`Bootstrapper`](Bootstrapper.md) · [`BootstrapperDeps`](BootstrapperDeps.md) · [`BootstrapResult`](BootstrapResult.md) · [`BootstrapRunInput`](BootstrapRunInput.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/bootstrap/Bootstrapper.ts#L43`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/bootstrap/Bootstrapper.ts#L43)

<!-- END GENERATED -->
