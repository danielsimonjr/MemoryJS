[MemoryJS Reference](../../index.md) / [agent](index.md) / RelevanceOptions

# RelevanceOptions

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/agent/AgentReflectionManager.ts:99`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentReflectionManager.ts#L99)

**Usage**

```ts
interface RelevanceOptions
```

Options for `getRelevantForSession`: evidence names to match, a confidence floor and a result limit.

## Import

```ts
import type { RelevanceOptions } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
interface RelevanceOptions
```

## Public Members

<a id="member-sessionentitynames"></a>
- `sessionEntityNames?: string[]` — Entity names from the session whose evidence overlap should be considered. When omitted, only `sourceSessionId` matches return.
<a id="member-minconfidence"></a>
- `minConfidence?: number` — *Unverified: no doc comment*
<a id="member-limit"></a>
- `limit?: number` — *Unverified: no doc comment*

## See Also

[`AgentReflectionManager`](AgentReflectionManager.md) · [`ArchiveReflectionResult`](ArchiveReflectionResult.md) · [`ListReflectionsOptions`](ListReflectionsOptions.md) · [`ReflectionEntityOptions`](ReflectionEntityOptions.md) · [`ReflectionInput`](ReflectionInput.md) · [`ReflectionMemoryManager`](ReflectionMemoryManager.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentReflectionManager.ts#L99`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/AgentReflectionManager.ts#L99)

<!-- END GENERATED -->
