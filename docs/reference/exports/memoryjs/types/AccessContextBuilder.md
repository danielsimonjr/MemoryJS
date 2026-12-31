[MemoryJS Reference](../../index.md) / [types](index.md) / AccessContextBuilder

# AccessContextBuilder

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/types/agent-memory.ts:772`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L772)

**Usage**

```ts
new AccessContextBuilder()
```

Builder for constructing AccessContext objects.

## Import

```ts
import { AccessContextBuilder } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class AccessContextBuilder
new AccessContextBuilder(): AccessContextBuilder
```

## Public Members

<a id="member-forsession"></a>
- `forSession(sessionId: string): AccessContextBuilder` — *Unverified: no doc comment*
<a id="member-fortask"></a>
- `forTask(taskId: string): AccessContextBuilder` — *Unverified: no doc comment*
<a id="member-withquery"></a>
- `withQuery(queryContext: string): AccessContextBuilder` — *Unverified: no doc comment*
<a id="member-viasearch"></a>
- `viaSearch(): AccessContextBuilder` — *Unverified: no doc comment*
<a id="member-viadirect"></a>
- `viaDirect(): AccessContextBuilder` — *Unverified: no doc comment*
<a id="member-viatraversal"></a>
- `viaTraversal(): AccessContextBuilder` — *Unverified: no doc comment*
<a id="member-build"></a>
- `build(): AccessContext` — *Unverified: no doc comment*

## Examples

**In[1]:=**
```ts
const ctx = new AccessContextBuilder()
  .forSession('session_123')
  .withQuery('budget hotels')
  .viaSearch()
  .build();
```
*Not executed during generation.*

## See Also

[`AccessContext`](AccessContext.md) · [`AccessPattern`](AccessPattern.md) · [`AdaptiveReductionResult`](AdaptiveReductionResult.md) · [`AgentEntity`](AgentEntity.md) · [`AgentObservation`](AgentObservation.md) · [`AgentRole`](AgentRole.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/agent-memory.ts#L772`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/types/agent-memory.ts#L772)

<!-- END GENERATED -->
