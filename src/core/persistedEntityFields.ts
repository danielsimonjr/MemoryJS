/**
 * The optional entity fields that the storage backends persist, besides the always-written core fields.
 * The JSON import reads these fields, and `GraphStorage` writes them.
 *
 * @module core/persistedEntityFields
 * @internal Not re-exported from a barrel.
 */

/**
 * The fields of a prospective intention's state machine. Only `ProspectiveMemoryManager` changes them: a generic
 * update (`UpdateEntitySchema`, a batch or a transaction) leaves them as they are.
 */
export const PROSPECTIVE_STATE_FIELDS: ReadonlyArray<string> = ['trigger', 'action', 'lifecycle', 'maxFireCount', 'cancelOnEvent'];

// Required fields are always serialized via the explicit literal at each
// call site. This list is the *optional* fields — additive across schema
// evolution. Add new optional Entity / AgentEntity / SessionEntity /
// ArtifactEntity fields here once and every appendEntity /
// saveGraphInternal / updateEntity site picks them up. See:
//   src/types/types.ts            Entity
//   src/types/agent-memory.ts     AgentEntity, SessionEntity
//   src/types/artifact.ts         ArtifactEntity
export const OPTIONAL_PERSISTED_ENTITY_FIELDS: ReadonlyArray<string> = [
  // Core Entity (types/types.ts)
  'id',
  'tags', 'importance', 'parentId', 'projectId',
  'version', 'parentEntityName', 'rootEntityName', 'isLatest', 'supersededBy',
  'causedByFailureId',
  'contentHash',
  'ttl', 'confidence',
  // η.4.4 temporal versioning expansion
  'validFrom', 'validUntil', 'observationMeta',
  // Entity state machine
  'lifecycleStatus',
  // AgentEntity extension (types/agent-memory.ts)
  'memoryType', 'sessionId', 'conversationId', 'taskId',
  'expiresAt', 'isWorkingMemory', 'promotedAt', 'promotedFrom', 'markedForPromotion',
  'accessCount', 'lastAccessedAt', 'accessPattern',
  'confirmationCount', 'decayRate',
  'agentId', 'visibility', 'source',
  'allowedRoles', 'visibleFrom', 'visibleUntil', // VisibilityResolver access limits
  // SessionEntity extension (types/agent-memory.ts)
  'startedAt', 'endedAt', 'status',
  'goalDescription', 'taskType', 'userIntent',
  'memoryCount', 'consolidatedCount',
  'previousSessionId', 'relatedSessionIds',
  'outcome', 'failureCauses',
  // ArtifactEntity extension (types/artifact.ts)
  'artifactType', 'toolName', 'shortId',
  // v2.1.0 subclass-manager record fields (sibling to the v2.1.1
  // UpdateEntitySchema.passthrough fix — same root cause: subclass managers
  // attach domain records that the persistence allowlist must also admit,
  // otherwise the records are silently dropped on save and the managers'
  // list/match/get operations return empty on next load).
  'heuristicRecord',            // HeuristicEntity
  'decisionRecord',             // DecisionEntity (includes nested lifecycle)
  'exclusionRule',              // ExclusionEntity
  'projectContextRecord',       // ProjectContextEntity
  'toolAffordanceRecord',       // ToolAffordanceEntity
  'prospectiveRecord',          // ProspectiveEntity (older record field)
  'trigger', 'action', 'lifecycle', 'maxFireCount', 'cancelOnEvent', // ProspectiveEntity
  'failureRecord',              // FailureEntity
  'planRecord',                 // PlanEntity
  'reflectionRecord',           // ReflectionEntity
  // Recursa record fields (types/skills.ts, types/learning.ts)
  'skillRecord',
  'instructionSetRecord',
  'knowledgeSnapshotRecord',
  'knowledgeRevisionRecord',
  'navigationNodeRecord',
  'coverageRecord',
  'taskRecord',
  'learningTraceRecord',
];
