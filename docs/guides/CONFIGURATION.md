# MemoryJS Configuration Reference

> **Code samples.** Samples assume `const ctx = new ManagerContext('./memory.jsonl')` and the placeholders `graph: KnowledgeGraph` (from `await ctx.storage.loadGraph()`), `entities: Entity[]` and `storage: IGraphStorage`. Every other name in a sample is imported or declared in it.

**Changes by release**: see the [CHANGELOG](../../CHANGELOG.md).

Complete reference for all configuration options, environment variables, and customization settings.

> **Note:** the most current and complete env-var reference now lives in
> [CLAUDE.md § Environment Variables](../../CLAUDE.md#environment-variables).
> Sections below cover the original v1.1 surface; many additional knobs
> shipped through v1.14.0 — agent memory (decay/salience/context-window),
> governance, freshness, role profiles, entropy filter, consolidation
> scheduler, cognitive load, default visibility, Memory Engine knobs,
> PRD decay extensions, Memory Backend selector, RBAC (code-configured; no env vars), audit
> attribution, validation-on-store, and (v2.9.0) graph-connectivity
> signals for hybrid search/salience/decay. See CLAUDE.md for the ~50
> full set.

---

## Table of Contents

1. [Quick Start Configuration](#quick-start-configuration)
2. [Environment Variables](#environment-variables)
3. [Storage Configuration](#storage-configuration)
4. [Search Configuration](#search-configuration)
5. [Embedding Configuration](#embedding-configuration)
6. [Cache Configuration](#cache-configuration)
7. [Performance Limits](#performance-limits)
8. [File Paths](#file-paths)
9. [Validation Settings](#validation-settings)
10. [Logging Configuration](#logging-configuration)
11. [Worker Pool Configuration](#worker-pool-configuration)
12. [Compression Settings](#compression-settings)
13. [Configuration Examples](#configuration-examples)

---

## Quick Start Configuration

### Minimal Setup

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';

// Defaults: JSONL storage, no semantic search
const ctx = new ManagerContext('./memory.jsonl');
```

### Full Configuration

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';

// Set environment before initialization
process.env.MEMORY_STORAGE_TYPE = 'sqlite';
process.env.EMBEDDING_PROVIDER = 'openai';
process.env.OPENAI_API_KEY = 'sk-...';

const ctx = new ManagerContext('./memory.db');
```

---

## Environment Variables

### Storage Variables

| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_STORAGE_TYPE` | `jsonl`, `sqlite` | `jsonl` | Storage backend type |
| `MEMORY_SQLITE_AUTO_INDEX` | `true`, `1` (deprecated) | `false` | **Deprecated, no effect** on query plans. Constructing a `SQLiteStorage` with it set logs a warning. Full indexes already cover the hot filters; scheduled for removal in v5 (DES-9) |

### Embedding Variables

| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_EMBEDDING_PROVIDER` | `openai`, `local`, `llamacpp`, `none` | `local` | Embedding service provider |
| `MEMORY_OPENAI_API_KEY` | API key string | - | OpenAI API key (required for the `openai` provider) |
| `MEMORY_EMBEDDING_MODEL` | Model name | provider default | Model override for the embedding service |
| `MEMORY_EMBEDDING_BASE_URL` | URL | service default | Base URL of the llama-server (`llamacpp` provider) |
| `MEMORY_LLAMACPP_ALLOWED_HOSTS` | Comma-separated hosts | - | Non-loopback hosts that the `llamacpp` provider can call |
| `MEMORY_LLAMACPP_TIMEOUT_MS` | Number > 0 | service default | Request timeout of the `llamacpp` provider |
| `MEMORY_AUTO_INDEX_EMBEDDINGS` | `true`, `false` | `false` | Embed entities when they are created |

The `local` provider runs the `Xenova/all-MiniLM-L6-v2` model (384 dimensions, 8-bit weights) through Transformers.js. It needs the optional peer dependency `@huggingface/transformers`:

```bash
bun add @huggingface/transformers
```

The optional peer dependency `yaml` (>= 2.0.0) gives Recursa `SKILL.md` files full YAML front matter. Without it, a built-in subset parser is used:

```bash
bun add yaml
```

### Example .env File

```bash
# Storage
MEMORY_STORAGE_TYPE=sqlite

# Embeddings
MEMORY_EMBEDDING_PROVIDER=openai
MEMORY_OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxx
MEMORY_EMBEDDING_MODEL=text-embedding-3-small
```

---

## Storage Configuration

### JSONL Storage

Default human-readable storage format.

```typescript
import { ManagerContext, GraphStorage } from '@danielsimonjr/memoryjs';

// Automatic selection via file extension
const ctx = new ManagerContext('./data/memory.jsonl');

// Or explicit configuration
const storage = new GraphStorage('./data/memory.jsonl');
```

**File Structure**:
```
./data/
├── memory.jsonl              # Main graph data
├── memory-saved-searches.jsonl   # Saved searches
├── memory-tag-aliases.jsonl  # Tag aliases
└── .backups/                 # Backup directory
    └── backup-2024-01-15T10-30-00.jsonl.br
```

**JSONL Configuration**:
| Setting | Value | Description |
|---------|-------|-------------|
| Atomic writes | Enabled | Temp file, fsync, rename, directory fsync where supported |
| Windows rename blocked | Retry, then fail | `DurableReplaceError`; the previous file is never truncated |
| Write lock | Per storage instance | Batches and transactions hold it from read to save |
| Process model | Single process | The lock cannot coordinate a second process |
| Cache | In-memory | Full graph cached |
| Deep copy | Enabled | Prevents mutation |

**Single-process ownership:** open each JSONL file from one process only. Two processes that write the same file can lose each other's updates. Use SQLite when several processes need the same graph.

### SQLite Storage

High-performance storage with FTS5 search.

```typescript
import { ManagerContext, SQLiteStorage } from '@danielsimonjr/memoryjs';

// Automatic selection via file extension
const ctx = new ManagerContext('./data/memory.db');

// Or explicit configuration
const storage = new SQLiteStorage('./data/memory.db');
```

**File Structure**:
```
./data/
├── memory.db                 # SQLite database
├── memory.db-wal            # Write-ahead log
├── memory.db-shm            # Shared memory
├── memory-saved-searches.jsonl   # Saved searches (still JSONL)
└── memory-tag-aliases.jsonl  # Tag aliases (still JSONL)
```

**SQLite Configuration**:
| Setting | Value | Description |
|---------|-------|-------------|
| Journal mode | WAL | Write-ahead logging |
| Synchronous | NORMAL (override: `MEMORY_SQLITE_SYNCHRONOUS`) | Balance of safety/speed — see below (3.0.0, S3) |
| Busy timeout | 5000ms | Wait on a locked DB instead of failing `SQLITE_BUSY` immediately |
| Cache size | 64 MB | `-64000` pragma (negative = KiB) |
| Temp store | MEMORY | Temp tables/indices kept in RAM |
| FTS5 | Enabled | Full-text search |
| BM25 | Default ranking | Relevance scoring |

**`MEMORY_SQLITE_SYNCHRONOUS` durability tradeoff (3.0.0, S3):** `NORMAL` is the
canonical pairing with WAL mode — it fsyncs at checkpoint time rather than on
every commit (~2–10× commit throughput vs. the old default `FULL`). The
database can never be corrupted by this setting (WAL commits stay
crash-consistent); the exposure is that the most recent commit(s) since the
last checkpoint may be lost on **power loss / OS crash** (not on application
crash). Set `MEMORY_SQLITE_SYNCHRONOUS=FULL` to fsync every commit, or `OFF`
to trade all durability for speed (testing/ephemeral data only). Invalid
values fall back to `NORMAL`.

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_SQLITE_SYNCHRONOUS` | `FULL`, `NORMAL`, `OFF` | `NORMAL` |

### Storage Factory Configuration

```typescript
import { createStorage, createStorageFromPath } from '@danielsimonjr/memoryjs';

// Auto-detect from path
const storage1 = createStorageFromPath('./memory.jsonl');  // GraphStorage
const storage2 = createStorageFromPath('./memory.db');     // SQLiteStorage

// Explicit configuration
const storage3 = createStorage({
  type: 'sqlite',
  path: './memory.db'
});

const storage4 = createStorage({
  type: 'jsonl',
  path: './memory.jsonl'
});
```

---

## Search Configuration

### Search Limits

Defined in `src/utils/constants.ts`:

```typescript
export const SEARCH_LIMITS = {
  DEFAULT_LIMIT: 50,      // Default results per search
  MAX_LIMIT: 1000,        // Maximum results allowed
  MIN_QUERY_LENGTH: 1,    // Minimum query length
  MAX_QUERY_LENGTH: 500   // Maximum query length
};
```

### Query Limits

```typescript
export const QUERY_LIMITS = {
  MAX_BOOLEAN_DEPTH: 10,      // Max nesting in boolean queries
  MAX_BOOLEAN_TERMS: 50,      // Max terms in boolean query
  MAX_FUZZY_QUERY_LENGTH: 100 // Max fuzzy query length
};
```

### Semantic Search Limits

```typescript
export const SEMANTIC_SEARCH_LIMITS = {
  DEFAULT_LIMIT: 20,          // Default semantic results
  MAX_LIMIT: 100,             // Max semantic results
  MIN_SCORE: 0.0,             // Minimum similarity score
  DEFAULT_MIN_SCORE: 0.5      // Default minimum score
};
```

### Search Options

```typescript
interface SearchOptions {
  // Filtering
  tags?: string[];              // Filter by tags (any match)
  minImportance?: number;       // Minimum importance (0-10)
  maxImportance?: number;       // Maximum importance (0-10)
  entityType?: string;          // Filter by entity type
  createdAfter?: string;        // ISO date filter
  createdBefore?: string;       // ISO date filter
  modifiedAfter?: string;       // ISO date filter
  modifiedBefore?: string;      // ISO date filter

  // Pagination
  limit?: number;               // Max results (default: 50)
  offset?: number;              // Skip results
}
```

### Hybrid Search Configuration

```typescript
import { SymbolicFilters } from '@danielsimonjr/memoryjs';
interface HybridSearchOptions {
  weights?: {
    semantic?: number;   // Vector similarity weight (default: 0.4)
    lexical?: number;    // TF-IDF weight (default: 0.4)
    symbolic?: number;   // Metadata weight (default: 0.2)
  };
  filters?: SymbolicFilters;
  limit?: number;
  minScore?: number;
}
```

### Fuzzy Search Configuration

```typescript
interface FuzzySearchOptions {
  threshold?: number;   // Similarity threshold 0-1 (default: 0.7)
  tags?: string[];
  minImportance?: number;
  maxImportance?: number;
  limit?: number;
}

export const DEFAULT_FUZZY_THRESHOLD = 0.7;
```

### BM25 Configuration

```typescript
export const DEFAULT_BM25_CONFIG = {
  k1: 1.2,   // Term frequency saturation
  b: 0.75   // Document length normalization
};
```

---

## Embedding Configuration

### Provider Configuration

```typescript
import { createEmbeddingService } from '@danielsimonjr/memoryjs';

// OpenAI (production)
const openai = createEmbeddingService({
  provider: 'openai',
  apiKey: process.env.OPENAI_API_KEY,
  model: 'text-embedding-3-small',  // or 'text-embedding-3-large'
});

// Local (development/testing)
const local = createEmbeddingService({
  provider: 'local',
});

// Disabled (testing without embeddings)
const none = createEmbeddingService({
  provider: 'none',
});
```

### Embedding Defaults

```typescript
export const EMBEDDING_DEFAULTS = {
  DIMENSIONS: 1536,
  BATCH_SIZE: 100,
  MODEL: 'text-embedding-3-small',
  MAX_RETRIES: 3,
  RETRY_DELAY_MS: 1000
};
```

### OpenAI API Configuration

```typescript
export const OPENAI_API_CONFIG = {
  BASE_URL: 'https://api.openai.com/v1',
  TIMEOUT_MS: 30000,
  MAX_TOKENS_PER_REQUEST: 8191
};
```

### Vector Store Configuration

```typescript
import { createVectorStore, InMemoryVectorStore, SQLiteVectorStore } from '@danielsimonjr/memoryjs';
declare const sqliteStorage: import('@danielsimonjr/memoryjs/sqlite').SQLiteStorage;

// Select by storage type: 'jsonl' (in-memory) or 'sqlite'
const vectorStore = createVectorStore('sqlite', sqliteStorage, 'model-name');

// Explicit in-memory store
const inMemory = new InMemoryVectorStore();

// Explicit SQLite store (requires SQLiteStorage)
const sqliteVector = new SQLiteVectorStore(sqliteStorage, 'model-name');
await sqliteVector.initialize(); // load the stored vectors before the first search
```

### Embedding Cache Configuration

```typescript
import { EmbeddingCache, DEFAULT_EMBEDDING_CACHE_OPTIONS } from '@danielsimonjr/memoryjs';

// Default options
const defaults = {
  maxSize: 10000,           // Max cached embeddings
  ttlMs: 24 * 60 * 60 * 1000  // 24 hour TTL
};

// Custom cache
const cache = new EmbeddingCache({
  maxSize: 50000,
  ttlMs: 7 * 24 * 60 * 60 * 1000  // 7 days
});
```

---

## Cache Configuration

### Graph Cache

The graph cache is managed internally by storage classes.

```text
// GraphStorage cache behavior (internal sketch, not a public API)
class GraphStorageCacheSketch {
  private cachedGraph: KnowledgeGraph | null = null;

  async loadGraph(): Promise<KnowledgeGraph> {
    if (this.cachedGraph) {
      return structuredClone(this.cachedGraph);  // Deep copy
    }
    // Load from disk and cache
    return this.loadFromDisk();
  }

  async saveGraph(graph: KnowledgeGraph): Promise<void> {
    // Write to disk
    this.cachedGraph = null;  // Invalidate cache
  }

  invalidateCache(): void {
    this.cachedGraph = null;
  }
}
```

### Search Cache

```text
import { SearchCache, searchCaches, clearAllSearchCaches } from '@danielsimonjr/memoryjs';

// Cache is per-storage instance
const cache = searchCaches.get(storage);

// Get cache statistics
const stats = cache?.getStats();
// { hits: 150, misses: 50, size: 100 }

// Clear all caches
clearAllSearchCaches();
```

### Compressed Map

For memory-constrained environments. `CompressedMap` keeps the most recent keys
uncompressed and zlib-compresses colder entries. (`CompressedCache` is
`@deprecated`, has no `src/` consumer, and is scheduled for removal in v5; use
`CompressedMap` instead.)

```typescript
import { CompressedMap, type Entity } from '@danielsimonjr/memoryjs';
declare const entity: import('@danielsimonjr/memoryjs').Entity;

const cache = new CompressedMap<string, Entity>({
  hotThreshold: 1000       // Recent unique keys kept uncompressed (default 1000)
});

cache.set('key', entity);
const retrieved = cache.get('key');

const { hotCount, coldCount, coldBytes } = cache.stats();
```

---

## Performance Limits

### Graph Limits

```typescript
export const GRAPH_LIMITS = {
  MAX_ENTITIES: 100000,        // Soft limit for entities
  MAX_RELATIONS: 500000,       // Soft limit for relations
  MAX_OBSERVATIONS_PER_ENTITY: 1000,
  MAX_TAGS_PER_ENTITY: 50,
  MAX_ENTITY_NAME_LENGTH: 500,
  MAX_OBSERVATION_LENGTH: 5000,
  MAX_BATCH_SIZE: 1000         // Max entities per batch
};
```

### Importance Range

```typescript
export const IMPORTANCE_RANGE = {
  MIN: 0,
  MAX: 10,
  DEFAULT: 5
};
```

### Streaming Configuration

```typescript
export const STREAMING_CONFIG = {
  DEFAULT_CHUNK_SIZE: 100,     // Entities per chunk
  MAX_CHUNK_SIZE: 1000,
  FLUSH_INTERVAL_MS: 1000      // Flush interval for streams
};
```

---

## File Paths

### Default Paths

```typescript
export const DEFAULT_BASE_DIR = './memory';

export const FILE_EXTENSIONS = {
  JSONL: '.jsonl',
  SQLITE: '.db',
  COMPRESSED: '.br'
};

export const FILE_SUFFIXES = {
  SAVED_SEARCHES: '-saved-searches',
  TAG_ALIASES: '-tag-aliases',
  BACKUP: '-backup'
};

export const DEFAULT_FILE_NAMES = {
  MEMORY: 'memory',
  SAVED_SEARCHES: 'memory-saved-searches.jsonl',
  TAG_ALIASES: 'memory-tag-aliases.jsonl'
};
```

### Path Utilities

```text
import { validateFilePath, ensureMemoryFilePath, defaultMemoryPath } from '@danielsimonjr/memoryjs';

// Get default path
const path = defaultMemoryPath;  // './memory/memory.jsonl'

// Ensure path exists
const fullPath = await ensureMemoryFilePath('./data');
// Creates directory if needed, returns './data/memory.jsonl'

// Validate path (security)
validateFilePath('./data/memory.jsonl', './data');  // OK
validateFilePath('../etc/passwd', './data');        // Throws SecurityError
```

---

## Validation Settings

### Entity Validation

```typescript
import { EntitySchema, CreateEntitySchema } from '@danielsimonjr/memoryjs';

// Entity schema rules
const entityRules = {
  name: {
    type: 'string',
    minLength: 1,
    maxLength: 500,
    trim: true
  },
  entityType: {
    type: 'string',
    minLength: 1,
    maxLength: 100,
    trim: true
  },
  observations: {
    type: 'array',
    items: { type: 'string', minLength: 1, maxLength: 5000 },
    maxItems: 1000
  },
  tags: {
    type: 'array',
    items: { type: 'string', minLength: 1, maxLength: 100 },
    maxItems: 50,
    transform: 'lowercase'
  },
  importance: {
    type: 'number',
    minimum: 0,
    maximum: 10,
    integer: true
  }
};
```

### Custom Validation

`validateWithSchema`, `validateSafe` and `validateArrayWithSchema` accept any object that has a
Zod-style `safeParse` method (the type is `SafeParseSchema<T>`). This includes the schemas that
MemoryJS exports, a schema of the `zod` package, and a schema that you write by hand. The package
root does not export a schema builder. Use your own schema library or a hand-written object.

```typescript
import {
  validateWithSchema,
  validateSafe,
  validateArrayWithSchema,
  EntitySchema,
  type SafeParseSchema,
} from '@danielsimonjr/memoryjs';

declare const input: unknown;

// A schema that you own: any object with a Zod-style `safeParse` method.
const positiveInteger: SafeParseSchema<number> = {
  safeParse: (data) =>
    typeof data === 'number' && Number.isInteger(data) && data > 0
      ? { success: true, data }
      : { success: false, error: { issues: [{ path: [], message: 'Must be a positive integer' }] } },
};

// Strict validation (throws ValidationError on error)
const count = validateWithSchema(input, positiveInteger);

// Safe validation (returns a result object)
const result = validateSafe(input, EntitySchema);
if (!result.success) {
  console.error(result.errors);
}

// Array validation (throws ValidationError and names the index of each rejected item)
const counts = validateArrayWithSchema([1, 2, 3], positiveInteger);
```

---

## Logging Configuration

### Logger Configuration

```typescript
import { logger } from '@danielsimonjr/memoryjs';

// Logger is a simple console wrapper
// Levels: debug, info, warn, error

logger.debug('Debug message');
logger.info('Info message');
logger.warn('Warning message');
logger.error('Error message');
```

### Custom Logging

```typescript
import { logger } from '@danielsimonjr/memoryjs';

// Replace the logger with your own
declare const myLoggingService: { log(level: string, args: unknown[]): void };

// Wrap the info method
const originalInfo = logger.info.bind(logger);
logger.info = (msg: string, ...args: unknown[]) => {
  myLoggingService.log('info', [msg, ...args]);
  originalInfo(msg, ...args);
};
```

### Log Prefixes

```typescript
export const LOG_PREFIXES = {
  ENTITY: '[Entity]',
  RELATION: '[Relation]',
  SEARCH: '[Search]',
  STORAGE: '[Storage]',
  IO: '[IO]',
  CACHE: '[Cache]'
};
```

---

## Worker Pool Configuration

### Worker Pool Settings

```typescript
import { getWorkerPoolManager } from '@danielsimonjr/memoryjs';

// Get the shared pool instance (the constructor is private)
const pool = getWorkerPoolManager();

// Pool statistics are read through the pool instance
// (see the WorkerPoolManager section of API.md for the available methods)
```

### Parallel Processing Configuration

```typescript
import { parallelMap, parallelFilter } from '@danielsimonjr/memoryjs';

declare const items: number[];
declare function processItem(n: number): number;
declare function asyncPredicate(n: number): boolean;

// Parallel map: the third argument is the chunk size
const results = await parallelMap(items, processItem, 4);

// Parallel filter: the third argument is the chunk size
const filtered = await parallelFilter(items, asyncPredicate, 4);
```

---

## Compression Settings

### Compression Configuration

```typescript
export const COMPRESSION_CONFIG = {
  ENABLED: true,
  ALGORITHM: 'brotli',
  QUALITY: 6,              // 1-11 (higher = better compression, slower)
  MIN_SIZE: 1024,          // Min bytes to compress
  EXTENSION: '.br'
};

export type CompressionQuality = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11;
```

### Compression Utilities

```typescript
import { compress, decompress, compressFile, decompressFile } from '@danielsimonjr/memoryjs';

declare const data: Buffer;

// Compress data
const result = await compress(data, { quality: 6 });
const compressed = result.compressed;

// Decompress data
const original = await decompress(compressed);

// Compress file
await compressFile('./large-export.json', './large-export.json.br');

// Decompress file
await decompressFile('./large-export.json.br', './large-export.json');
```

**Decompression-bomb cap (3.0.0, Sec8):** `decompress()`/`decompressFile()`
and the Brotli/zlib adapters now pass a `maxOutputLength` so a crafted small
`.br` payload cannot expand to exhaust memory. Precedence: explicit
`{ maxOutputLength }` option > `MEMORY_MAX_DECOMPRESSED_BYTES` env var (bytes,
positive integer) > 256 MB default. Exceeding the cap throws rather than
silently truncating.

```typescript
import { decompress } from '@danielsimonjr/memoryjs';
declare const compressed: Buffer;
// Raise the cap for a known-large, trusted payload
const original = await decompress(compressed, { maxOutputLength: 512 * 1024 * 1024 });
```

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_MAX_DECOMPRESSED_BYTES` | Positive integer (bytes) | `268435456` (256 MB) |

### Backup Compression

```typescript
// Create compressed backup
const backup = await ctx.ioManager.createBackup({
  compress: true,          // Enable compression
  description: 'Pre-migration backup'
});

// List backups (shows compression status)
const backups = await ctx.ioManager.listBackups();
// [{ id: '...', compressed: true, size: 1234, ... }]
```

---

## Configuration Examples

### Development Configuration

```env
// .env.development
MEMORY_STORAGE_TYPE=jsonl
EMBEDDING_PROVIDER=mock

// app.ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext('./dev-memory.jsonl');
```

### Production Configuration

```env
// .env.production
MEMORY_STORAGE_TYPE=sqlite
EMBEDDING_PROVIDER=openai
OPENAI_API_KEY=sk-prod-xxxx
OPENAI_EMBEDDING_MODEL=text-embedding-3-large

// app.ts
import { ManagerContext } from '@danielsimonjr/memoryjs';

const ctx = new ManagerContext('/var/data/memory/production.db');
```

### High-Performance Configuration

```typescript
import { ManagerContext, getWorkerPoolManager } from '@danielsimonjr/memoryjs';

// Configure worker pool for heavy parallel processing: see the WorkerPoolManager
// section of API.md. Pool sizing is set through the environment before first use.
const pool = getWorkerPoolManager();

// Use SQLite for better query performance (read at startup)
process.env.MEMORY_STORAGE_TYPE = 'sqlite';

const ctx = new ManagerContext('/fast-ssd/memory.db');
```

### Memory-Constrained Configuration

```typescript
import { ManagerContext, CompressedMap, type Entity } from '@danielsimonjr/memoryjs';

// Use JSONL with aggressive cache limits
const ctx = new ManagerContext('./memory.jsonl');

// Keep fewer entries uncompressed for large datasets
const cache = new CompressedMap<string, Entity>({
  hotThreshold: 500
});
```

### Testing Configuration

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';
import { mkdtempSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { join } from 'path';
import { afterAll } from 'vitest';

// Create temporary directory for tests
const testDir = mkdtempSync(join(tmpdir(), 'memoryjs-test-'));
const ctx = new ManagerContext(join(testDir, 'test.jsonl'));

// Cleanup after tests
afterAll(() => {
  rmSync(testDir, { recursive: true });
});
```

### Multi-Environment Configuration

```typescript
import { ManagerContext } from '@danielsimonjr/memoryjs';

// config.ts
interface MemoryConfig {
  storagePath: string;
  storageType: 'jsonl' | 'sqlite';
  embeddingProvider: 'openai' | 'local' | 'none';
}

function getConfig(): MemoryConfig {
  const env = process.env.NODE_ENV || 'development';

  const configs: Record<string, MemoryConfig> = {
    development: {
      storagePath: './dev-memory.jsonl',
      storageType: 'jsonl',
      embeddingProvider: 'none'
    },
    staging: {
      storagePath: '/var/data/staging.db',
      storageType: 'sqlite',
      embeddingProvider: 'local'
    },
    production: {
      storagePath: '/var/data/production.db',
      storageType: 'sqlite',
      embeddingProvider: 'openai'
    }
  };

  return configs[env] || configs.development;
}

// Usage
const config = getConfig();
process.env.MEMORY_STORAGE_TYPE = config.storageType;
process.env.EMBEDDING_PROVIDER = config.embeddingProvider;
const ctxFromConfig = new ManagerContext(config.storagePath);
```

---

## Complete Environment Variable Reference (v1.6 → v2.9.0)

The original sections above cover the v1.1-era variables. Below is the
complete current set. Defaults shown in parens; **bold** values are
opt-in / require explicit configuration.

### Storage + backend

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_STORAGE_TYPE` | `jsonl`, `sqlite` | `jsonl` |
| `MEMORY_FILE_PATH` | path | (per `ManagerContext` ctor) |
| `MEMORY_CLOSE_TIMEOUT_MS` | Strict decimal integer ≥ 0 (ms); other text (for example `1e3`) gives the default; clamped to 2^31 - 1 | `30000`. Default bound of `ManagerContext.closeAsync()`: at the bound it logs each pending step by name, starts the storage close and resolves. The `timeoutMs` option wins |
| `MEMORY_BACKEND` | `sqlite`, `in-memory` | `sqlite` |
| `MEMORY_SQLITE_SYNCHRONOUS` | `FULL`, `NORMAL`, `OFF` | `NORMAL` (3.0.0, S3 — see [SQLite Storage](#sqlite-storage)) |

### Embedding / semantic search

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_EMBEDDING_PROVIDER` | `openai`, `local`, `llamacpp`, `none` | `local` |
| `MEMORY_OPENAI_API_KEY` | API key string | — |
| `MEMORY_EMBEDDING_MODEL` | model name override | — |
| `MEMORY_AUTO_INDEX_EMBEDDINGS` | `true`, `false` | `false` |

### Decay engine (legacy memoryjs scale [0, 10])

| Variable | Default |
|----------|---------|
| `MEMORY_AUTO_DECAY` | `false` |
| `MEMORY_DECAY_HALF_LIFE_HOURS` | `168` |
| `MEMORY_DECAY_MIN_IMPORTANCE` | `0.1` |
| `MEMORY_DECAY_INTERVAL_MS` | `3600000` |
| `MEMORY_AUTO_FORGET` | `false` |
| `MEMORY_FORGET_THRESHOLD` | `0.05` |

### Decay engine (PRD scale [1.0, 3.0]; v1.12)

| Variable | Default |
|----------|---------|
| `MEMORY_PRD_DECAY_RATE` | auto-derived from `MEMORY_DECAY_HALF_LIFE_HOURS` via `ln(2) / (h × 3600)` |
| `MEMORY_PRD_FRESHNESS_COEFFICIENT` | `0.01` |
| `MEMORY_PRD_RELEVANCE_WEIGHT` | `0.35` |
| `MEMORY_PRD_MIN_IMPORTANCE_THRESHOLD` | `0.1` |

### Salience weights (must sum to ~1.0)

| Variable | Default |
|----------|---------|
| `MEMORY_SALIENCE_IMPORTANCE_WEIGHT` | `0.25` |
| `MEMORY_SALIENCE_RECENCY_WEIGHT` | `0.25` |
| `MEMORY_SALIENCE_FREQUENCY_WEIGHT` | `0.2` |
| `MEMORY_SALIENCE_CONTEXT_WEIGHT` | `0.2` |
| `MEMORY_SALIENCE_NOVELTY_WEIGHT` | `0.1` |

### Context window

| Variable | Default |
|----------|---------|
| `MEMORY_CONTEXT_MAX_TOKENS` | `4000` |
| `MEMORY_CONTEXT_TOKEN_MULTIPLIER` | `1.3` |
| `MEMORY_CONTEXT_RESERVE_BUFFER` | `100` |
| `MEMORY_CONTEXT_HYBRID_RANKING` | `false` |

### Query logging

| Variable | Default |
|----------|---------|
| `MEMORY_QUERY_LOGGING` | `false` |
| `MEMORY_QUERY_LOG_FILE` | — |
| `MEMORY_QUERY_LOG_LEVEL` | `info` |

### Governance + freshness (v1.6; enforcement wiring 3.0.0, Sec1)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_GOVERNANCE_ENABLED` | `'true'` (strict literal — `'1'`/`'yes'`/`'TRUE'` are silently ignored) | unset = not enforced |
| `MEMORY_AUDIT_LOG_FILE` | path | `<basename>-audit.jsonl` sidecar |
| `MEMORY_FRESHNESS_TTL_DEFAULT_HOURS` | Number | `168`. Listed by `memory diag` only; not read by `FreshnessManager`, whose half-life is a `FreshnessManagerConfig` constructor option (default 168) |
| `MEMORY_MAX_DECOMPRESSED_BYTES` | Positive integer (bytes) | `268435456` (256 MB) — decompression-bomb cap (3.0.0, Sec8) |

**`MEMORY_GOVERNANCE_ENABLED` now actually enforces (3.0.0, Sec1).**
Before this release the env var was read nowhere in `src/` — setting it did
nothing, and `ctx.governanceManager` had no getter, so an operator who set
this var and a policy believed writes were being checked when they weren't.
Now, when the flag is the strict literal `'true'` (read once, at first
`ctx.entityManager` access), `ManagerContext` wires `ctx.governanceManager`'s
policy + audit log into every `EntityManager` mutation (`createEntities`,
`updateEntity`, `batchUpdate`, `deleteEntities`, `renameEntity`): a denied
policy check throws `GovernanceError`, and every allowed mutation appends a
committed entry to the (now hash-chained, see
[SECURITY_GUIDE.md](./SECURITY_GUIDE.md)) audit log. With the flag unset,
`ctx.governanceManager` is still constructible and usable manually
(`withTransaction`/`rollback`), but plain `EntityManager` writes bypass it —
zero overhead, matching behavior before 3.0.0.

```typescript
import { ManagerContext, type Entity } from '@danielsimonjr/memoryjs';

process.env.MEMORY_GOVERNANCE_ENABLED = 'true';
const ctx = new ManagerContext('./memory.jsonl');
ctx.governanceManager.setPolicy({
  canDelete: (entity: Entity) => entity.importance === undefined || entity.importance < 8,
});
await ctx.entityManager.deleteEntities(['critical-record']); // throws GovernanceError
```

### Role profiles + advanced agent (v1.7)

Note: `MEMORY_AGENT_ROLE` is reserved and not read by the library. Use `getRoleProfile(role)` in code.
`MEMORY_HEURISTIC_AUTO_EXTRACT` is not read either: heuristic extraction is configured through the
`HeuristicExtractionStage` constructor. Invalid numeric values below log one warning per process.

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_ENTROPY_FILTER_ENABLED` | `true`, `false` (loose: case-insensitive) | `false` |
| `MEMORY_ENTROPY_THRESHOLD` | number ≥ 0, in bits (Shannon entropy) | `1.5`. Used only when `MEMORY_ENTROPY_FILTER_ENABLED=true`; passed as `WorkingMemoryConfig.entropyFilter.minEntropy` |
| `MEMORY_CONSOLIDATION_SCHEDULER_ENABLED` | `true`, `false` | `false`. Alias of `MEMORY_AUTO_CONSOLIDATION`; either one set to `true` enables `ctx.consolidationScheduler`, and a `false` never overrides a `true`. Read once at first access (on or off is cached); restart to change |
| `MEMORY_CONSOLIDATION_INTERVAL_MS` | number | `3600000` |
| `MEMORY_COGNITIVE_LOAD_MAX` | number 0–1 | `0.7`. Default `loadThreshold` of a standalone `CognitiveLoadAnalyzer` (code config wins); `ContextWindowManager` does not use the analyzer |
| `MEMORY_DEFAULT_VISIBILITY` | `private`, `team`, `org`, `shared`, `public` | `private`. An invalid value logs one warning per process and uses `private` |

### Graph-connectivity signals (v2.9.0 — knowledge-graph-as-core convergence)

All default to `0` = off with behavior identical to before they existed
(scores are bit-identical to prior behavior until enabled). See
`docs/architecture/KNOWLEDGE_GRAPH_CORE_FEASIBILITY.md` for the design
rationale.

| Variable | Values | Default | Description |
|----------|--------|---------|-------------|
| `MEMORY_HYBRID_GRAPH_WEIGHT` | Number (0–1) | `0` | Weight of the `graph` channel (normalized PageRank via `GraphRankPrior`) in `HybridScorer`/`ctx.hybridSearchManager`. When 0, the prior is never constructed. |
| `MEMORY_RANKED_GRAPH_BOOST` | Number ≥ 0 | `0` | `RankedSearch` post-scoring boost: `score × (1 + boost × normalizedPageRank)`, applied via `setGraphPrior()`. |
| `MEMORY_SALIENCE_CONNECTIVITY_WEIGHT` | Number (0–1) | `0` | Adds `components.connectivityBoost` (normalized entity degree) to `SalienceEngine`'s weighted sum; other weights are not renormalized. `AgentMemoryConfig` equivalent: `AGENT_MEMORY_SALIENCE_CONNECTIVITY_WEIGHT`. |
| `MEMORY_DECAY_CONNECTIVITY_PROTECTION` | Number (0–1) | `0` | Legacy `DecayEngine.calculateEffectiveImportance` path only: well-connected entities decay slower (`effectiveDecayFactor = decayFactor + (1 − decayFactor) × protection × normalizedDegree`). Requires a degree snapshot (refreshed by batch decay ops or `DecayEngine.refreshConnectivitySnapshot()`). Does not affect `calculatePrdEffectiveImportance`. `AgentMemoryConfig` equivalent: `AGENT_MEMORY_DECAY_CONNECTIVITY_PROTECTION`. |

### Memory Engine (v1.11)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_ENGINE_JACCARD_THRESHOLD` | 0–1 | `0.72` |
| `MEMORY_ENGINE_PREFIX_OVERLAP` | 0–1 | `0.5` |
| `MEMORY_ENGINE_DEDUP_SCAN_WINDOW` | int | `200` |
| `MEMORY_ENGINE_MAX_TURNS_PER_SESSION` | int | `1000` |
| `MEMORY_ENGINE_SEMANTIC_DEDUP` | `true`, `false` | `false` |
| `MEMORY_ENGINE_SEMANTIC_THRESHOLD` | 0–1 | `0.92` |
| `MEMORY_ENGINE_RECENT_TURNS` | int | `10` |
| `MEMORY_ENGINE_LENGTH_WEIGHT` | 0–1 | `0.3` |
| `MEMORY_ENGINE_KEYWORD_WEIGHT` | 0–1 | `0.4` |
| `MEMORY_ENGINE_OVERLAP_WEIGHT` | 0–1 | `0.3` |

### Search and observation-write toggles

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_FUZZY_BLOOM_PRESCREEN` | `'true'` (strict literal — `'1'`/`'yes'`/`'TRUE'` are ignored) | unset = off. Constructs and attaches `ctx.bloomPreScreener`. Exact fuzzy recall remains the default: attachment alone does not reject candidates or build the filter. Call `ctx.searchManager.fuzzySearcher.setApproximatePrefilter(true)` to explicitly accept recall loss; then the filter is built lazily and cleared on entity events. In approximate mode a typo such as `Alise` can miss `Alice` when another entity contains the literal token. Call `setApproximatePrefilter(false)` to restore exact mode. Direct `FuzzySearch` construction also accepts `approximatePrefilter: true` for Bloom and n-gram heuristics. |
| `MEMORY_AUTO_LINK` | `'true'` (strict literal) | unset = off. Observation writes auto-link detected entity mentions into relations. Takes effect only after `ctx.autoLinker` has been accessed once (lazy getter that wires `AutoLinker` into `ObservationManager`). A per-call `autoLink` option overrides it. |
| `MEMORY_OBSERVATION_DEDUP` | `'true'` (strict literal) | unset = off. Enables observation de-duplication on writes with the default dedup options, unless the call passes an explicit `dedup` option. |

### Harness support (Recursa RS-7)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_INTERACTION_LOG_INLINE_BYTES` | Strict positive decimal integer | `16384`. Largest `InteractionLog` record content kept inline; larger content spills to a blob under `<basename>-interactions-blobs/`. Invalid values (`0`, `-5`, `abc`, `1e3`) are ignored and the default applies. The `maxInlineBytes` constructor option overrides it. |

### Learning loop (Recursa RS-21)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_LEARNING_LEAF_THRESHOLD` | Strict decimal integer ≥ 0 | `20`. `ctx.learningLoop` uses the recursive learner when a run has more tasks than this (or when `split` is set and there is more than one task); the value is also the child leaf threshold. Read on every `learn` / `start`. `opts.leafThreshold` overrides it; invalid values (`3.5`, `-1`, `abc`) fall back to the default. |

### Memory Validator (v1.13 → η.5.5)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_VALIDATE_ON_STORE` | `true`, `false` | `false` |

### Multi-agent collaboration (η.5.5)

Note: `MEMORY_AUDIT_ATTRIBUTION_REQUIRED` is not read by the library. `CollaborationAuditEnforcer` takes `mode: 'strict' | 'lenient'` as a constructor option, and `ManagerContext` does not construct it.

### Learning concurrency (Recursa)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_LEARNING_CONCURRENCY` | Strict integer ≥ 1 | `4`. Child leaf-run concurrency in `createInProcessLearnHandler`; invalid values fall back to `4` |

### Storage, cache, and index (Phases 7–11)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_SQLITE_READ_POOL_SIZE` | Integer ≥ 1 | `4`. Set `0` or `1` to route reads through the writer connection |
| `MEMORY_SQLITE_DRIVER` | `node` | unset. Accepted for compatibility; `node:sqlite` is the only driver, so any value selects it |
| `MEMORY_INDEX_COALESCE_MS` | Integer ≥ 0 | `50`. TF-IDF event-sync coalescing window; `0` applies each change immediately |
| `MEMORY_STORAGE_SEGMENT_COUNT` | Strict decimal integer in `[2, 1024]` | unset (single-file JSONL). Read at `GraphStorage` construction; restart to change |
| `MEMORY_USE_MMAP` | `true` (strict) | unset (off). Range-read large JSONL files; ignored in segment mode |
| `MEMORY_MMAP_THRESHOLD_BYTES` | Non-negative integer | `104857600` (100 MB). `0` means mmap every non-empty file when `MEMORY_USE_MMAP=true` |
| `MEMORY_OBSERVATIONS_COLUMNAR` | `true` (strict) | unset (off). Mirrors observations to `<basename>-observations.jsonl` |
| `MEMORY_CACHE_COMPRESS` | `true` (strict) | unset (off). Enables `ctx.compressedEntityCache` (`@internal`) |
| `MEMORY_CACHE_BUDGET_ENTRIES` | Integer ≥ 1 | unset (disabled). Global entry budget across registered caches |
| `MEMORY_TIERED_INDEX` | `true` (strict) | unset (off). Enables `ctx.tieredPostingsIndex` (`@internal`) |

### Agent memory tuning (read by `ctx` getters)

| Variable | Values | Default |
|----------|--------|---------|
| `MEMORY_AUTO_CONSOLIDATION` | `true`, `false` | `false`. Enables `ctx.consolidationScheduler` (alias of `MEMORY_CONSOLIDATION_SCHEDULER_ENABLED`; read once at first access) |
| `MEMORY_CONSOLIDATION_MERGE_DUPLICATES` | `true`, `false` | `false` |
| `MEMORY_CONSOLIDATION_DUPLICATE_THRESHOLD` | Number 0–1 | `0.9` |
| `MEMORY_CONTEXT_DIVERSITY_THRESHOLD` | Number 0–1 | `0.8` |
| `MEMORY_CONTEXT_ENFORCE_DIVERSITY` | `true`, `false` | `true` |
| `MEMORY_DECAY_IMPORTANCE_MOD` | `true`, `false` | `true` |
| `MEMORY_DECAY_ACCESS_MOD` | `true`, `false` | `true` |
| `MEMORY_DREAM_INTERVAL_MS` | Integer ≥ 1 | `14400000` (4 hours) |
| `MEMORY_FAILURE_LOOKUP_LIMIT` | Integer ≥ 1 | `5` |
| `MEMORY_FORMAT_TIMESTAMPS` | `true`, `false` | `true` |
| `MEMORY_FORMAT_MEMORY_TYPE` | `true`, `false` | `true` |
| `MEMORY_OBSERVER_PIPELINE` | `true`, `false` | `false`. Enables `ctx.observerPipeline` |
| `MEMORY_OBSERVER_MIN_THRESHOLD` | Number | `0.3` |
| `MEMORY_OBSERVER_AUTO_TAG` | `true`, `false` | `true` |
| `MEMORY_OBSERVER_AUTO_ROUTE` | `true`, `false` | `false` |
| `MEMORY_PROSPECTIVE_DEFAULT_EXPIRY_HOURS` | Number ≥ 0 | `168` |
| `MEMORY_PROSPECTIVE_MAX_PENDING_PER_SESSION` | Integer ≥ 1 | `100` |

### RBAC (η.6.1)

**Correction:** there is no `MEMORY_RBAC_ENABLED` or `MEMORY_RBAC_DEFAULT_ROLE`
env var — neither is read anywhere in `src/` (an earlier revision of this
table documented them in error). `RbacMiddleware` is constructed manually and
is not wired into any `ManagerContext` chokepoint by default; `checkPermission`
has zero call sites in the library itself. Configure the default role via the
constructor option instead:

```typescript
import { RbacMiddleware, type PermissionMatrix, type RoleAssignmentStore } from '@danielsimonjr/memoryjs';

declare const store: RoleAssignmentStore;
declare const matrix: PermissionMatrix;

// Key-presence semantics: omitting `defaultRole`
// entirely still defaults unregistered agents to 'reader'. Passing
// `defaultRole: undefined` explicitly denies them instead.
const readerDefault = new RbacMiddleware(store, { matrix });                          // 'reader' (key omitted)
const denyByDefault = new RbacMiddleware(store, { matrix, defaultRole: undefined });   // deny unregistered
```

`RoleAssignmentStore`'s sidecar file is now written with `{ mode: 0o600 }`
(was world-readable) and a corrupted grant line is surfaced as a count
rather than silently dropped (3.0.0, Sec2 sidecar fix).

### Misc

| Variable | Values | Default |
|----------|--------|---------|
| `SKIP_BENCHMARKS` | `true`, `false` | `false` |
| `LOG_LEVEL` | `debug`, `info`, `warn`, `error` | (none) |
| `MEMORY_TRANSITION_LEDGER` | `true`, `false` | `false` |

> If you find a discrepancy between this section and [CLAUDE.md](../../CLAUDE.md),
> CLAUDE.md is authoritative — both should be kept in sync but CLAUDE.md is
> grep-tested by `npm run audit:plans`.
