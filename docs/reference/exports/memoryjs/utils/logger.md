[MemoryJS Reference](../../index.md) / [utils](index.md) / logger

# logger

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** const · **Entry:** `.` · **Source:** [`src/utils/logger.ts:10`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/logger.ts#L10)

**Usage**

```ts
logger
```

Simple logging utility for the Memory MCP Server

## Import

```ts
import { logger } from '@danielsimonjr/memoryjs';
```

## Details

- Provides consistent log formatting with levels: debug, info, warn, error
- IMPORTANT: All log output goes to stderr to avoid interfering with JSON-RPC communication on stdout when running as an MCP server.

### TypeScript signatures

```ts
const logger: { debug: (msg: string, ...args: unknown[]) => void; info: (msg: string, ...args: unknown[]) => void; warn: (msg: string, ...args: unknown[]) => void; error: (msg: string, ...args: unknown[]) => void; }
```

## See Also

[`AcquireOptions`](AcquireOptions.md) · [`AddObservationInput`](AddObservationInput.md) · [`AddObservationInputSchema`](AddObservationInputSchema.md) · [`AddObservationsInputSchema`](AddObservationsInputSchema.md) · [`addToSetBucket`](addToSetBucket.md) · [`addUniqueTags`](addUniqueTags.md)

## Reference

- [Public API index](../../../API.md)
- [utils category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/utils/logger.ts#L10`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/utils/logger.ts#L10)

<!-- END GENERATED -->
