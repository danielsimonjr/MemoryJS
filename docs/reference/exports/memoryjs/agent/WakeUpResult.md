[MemoryJS Reference](../../index.md) / [agent](index.md) / WakeUpResult

# WakeUpResult

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ContextWindowManager.ts:91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextWindowManager.ts#L91)

**Usage**

```ts
interface WakeUpResult
```

Result from the wakeUp method.

## Import

```ts
import type { WakeUpResult } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface WakeUpResult
```

## Public Members

<a id="member-projectcontext"></a>
- `projectContext: string` — Phase PC B (v2.0.x): structured project knowledge (facts / conventions / commands / glossary) from the active `ProjectContextRecord`, when `options.projectId` is supplied AND a record exists. Empty string otherwise. Rendered prose; consumers concatenate ABOVE `l0` for system-prompt assembly.
<a id="member-l0"></a>
- `l0: string` — *Unverified: no doc comment*
<a id="member-l1-5"></a>
- `l1_5: string` — Pending prospective intentions, sorted by next-fire-time, capped by `maxL1_5Tokens`.
<a id="member-l1"></a>
- `l1: string` — *Unverified: no doc comment*
<a id="member-totaltokens"></a>
- `totalTokens: number` — *Unverified: no doc comment*
<a id="member-entitycount"></a>
- `entityCount: number` — *Unverified: no doc comment*
<a id="member-pendingintentioncount"></a>
- `pendingIntentionCount: number` — Count of pending prospective intentions surfaced in `l1_5`.

## See Also

[`ContextWindowManager`](ContextWindowManager.md) · [`PrioritizeOptions`](PrioritizeOptions.md) · [`SpilloverResult`](SpilloverResult.md) · [`WakeUpOptions`](WakeUpOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ContextWindowManager.ts#L91`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ContextWindowManager.ts#L91)

<!-- END GENERATED -->
