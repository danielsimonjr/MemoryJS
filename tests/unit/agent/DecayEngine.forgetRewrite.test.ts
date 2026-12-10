/**
 * DecayEngine.forgetWeakMemories on a backend without `deleteEntities`: the full rewrite drops the
 * forgotten entities and every relation that touches one, and leaves the loaded graph unchanged.
 */
import { describe, it, expect, vi } from 'vitest';
import { DecayEngine } from '../../../src/agent/DecayEngine.js';
import { AccessTracker } from '../../../src/agent/AccessTracker.js';
import type { Entity, IGraphStorage, KnowledgeGraph, Relation } from '../../../src/types/types.js';
import type { AgentEntity } from '../../../src/types/agent-memory.js';

const NOW = new Date('2026-06-01T00:00:00.000Z').getTime();

function agentEntity(name: string, importance: number, ageHours: number): AgentEntity {
  const at = new Date(NOW - ageHours * 3_600_000).toISOString();
  return {
    name,
    entityType: 'test',
    observations: [],
    memoryType: 'working',
    accessCount: 0,
    confidence: 0.8,
    confirmationCount: 0,
    visibility: 'private',
    createdAt: at,
    lastModified: at,
    lastAccessedAt: at,
    importance,
  };
}

const relation = (from: string, to: string): Relation => ({ from, to, relationType: 'links' });

describe('DecayEngine.forgetWeakMemories without deleteEntities', () => {
  it('rewrites the graph without the forgotten entities and their relations', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    try {
      const plain: Entity = { name: 'plain', entityType: 'note', observations: [] };
      const graph: KnowledgeGraph = {
        entities: [agentEntity('weak', 0.1, 1000), agentEntity('strong', 9, 0), plain],
        relations: [
          relation('weak', 'strong'),
          relation('strong', 'weak'),
          relation('strong', 'plain'),
          relation('plain', 'strong'),
        ],
      };
      const saveGraph = vi.fn(async () => {});
      const storage = {
        loadGraph: vi.fn(async () => graph),
        getEntityByName: vi.fn(() => undefined),
        updateEntity: vi.fn(async () => true),
        saveGraph,
      } as unknown as IGraphStorage;
      const decay = new DecayEngine(storage, new AccessTracker(storage), { halfLifeHours: 24, minImportance: 0.01 });

      const result = await decay.forgetWeakMemories({ effectiveImportanceThreshold: 5.0 });

      expect(result.forgottenNames).toEqual(['weak']);
      expect(saveGraph).toHaveBeenCalledTimes(1);
      const saved = saveGraph.mock.calls[0] as unknown as [KnowledgeGraph];
      expect(saved[0].entities.map((e) => e.name)).toEqual(['strong', 'plain']);
      expect(saved[0].relations).toEqual([relation('strong', 'plain'), relation('plain', 'strong')]);
      // The graph the engine loaded is not changed.
      expect(graph.entities).toHaveLength(3);
      expect(graph.relations).toHaveLength(4);
    } finally {
      vi.useRealTimers();
    }
  });

  it('does not rewrite on a dry run', async () => {
    vi.useFakeTimers();
    vi.setSystemTime(NOW);
    try {
      const graph: KnowledgeGraph = { entities: [agentEntity('weak', 0.1, 1000)], relations: [] };
      const saveGraph = vi.fn(async () => {});
      const storage = {
        loadGraph: vi.fn(async () => graph),
        getEntityByName: vi.fn(() => undefined),
        updateEntity: vi.fn(async () => true),
        saveGraph,
      } as unknown as IGraphStorage;
      const decay = new DecayEngine(storage, new AccessTracker(storage), { halfLifeHours: 24, minImportance: 0.01 });

      const result = await decay.forgetWeakMemories({ effectiveImportanceThreshold: 5.0, dryRun: true });

      expect(result.forgottenNames).toEqual(['weak']);
      expect(saveGraph).not.toHaveBeenCalled();
    } finally {
      vi.useRealTimers();
    }
  });
});
