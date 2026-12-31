[MemoryJS Reference](../../index.md) / [types](index.md) / EmbeddingConfig

# EmbeddingConfig

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** interface · **Entry:** `.` · **Source:** [`src/types/types.ts:1814`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1814)

**Usage**

```ts
interface EmbeddingConfig
```

Phase 4 Sprint 10: Configuration for embedding services.

## Import

```ts
import type { EmbeddingConfig } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
interface EmbeddingConfig
```

## Public Members

<a id="member-provider"></a>
- `provider: "llamacpp" | "local" | "none" | "openai"` — Embedding provider: 'openai', 'local', 'llamacpp', or 'none'
<a id="member-apikey"></a>
- `apiKey?: string` — API key for OpenAI (required when provider is 'openai')
<a id="member-model"></a>
- `model?: string` — Optional model override
<a id="member-baseurl"></a>
- `baseUrl?: string` — Base URL of a local llama-server (used when provider is 'llamacpp'). Defaults to http://127.0.0.1:8080, llama.cpp's conventional port.
<a id="member-allowedhosts"></a>
- `allowedHosts?: string[]` — Additional hostnames allowed for llama.cpp requests. Loopback hosts are always allowed; remote hosts require explicit opt-in.
<a id="member-requesttimeoutms"></a>
- `requestTimeoutMs?: number` — llama.cpp request timeout in milliseconds.
<a id="member-autoindex"></a>
- `autoIndex?: boolean` — Whether to auto-index entities on creation

## See Also

[`ArchiveResultExtended`](ArchiveResultExtended.md) · [`AutoSearchResult`](AutoSearchResult.md) · [`BackupInfoExtended`](BackupInfoExtended.md) · [`BackupMetadataExtended`](BackupMetadataExtended.md) · [`BackupOptions`](BackupOptions.md) · [`BackupResult`](BackupResult.md)

## Reference

- [Public API index](../../../API.md)
- [types category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/types/types.ts#L1814`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/types/types.ts#L1814)

<!-- END GENERATED -->
