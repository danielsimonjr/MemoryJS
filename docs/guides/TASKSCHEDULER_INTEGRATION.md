# TaskScheduler Integration Guide

This guide describes the progress and cancellation API of the library. Callers import each name from
`@danielsimonjr/memoryjs`. The section "Implementation Pattern" is for contributors who add an
operation. Its examples use the internal paths `../utils/index.js` and `../types/index.js` of the `src/`
tree.

## Overview

Long-running operations of the library accept an options object with these features:

- **Progress reporting**: a callback receives the progress of the operation (0-100%).
- **Cancellation**: an `AbortSignal` stops the operation.
- **Shared options type**: most operations accept `LongRunningOperationOptions` or a type that extends it.
  Two operations use other types. `SemanticSearch.indexAll` uses `SemanticIndexOptions`, and its
  `onProgress` receives `(current, total)`. `GraphTraversal.findAllPaths` uses `FindAllPathsOptions`,
  which has `signal` and no `onProgress`.

## Core Types

### LongRunningOperationOptions

The options interface that most long-running operations accept:

```typescript
interface LongRunningOperationOptions {
  /** Progress callback for tracking operation progress */
  onProgress?: ProgressCallback;

  /** AbortSignal for cancellation support */
  signal?: AbortSignal;

  /** Priority for queued operations (optional) */
  priority?: TaskPriority;
}
```

### ProgressCallback

The signature of the progress callback:

```typescript
type ProgressCallback = (progress: {
  completed: number;
  total: number;
  percentage: number;
  currentTaskId?: string;
}) => void;
```

### OperationCancelledError

An operation throws this error when it is cancelled:

```typescript
class OperationCancelledError extends KnowledgeGraphError {
  constructor(operation?: string);
}
```

## Supported Operations

### EntityManager

```typescript
// Create entities with progress tracking
const entities = await entityManager.createEntities(entityArray, {
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});
```

### CompressionManager

```typescript
// Find duplicates with progress tracking
const duplicates = await compressionManager.findDuplicates(0.8, {
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});

// Compress graph with progress tracking
const result = await compressionManager.compressGraph(0.8, false, {
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});
```

### IOManager

```typescript
// Import graph with progress tracking
const result = await ioManager.importGraph('json', data, 'merge', false, {
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});
```

### ArchiveManager

```typescript
// Archive entities with progress tracking
const result = await archiveManager.archiveEntities(criteria, {
  dryRun: false,
  saveToFile: true,
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});
```

### SemanticSearch

```typescript
// Index all entities with cancellation support
const result = await semanticSearch.indexAll(graph, {
  forceReindex: false,
  onProgress: (current, total) => console.log(`${current}/${total}`),
  signal: controller.signal,
});
```

### TransactionManager

```typescript
// Commit transaction with progress tracking
txManager.begin();
txManager.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
const result = await txManager.commit({
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});
```

### GraphTraversal

```typescript
// Find all paths with cancellation support
const paths = await graphTraversal.findAllPaths('source', 'target', 5, {
  direction: 'both',
  signal: controller.signal,
});
```

### StreamingExporter

```typescript
// Stream export with progress tracking
const exporter = new StreamingExporter('/path/to/output.jsonl');
const result = await exporter.streamJSONL(graph, {
  onProgress: (p) => console.log(`${p.percentage}% complete`),
  signal: controller.signal,
});
```

## Utility Functions

### checkCancellation

Throws `OperationCancelledError` when the signal is aborted:

```typescript
import { checkCancellation } from '../utils/index.js';

async function myLongRunningOperation(options?: LongRunningOperationOptions) {
  // Check at start
  checkCancellation(options?.signal, 'myOperation');

  for (const item of items) {
    // Check periodically during processing
    checkCancellation(options?.signal, 'myOperation');
    await processItem(item);
  }
}
```

### createProgressReporter

Creates a progress reporter that calls the callback at most once per 100 ms (the default). It always reports 0% and 100%:

