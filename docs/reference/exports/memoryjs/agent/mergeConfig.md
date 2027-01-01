[MemoryJS Reference](../../index.md) / [agent](index.md) / mergeConfig

# mergeConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** function · **Entry:** `.` · **Source:** [`src/agent/AgentMemoryConfig.ts:145`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryConfig.ts#L145)

**Usage**

```ts
mergeConfig(userConfig, envConfig)
```

Merge user config with env config, removing undefined values.

## Import

```ts
import { mergeConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
function mergeConfig(userConfig: AgentMemoryConfig, envConfig: AgentMemoryConfig): AgentMemoryConfig
```

## See Also

[`AgentMemoryConfig`](AgentMemoryConfig.md) · [`loadConfigFromEnv`](loadConfigFromEnv.md) · [`validateConfig`](validateConfig.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/AgentMemoryConfig.ts#L145`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/AgentMemoryConfig.ts#L145)

<!-- END GENERATED -->
