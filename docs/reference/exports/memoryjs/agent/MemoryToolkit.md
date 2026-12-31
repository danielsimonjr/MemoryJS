[MemoryJS Reference](../../index.md) / [agent](index.md) / MemoryToolkit

# MemoryToolkit

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/reconstruction/MemoryToolkit.ts:26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/MemoryToolkit.ts#L26)

**Usage**

```ts
new MemoryToolkit(graph)
```

The MRAgent traversal toolkit. Stateless over the graph — each call is a pure mapping operator invocation, which keeps memory access interpretable.

## Import

```ts
import { MemoryToolkit } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class MemoryToolkit
new MemoryToolkit(graph: CueTagContentGraph): MemoryToolkit
```

## Public Members

<a id="member-querytagevents"></a>
- `queryTagEvents(cue: string, tag: string): ContentNode[]` — `query_tag_events` — φ_{(c,g)→e}: retrieve episodic events associated with a cue–tag pair. The workhorse for multi-hop questions (paper Table 6).
<a id="member-queryconversationtime"></a>
- `queryConversationTime(eventId: string): string | undefined` — `query_conversation_time` — φ_{e→t}: return the conversation timestamp of an episodic event. Primary operator for temporal questions.
<a id="member-queryeventkeywords"></a>
- `queryEventKeywords(eventId: string): EventKeywords` — `query_event_keywords` — φ_{e→(c,g)}: extract the cues and tags associated with an episodic event (reverse traversal to discover new retrieval paths).
<a id="member-queryeventcontext"></a>
- `queryEventContext(eventId: string, window?: number): string` — `query_event_context` — φ_{e→ctx}: retrieve the textual context surrounding an episodic event (the event's own text plus its temporal neighbours on the unified timeline).
<a id="member-querypersonalinformation"></a>
- `queryPersonalInformation(person: string): TagNode[]` — `query_personal_information` — φ_{cs→gs}: return the semantic aspects (tags) associated with a person entity, e.g. `preference`, `occupation`.
<a id="member-querypersonalaspect"></a>
- `queryPersonalAspect(person: string, aspect: string): ContentNode[]` — `query_personal_aspect` — φ_{(cs,gs)→vs}: retrieve the semantic content for a `(person, aspect)` pair without scanning long episodic histories.
<a id="member-querytopicevents"></a>
- `queryTopicEvents(topicId: string): ContentNode[]` — `query_topic_events` — φ_{τ→e}: retrieve episodic events associated with a topic node, enabling efficient top-down localisation.

## See Also

[`EventKeywords`](EventKeywords.md) · [`AbortError`](AbortError.md) · [`AcceptDecisionResult`](AcceptDecisionResult.md) · [`AccessStats`](AccessStats.md) · [`AccessTracker`](AccessTracker.md) · [`AccessTrackerConfig`](AccessTrackerConfig.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/reconstruction/MemoryToolkit.ts#L26`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/reconstruction/MemoryToolkit.ts#L26)

<!-- END GENERATED -->
