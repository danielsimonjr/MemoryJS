[MemoryJS Reference](../../index.md) / [agent](index.md) / DecisionRule

# DecisionRule

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExperienceExtractor.ts#L85)

**Usage**

```ts
interface DecisionRule
```

Token-based boundary that `learnDecisionBoundary` finds between trajectory outcomes.

## Import

```ts
import type { DecisionRule } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface DecisionRule
```

## Public Members

<a id="member-presencetokens"></a>
- `presenceTokens: string[]` — Tokens whose presence indicates `outcomeIfPresent` outcome.
<a id="member-absencetokens"></a>
- `absenceTokens: string[]` — Tokens whose absence indicates `outcomeIfAbsent` outcome.
<a id="member-outcomeifpresent"></a>
- `outcomeIfPresent: Outcome` — *Unverified: no doc comment*
<a id="member-outcomeifabsent"></a>
- `outcomeIfAbsent: Outcome` — *Unverified: no doc comment*
<a id="member-confidence"></a>
- `confidence: number` — *Unverified: no doc comment*

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`Experience`](Experience.md) · [`ExperienceExtractor`](ExperienceExtractor.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md) · [`ExperienceType`](ExperienceType.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L85`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ExperienceExtractor.ts#L85)

<!-- END GENERATED -->