```typescript
import { createProgressReporter, createProgress } from '../utils/index.js';

async function myOperation(options?: LongRunningOperationOptions) {
  const reportProgress = createProgressReporter(options?.onProgress);
  const total = items.length;

  reportProgress?.(createProgress(0, total, 'myOperation'));

  for (let i = 0; i < items.length; i++) {
    await processItem(items[i]);
    reportProgress?.(createProgress(i + 1, total, 'myOperation'));
  }
}
```

### executeWithPhases

Runs an operation in phases. The weight of each phase sets its share of the progress:

```typescript
import { executeWithPhases } from '../utils/index.js';

const results = await executeWithPhases([
  { name: 'parsing', weight: 20, execute: async () => parseData() },
  { name: 'processing', weight: 60, execute: async () => processEntities() },
  { name: 'saving', weight: 20, execute: async () => saveResults() },
], options?.onProgress, options?.signal);
```

### processBatchesWithProgress

Processes items in batches and reports progress after each batch:

```typescript
import { processBatchesWithProgress } from '../utils/index.js';

const results = await processBatchesWithProgress(
  items,
  100, // batch size
  async (batch) => {
    for (const item of batch) {
      await saveItem(item);
    }
    return batch.length;
  },
  options?.onProgress,
  options?.signal,
  'batchOperation'
);
```

## Implementation Pattern

Do these steps to add progress tracking to a new operation:

1. **Import utilities**:
```typescript
import type { LongRunningOperationOptions } from '../types/index.js';
import { checkCancellation, createProgressReporter, createProgress } from '../utils/index.js';
```

2. **Add options parameter**:
```typescript
async myMethod(data: MyData, options?: LongRunningOperationOptions): Promise<Result> {
```

3. **Check for early cancellation**:
```typescript
checkCancellation(options?.signal, 'myMethod');
```

4. **Setup progress reporter**:
```typescript
const reportProgress = createProgressReporter(options?.onProgress);
reportProgress?.(createProgress(0, total, 'myMethod'));
```

5. **Report progress during processing**:
```typescript
for (let i = 0; i < items.length; i++) {
  checkCancellation(options?.signal, 'myMethod');
  await processItem(items[i]);
  reportProgress?.(createProgress(i + 1, total, 'myMethod'));
}
```

6. **Report completion**:
```typescript
reportProgress?.(createProgress(total, total, 'myMethod'));
return result;
```

## Handling Cancellation

Catch the cancellation error and clean up:

```typescript
try {
  await longRunningOperation({ signal: controller.signal });
} catch (error) {
  if (error instanceof OperationCancelledError) {
    console.log('Operation was cancelled');
    // Perform cleanup if needed
  } else {
    throw error;
  }
}
```

## Best Practices

1. **Check cancellation at natural breakpoints.** Do not check on each iteration of a fast loop.
2. **Report progress at useful intervals.** Use the throttled reporter.
3. **Use phases for multi-step operations.** Phases show the caller which step runs.
4. **Clean up resources on cancellation.** Close files and roll back transactions.
5. **Document the state after cancellation.**
6. **Test cancellation at different points of the operation.**

## Error Handling

An operation that supports cancellation throws `OperationCancelledError` when it is cancelled:

```typescript
import { OperationCancelledError } from '@danielsimonjr/memoryjs';

try {
  await myOperation({ signal: controller.signal });
} catch (error) {
  if (error instanceof OperationCancelledError) {
    // Handle cancellation
    console.log(error.message); // "Operation 'myOperation' was cancelled"
  }
}
```

## Related Documentation

- [TaskScheduler API](../architecture/COMPONENTS.md#taskscheduler-utilstaskschedulerts)
- [`LongRunningOperationOptions`](../../src/types/types.ts) and [`ProgressCallback`](../../src/types/task-scheduler.ts)
- [Operation utilities](../../src/utils/operationUtils.ts)
