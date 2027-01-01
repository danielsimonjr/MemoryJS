[MemoryJS Reference](../../index.md) / [agent](index.md) / ConflictResolver

# ConflictResolver

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ConflictResolver.ts:55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConflictResolver.ts#L55)

**Usage**

```ts
new ConflictResolver(config?)
```

Resolves conflicts between memories from different agents.

## Import

```ts
import { ConflictResolver } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class ConflictResolver
new ConflictResolver(config?: ConflictResolverConfig): ConflictResolver
```

## Public Members

<a id="member-detectconflicts"></a>
- `detectConflicts(memories: AgentEntity[]): ConflictInfo[]` — Detect conflicts between memories. Compares memories from different agents and identifies contradictions based on observation similarity and negation patterns.
<a id="member-resolveconflict"></a>
- `resolveConflict(conflict: ConflictInfo, memories: AgentEntity[], agents: Map<string, AgentMetadata>, strategy?: ConflictStrategy): ResolutionResult` — Resolve a conflict using the specified strategy.
<a id="member-getconfig"></a>
- `getConfig(): Readonly<Required<ConflictResolverConfig>>` — Get current configuration.

## Examples

**In[1]:=**
```ts
const resolver = new ConflictResolver();
const conflicts = resolver.detectConflicts(memories);
const resolved = resolver.resolveConflict(conflictInfo, memories, agentMetadata, 'trusted_agent');
```
*Not executed during generation.*

## See Also

[`ConflictResolverConfig`](ConflictResolverConfig.md) · [`ResolutionResult`](ResolutionResult.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ConflictResolver.ts#L55`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/ConflictResolver.ts#L55)

<!-- END GENERATED -->
