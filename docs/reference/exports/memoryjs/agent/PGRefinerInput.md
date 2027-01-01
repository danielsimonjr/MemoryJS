[MemoryJS Reference](../../index.md) / [agent](index.md) / PGRefinerInput

# PGRefinerInput

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/procedural/graph/ProceduralGraphRefiner.ts:54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L54)

**Usage**

```ts
interface PGRefinerInput
```

Bindings for the paper refiner prompt (feature plan 8.5).

## Import

```ts
import type { PGRefinerInput } from '@danielsimonjr/memoryjs';
```

## Details

- Placeholders: `{task_description}`, `{mode}`, `{available_tools_list}`, `{attempts_block}`, `{current_graph_json}`, `{rejected_block}`.

### TypeScript signatures

```ts
interface PGRefinerInput
```

## Public Members

<a id="member-papercompatible"></a>
- `paperCompatible?: boolean` — When true the prompt is the paper template verbatim. Otherwise the MemoryJS data-handling note is appended (default: false).
<a id="member-taskdescription"></a>
- `taskDescription: string` — *Unverified: no doc comment*
<a id="member-mode"></a>
- `mode: PGRefinementMode` — *Unverified: no doc comment*
<a id="member-toolcatalog"></a>
- `toolCatalog: readonly string[]` — *Unverified: no doc comment*
<a id="member-attemptsblock"></a>
- `attemptsBlock: string` — *Unverified: no doc comment*
<a id="member-currentgraphjson"></a>
- `currentGraphJson: string` — *Unverified: no doc comment*
<a id="member-rejectedblock"></a>
- `rejectedBlock: string` — *Unverified: no doc comment*

## See Also

[`buildRefinerPrompt`](buildRefinerPrompt.md) · [`proposeEdits`](proposeEdits.md) · [`serializeRejections`](serializeRejections.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/procedural/graph/ProceduralGraphRefiner.ts#L54`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/procedural/graph/ProceduralGraphRefiner.ts#L54)

<!-- END GENERATED -->
