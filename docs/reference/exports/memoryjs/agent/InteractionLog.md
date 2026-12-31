[MemoryJS Reference](../../index.md) / [agent](index.md) / InteractionLog

# InteractionLog

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/harness/InteractionLog.ts:115`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/InteractionLog.ts#L115)

**Usage**

```ts
new InteractionLog(storageFilePath, options)
```

Append-only interaction log with addressed records, spill to blobs, and excerpt-only selection.

## Import

```ts
import { InteractionLog } from '@danielsimonjr/memoryjs';
```

## TypeScript Signatures

```ts
class InteractionLog
new InteractionLog(storageFilePath: string, options?: InteractionLogOptions): InteractionLog
```

## Public Members

<a id="member-logpath"></a>
- `readonly logPath: string` — Path of the JSONL log file.
<a id="member-blobdir"></a>
- `readonly blobDir: string` — Directory that holds blob files. Created on the first spill.
<a id="member-maxinlinebytes"></a>
- `readonly maxInlineBytes: number` — Largest inline content size in bytes.
<a id="member-setsemanticsearch"></a>
- `setSemanticSearch(provider?: SemanticSimilarityProvider): void` — Set or clear the semantic provider used by `search`. With a provider, each hit is scored as the mean of its Jaccard and similarity scores. If the provider throws or rejects, that call falls back to Jaccard alone.
<a id="member-append"></a>
- `append(input: InteractionAppendInput): Promise<string>` — Append one record.  Content over `maxInlineBytes` is first written to a blob at `<blobDir>/e<n>`. The record line then keeps only the inline prefix and a `spill` pointer, so a line never refers to a missing blob.
<a id="member-read"></a>
- `read(addr: string): Promise<InteractionRecord>` — Read one record as stored. For a spilled record this is the inline prefix plus `spill`; use {@link select} to read the blob.
<a id="member-range"></a>
- `range(from: string, to: string, options?: RangeOptions): Promise<InteractionRecord[]>` — Records with addresses from `from` to `to` inclusive, in address order.
<a id="member-search"></a>
- `search(query: string, options?: SearchOptions): Promise<SearchHit[]>` — Lexical search over inline content: Jaccard similarity of token sets. With a semantic provider (see {@link setSemanticSearch}) each score is the mean `(jaccard + similarity) / 2`. Only records with a positive score are returned, ordered by score, then by newer address first.  Spilled records are matched on their inline prefix only. An empty query returns no hits.
<a id="member-select"></a>
- `select(addr: string, options?: SelectOptions): Promise<SelectResult>` — Return only the excerpt of one record that the options select.  Line numbers are 1-based and count lines of the bounded text. Lines split on `\n` (a trailing `\r` is kept in the text). For a spilled record the bounded text is the first `maxInlineBytes` of its blob, so a regex never scans the whole blob.
<a id="member-stats"></a>
- `stats(): Promise<{ records: number; bytes: number; spilled: number; }>` — Record count, log file size in bytes, and spilled record count.
<a id="member-close"></a>
- `close(): Promise<void>` — Release loaded state. Idempotent. After `close`, every other method rejects. No file handle is held between calls, so this only drops the in-memory index.

## Examples

**In[1]:=**
```ts
const log = new InteractionLog('/data/memory.jsonl');
const addr = await log.append({ sessionId: 's1', kind: 'tool_output', content: out });
const { lines } = await log.select(addr, { regex: 'error', lines: [1, 50] });
await log.close();
```
*Not executed during generation.*

## See Also

[`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md) · [`AccountantState`](AccountantState.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/harness/InteractionLog.ts#L115`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/harness/InteractionLog.ts#L115)

<!-- END GENERATED -->
