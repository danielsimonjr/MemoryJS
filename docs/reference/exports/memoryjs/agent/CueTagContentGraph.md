[MemoryJS Reference](../../index.md) / [agent](index.md) / CueTagContentGraph

# CueTagContentGraph

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/reconstruction/CueTagContentGraph.ts:37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/CueTagContentGraph.ts#L37)

**Usage**

```ts
new CueTagContentGraph()
```

In-memory associative memory graph with O(1) mapping operators.

## Import

```ts
import { CueTagContentGraph } from '@danielsimonjr/memoryjs';
```

## Details

- Indexes are maintained incrementally on `addTriple`, so traversal operators never scan the full relation set.

## TypeScript Signatures

```ts
class CueTagContentGraph
new CueTagContentGraph(): CueTagContentGraph
```

## Public Members

<a id="member-static-fromsnapshot"></a>
- `static fromSnapshot(snap: CTCGraphSnapshot): CueTagContentGraph` — Rebuild a graph from a snapshot produced by {@link toSnapshot}.
<a id="member-addcue"></a>
- `addCue(text: string): string` — Insert (or fetch) a cue node, returning its id.
<a id="member-addtag"></a>
- `addTag(text: string): string` — Insert (or fetch) a tag node, returning its id.
<a id="member-addcontent"></a>
- `addContent(node: ContentNode): ContentNode` — Insert (or replace) a content node. The caller supplies a stable id so that episodic/semantic/topic nodes can be cross-referenced (timeline, topic links).
<a id="member-linktopicepisode"></a>
- `linkTopicEpisode(topicId: string, episodeId: string): void` — Connect a topic node to one of its constituent episodes (topic → episode).
<a id="member-addtriple"></a>
- `addTriple(cueText: string, tagText: string, contentId: string): void` — Add a `(cue, tag, content)` association. Cue and tag are created on demand; the content node must already exist (added via {@link addContent}).
<a id="member-tagsforcue"></a>
- `tagsForCue(cue: string): TagNode[]` — φ_{c→g}(c) — activate candidate associative tags from a cue. Accepts a cue surface form or id.
<a id="member-contentsforcuetag"></a>
- `contentsForCueTag(cue: string, tag: string, layer?: ContentLayer): ContentNode[]` — φ_{(c,g)→v}(c, g) — retrieve content conditioned on a cue and a selected tag. Optionally restrict to a single memory layer.
<a id="member-cuetagsforcontent"></a>
- `cueTagsForContent(contentId: string): Array<{ cue: CueNode; tag: TagNode; }>` — φ_{v→(c,g)}(v) — reverse traversal: surface the cues and tags associated with a retrieved content node, enabling the agent to redirect its trajectory.
<a id="member-episodesfortopic"></a>
- `episodesForTopic(topicId: string): ContentNode[]` — φ_{τ→e}(τ) — descend from a topic node to its constituent episodes.
<a id="member-getcontent"></a>
- `getContent(id: string): ContentNode | undefined` — Fetch a content node by id.
<a id="member-getcue"></a>
- `getCue(text: string): CueNode | undefined` — Look up a cue node by surface form or id.
<a id="member-contentsbylayer"></a>
- `contentsByLayer(layer: ContentLayer): ContentNode[]` — All content nodes in a given layer (timeline order for episodic).
<a id="member-matchcues"></a>
- `matchCues(phrase: string): CueNode[]` — Match a free-form cue phrase against the stored cue set, returning ids of cues whose surface form exactly equals or contains the (normalised) phrase. Used to build the initial active set `Z(0)` from a query.
<a id="member-stats"></a>
- `stats(): { cues: number; tags: number; contents: number; triples: number; }` — Number of cues / tags / contents / triples currently stored.
<a id="member-tosnapshot"></a>
- `toSnapshot(): CTCGraphSnapshot` — Export a structural snapshot (e.g. to persist alongside JSONL storage).

## See Also

[`normalizeKey`](normalizeKey.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/CueTagContentGraph.ts#L37`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/reconstruction/CueTagContentGraph.ts#L37)

<!-- END GENERATED -->
