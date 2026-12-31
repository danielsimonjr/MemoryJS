[MemoryJS Reference](../../index.md) / [agent](index.md) / WakeUpOptions

# WakeUpOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ContextWindowManager.ts:60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextWindowManager.ts#L60)

**Usage**

```ts
interface WakeUpOptions
```

Options for the wakeUp method.

## Import

```ts
import type { WakeUpOptions } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WakeUpOptions
```

## Public Members

<a id="member-projectid"></a>
- `projectId?: string` — *Unverified: no doc comment*
<a id="member-knowledge"></a>
- `knowledge?: KnowledgeRepositoryLike` — Shared knowledge (RS-27): instructions extend L0, matched skills extend L1.
<a id="member-taskhint"></a>
- `taskHint?: string` — Task description used to match skills for `knowledge`. Default ''.
<a id="member-maxl0tokens"></a>
- `maxL0Tokens?: number` — *Unverified: no doc comment*
<a id="member-maxl1tokens"></a>
- `maxL1Tokens?: number` — *Unverified: no doc comment*
<a id="member-maxl1-5tokens"></a>
- `maxL1_5Tokens?: number` — Token budget for L1.5 pending-intentions block. Default 200.
<a id="member-maxprojectcontexttokens"></a>
- `maxProjectContextTokens?: number` — Token budget for the Phase PC B `projectContext` block (facts / conventions / commands / glossary from the active project's `ProjectContextRecord`). Default 300. Only consulted when `projectId` is set and a record exists. The block is rendered ABOVE L0 in the conceptual layer stack — consumers concatenate fields in their preferred order; `WakeUpResult` is flat.
<a id="member-includel1"></a>
- `includeL1?: boolean` — *Unverified: no doc comment*
<a id="member-includel1-5"></a>
- `includeL1_5?: boolean` — Whether to surface pending prospective intentions in L1.5. Default true.
<a id="member-sessionid"></a>
- `sessionId?: string` — Filter L1.5 to a specific session. Omit to include all sessions.
<a id="member-compress"></a>
- `compress?: boolean | CompressionLevel` — Apply compression to L1 content. Pass a CompressionLevel or true for 'medium'.

## See Also

[`ContextWindowManager`](ContextWindowManager.md) · [`PrioritizeOptions`](PrioritizeOptions.md) · [`SpilloverResult`](SpilloverResult.md) · [`WakeUpResult`](WakeUpResult.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextWindowManager.ts#L60`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextWindowManager.ts#L60)

<!-- END GENERATED -->
