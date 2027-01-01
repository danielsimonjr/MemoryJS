[MemoryJS Reference](../../index.md) / [agent](index.md) / Action

# Action

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExperienceExtractor.ts#L37)

**Usage**

```ts
interface Action
```

One action in a trajectory: the action name, optional parameters and an optional ok or error result.

## Import

```ts
import type { Action } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface Action
```

## Public Members

<a id="member-name"></a>
- `name: string` — *Unverified: no doc comment*
<a id="member-parameters"></a>
- `parameters?: Record<string, unknown>` — *Unverified: no doc comment*
<a id="member-result"></a>
- `result?: "error" | "ok"` — *Unverified: no doc comment*

## See Also

[`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`Experience`](Experience.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md) · [`ExperienceType`](ExperienceType.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L37`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExperienceExtractor.ts#L37)

<!-- END GENERATED -->
