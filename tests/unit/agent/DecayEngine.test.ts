/**
 * Unit tests for DecayEngine
 *
 * Tests the decay engine functionality including:
 * - Decay factor calculation with exponential decay
 * - Effective importance calculation
 * - Decayed memory queries
 * - Memory reinforcement
 */

import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';
import { DecayEngine, type DecayEngineConfig } from '../../../src/agent/DecayEngine.js';
import { AccessTracker } from '../../../src/agent/AccessTracker.js';
import type { IGraphStorage, Entity } from '../../../src/types/types.js';
import type { AgentEntity } from '../../../src/types/agent-memory.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { clampedHalfLifeScore } from '../../../src/utils/halfLife.js';
import { makeTempDir, removeTempDir } from '../../helpers/tempStorage.js';
import * as path from 'path';

// ==================== Mock Storage ====================

function createMockStorage(entities: AgentEntity[] = []): IGraphStorage {
  const entityMap = new Map(entities.map((e) => [e.name, e]));

  return {
    ensureLoaded: vi.fn(async () => undefined),
    isLoaded: () => true,
    getEntityByName: vi.fn((name: string) => entityMap.get(name) ?? null),
    updateEntity: vi.fn(async () => {}),
    loadGraph: vi.fn(async () => ({ entities: Array.from(entityMap.values()), relations: [] })),
    load: vi.fn(async () => ({ entities: [], relations: [] })),
    save: vi.fn(async () => {}),
    createEntity: vi.fn(async () => {}),
    deleteEntity: vi.fn(async () => {}),
    getAllEntities: vi.fn(() => Array.from(entityMap.values())),
    createRelation: vi.fn(async () => {}),
    deleteRelation: vi.fn(async () => {}),
    getAllRelations: vi.fn(() => []),
    addObservation: vi.fn(async () => {}),
    deleteObservation: vi.fn(async () => {}),
    close: vi.fn(() => {}),
  } as unknown as IGraphStorage;
}

// ==================== Test Fixtures ====================

function createAgentEntity(
  name: string,
  overrides: Partial<AgentEntity> = {}
): AgentEntity {
  const now = new Date().toISOString();
  return {
    name,
    entityType: 'test',
    observations: [],
    memoryType: 'working',
    accessCount: 0,
    confidence: 0.8,
    confirmationCount: 0,
    visibility: 'private',
    createdAt: now,
    lastModified: now,
    lastAccessedAt: now,
    importance: 5,
    ...overrides,
  };
}

// ==================== Constructor Tests ====================

describe('DecayEngine Constructor', () => {
  it('should create instance with default config', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    expect(decay).toBeInstanceOf(DecayEngine);
    const config = decay.getConfig();
    expect(config.halfLifeHours).toBe(168);
    expect(config.importanceModulation).toBe(true);
    expect(config.accessModulation).toBe(true);
    expect(config.minImportance).toBe(0.1);
  });

  it('should create instance with custom config', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const config: DecayEngineConfig = {
      halfLifeHours: 24,
      importanceModulation: false,
      accessModulation: false,
      minImportance: 0.5,
    };
    const decay = new DecayEngine(storage, tracker, config);

    const actualConfig = decay.getConfig();
    expect(actualConfig.halfLifeHours).toBe(24);
    expect(actualConfig.importanceModulation).toBe(false);
    expect(actualConfig.accessModulation).toBe(false);
    expect(actualConfig.minImportance).toBe(0.5);
  });
});

// ==================== calculateDecayFactor Tests ====================

describe('DecayEngine.calculateDecayFactor', () => {
  let storage: IGraphStorage;
  let tracker: AccessTracker;
  let decay: DecayEngine;

  beforeEach(() => {
    storage = createMockStorage();
    tracker = new AccessTracker(storage);
    decay = new DecayEngine(storage, tracker, { halfLifeHours: 24 });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return 0 for empty timestamp', () => {
    const factor = decay.calculateDecayFactor('', 24);
    expect(factor).toBe(0);
  });

  it('should return ~1.0 for just-accessed memory', () => {
    const now = new Date().toISOString();
    const factor = decay.calculateDecayFactor(now, 24);
    expect(factor).toBeGreaterThan(0.99);
    expect(factor).toBeLessThanOrEqual(1);
  });

  it('should return ~0.5 after one half-life', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const past = new Date(now - 24 * 60 * 60 * 1000).toISOString();
    const factor = decay.calculateDecayFactor(past, 24);

    expect(factor).toBeCloseTo(0.5, 1);
  });

  it('should return ~0.25 after two half-lives', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const past = new Date(now - 48 * 60 * 60 * 1000).toISOString();
    const factor = decay.calculateDecayFactor(past, 24);

    expect(factor).toBeCloseTo(0.25, 1);
  });

  it('should apply importance boost to half-life', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    // 24 hours ago
    const past = new Date(now - 24 * 60 * 60 * 1000).toISOString();

    // Without boost (half-life = 24h)
    const factorWithoutBoost = decay.calculateDecayFactor(past, 24, undefined);

    // With importance boost of 10 (half-life = 24 * 2 = 48h)
    const factorWithBoost = decay.calculateDecayFactor(past, 24, 10);

    // With boost, should be higher (less decay)
    expect(factorWithBoost).toBeGreaterThan(factorWithoutBoost);
    // With 10 importance, half-life doubles, so after 24h should be ~0.707
    expect(factorWithBoost).toBeCloseTo(0.707, 1);
  });

  it('should always return value between 0 and 1', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const intervals = [0, 1, 24, 168, 720, 8760]; // hours

    for (const hours of intervals) {
      const past = new Date(now - hours * 60 * 60 * 1000).toISOString();
      const factor = decay.calculateDecayFactor(past, 24);
      expect(factor).toBeGreaterThanOrEqual(0);
      expect(factor).toBeLessThanOrEqual(1);
    }
  });

  it('equals clampedHalfLifeScore when no boost and no TTL apply', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);
    for (const hours of [0, 1, 12, 24, 168]) {
      const past = new Date(now - hours * 60 * 60 * 1000).toISOString();
      expect(decay.calculateDecayFactor(past, 24)).toBe(clampedHalfLifeScore(past, 24));
    }
  });

  it('decays a past-TTL entity faster than the same timestamp without a TTL', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);
    const past = new Date(now - 48 * 60 * 60 * 1000).toISOString();
    const createdAt = new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString();
    const withTtl = decay.calculateDecayFactor(past, 24, undefined, { ttl: 1000, createdAt });
    const withoutTtl = decay.calculateDecayFactor(past, 24, undefined, { createdAt });
    // TTL expired -> effective half-life shrinks -> lower score.
    expect(withTtl).toBeLessThan(withoutTtl);
    expect(withTtl).toBe(clampedHalfLifeScore(past, 24 / decay.config.ttlExpiredDecayMultiplier));
  });

  it('uses createdAt ?? now for the TTL check and ignores a TTL when createdAt is in the future', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);
    const past = new Date(now - 48 * 60 * 60 * 1000).toISOString();
    // createdAt omitted: treated as `now`, so ttl cannot be exceeded yet.
    expect(decay.calculateDecayFactor(past, 24, undefined, { ttl: 1000 })).toBe(clampedHalfLifeScore(past, 24));
  });

  it('ignores importanceBoost when importanceModulation is false', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);
    const past = new Date(now - 24 * 60 * 60 * 1000).toISOString();
    const plain = new DecayEngine(createMockStorage([]), new AccessTracker(createMockStorage([])), {
      importanceModulation: false,
    });
    expect(plain.calculateDecayFactor(past, 24, 10)).toBe(plain.calculateDecayFactor(past, 24));
  });
});

// ==================== Static calculateDecayFactorStatic Tests ====================

describe('DecayEngine.calculateDecayFactorStatic', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return 0 for empty timestamp', () => {
    const factor = DecayEngine.calculateDecayFactorStatic('');
    expect(factor).toBe(0);
  });

  it('should use default half-life of 168 hours', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    // 168 hours ago (1 week)
    const past = new Date(now - 168 * 60 * 60 * 1000).toISOString();
    const factor = DecayEngine.calculateDecayFactorStatic(past);

    expect(factor).toBeCloseTo(0.5, 1);
  });

  it('should work with custom half-life', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const past = new Date(now - 24 * 60 * 60 * 1000).toISOString();
    const factor = DecayEngine.calculateDecayFactorStatic(past, 24);

    expect(factor).toBeCloseTo(0.5, 1);
  });

  it('matches AccessTracker when timestamp and half-life are the same', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-29T18:00:00.000Z'));
    const ts = '2026-01-15T12:00:00.000Z';
    expect(DecayEngine.calculateDecayFactorStatic(ts, 48)).toBe(
      AccessTracker.calculateRecencyScoreFromTimestamp(ts, 48),
    );
  });
});

// ==================== calculateEffectiveImportance Tests ====================

describe('DecayEngine.calculateEffectiveImportance', () => {
  let storage: IGraphStorage;
  let tracker: AccessTracker;

  beforeEach(() => {
    storage = createMockStorage();
    tracker = new AccessTracker(storage);
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return base importance for just-accessed memory', () => {
    const decay = new DecayEngine(storage, tracker);
    const entity = createAgentEntity('test', {
      importance: 8,
      lastAccessedAt: new Date().toISOString(),
    });

    const effective = decay.calculateEffectiveImportance(entity);
    expect(effective).toBeCloseTo(8, 0);
  });

  it('should apply decay factor based on age', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const decay = new DecayEngine(storage, tracker, { halfLifeHours: 24 });
    const entity = createAgentEntity('test', {
      importance: 10,
      lastAccessedAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
    });

    const effective = decay.calculateEffectiveImportance(entity);
    // After one half-life with importance modulation, effective should be reduced
    expect(effective).toBeLessThan(10);
    expect(effective).toBeGreaterThan(0);
  });

  it('should apply strength multiplier from confirmations', () => {
    const decay = new DecayEngine(storage, tracker);
    const entityWithConfirmations = createAgentEntity('test', {
      importance: 5,
      confirmationCount: 10, // +100% strength
      lastAccessedAt: new Date().toISOString(),
    });
    const entityWithoutConfirmations = createAgentEntity('test2', {
      importance: 5,
      confirmationCount: 0,
      lastAccessedAt: new Date().toISOString(),
    });

    const effectiveWith = decay.calculateEffectiveImportance(entityWithConfirmations);
    const effectiveWithout = decay.calculateEffectiveImportance(entityWithoutConfirmations);

    expect(effectiveWith).toBeGreaterThan(effectiveWithout);
  });

  it('should apply strength multiplier from access count', () => {
    const decay = new DecayEngine(storage, tracker);
    const entityWithAccesses = createAgentEntity('test', {
      importance: 5,
      accessCount: 100, // +1% strength per 100
      lastAccessedAt: new Date().toISOString(),
    });
    const entityWithoutAccesses = createAgentEntity('test2', {
      importance: 5,
      accessCount: 0,
      lastAccessedAt: new Date().toISOString(),
    });

    const effectiveWith = decay.calculateEffectiveImportance(entityWithAccesses);
    const effectiveWithout = decay.calculateEffectiveImportance(entityWithoutAccesses);

    expect(effectiveWith).toBeGreaterThan(effectiveWithout);
  });

  it('should respect minimum importance floor', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 1, // Very short half-life
      minImportance: 0.5,
    });

    // Entity accessed long ago
    const entity = createAgentEntity('test', {
      importance: 1,
      lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(), // 1000 hours ago
    });

    const effective = decay.calculateEffectiveImportance(entity);
    expect(effective).toBeGreaterThanOrEqual(0.5);
  });

  it('should use createdAt if lastAccessedAt is not available', () => {
    const decay = new DecayEngine(storage, tracker);
    const entity = createAgentEntity('test', {
      importance: 5,
      lastAccessedAt: undefined,
      createdAt: new Date().toISOString(),
    });

    const effective = decay.calculateEffectiveImportance(entity);
    expect(effective).toBeGreaterThan(0);
  });

  it('should return base importance with floor if no timestamps', () => {
    const decay = new DecayEngine(storage, tracker, { minImportance: 0.5 });
    const entity = createAgentEntity('test', {
      importance: 3,
      lastAccessedAt: undefined,
      createdAt: undefined,
    });

    const effective = decay.calculateEffectiveImportance(entity);
    expect(effective).toBe(3); // base importance since no decay applies
  });

  it('should disable importance modulation when configured', () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const decayWithMod = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      importanceModulation: true,
    });
    const decayWithoutMod = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      importanceModulation: false,
    });

    // High importance entity accessed 24 hours ago
    const entity = createAgentEntity('test', {
      importance: 10, // High importance should slow decay with modulation
      lastAccessedAt: new Date(now - 24 * 60 * 60 * 1000).toISOString(),
    });

    const effectiveWithMod = decayWithMod.calculateEffectiveImportance(entity);
    const effectiveWithoutMod = decayWithoutMod.calculateEffectiveImportance(entity);

    // With modulation, high importance should slow decay
    expect(effectiveWithMod).toBeGreaterThan(effectiveWithoutMod);
  });

  it('should disable access modulation when configured', () => {
    const decayWithMod = new DecayEngine(storage, tracker, { accessModulation: true });
    const decayWithoutMod = new DecayEngine(storage, tracker, { accessModulation: false });

    const entity = createAgentEntity('test', {
      importance: 5,
      confirmationCount: 10,
      accessCount: 100,
      lastAccessedAt: new Date().toISOString(),
    });

    const effectiveWithMod = decayWithMod.calculateEffectiveImportance(entity);
    const effectiveWithoutMod = decayWithoutMod.calculateEffectiveImportance(entity);

    // With access modulation, confirmations and accesses should boost importance
    expect(effectiveWithMod).toBeGreaterThan(effectiveWithoutMod);
  });
});

// ==================== getDecayedMemories Tests ====================

describe('DecayEngine.getDecayedMemories', () => {
  let storage: IGraphStorage;
  let tracker: AccessTracker;

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return empty array when no memories', async () => {
    storage = createMockStorage([]);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const decayed = await decay.getDecayedMemories(1.0);
    expect(decayed).toEqual([]);
  });

  it('should return empty array when all memories above threshold', async () => {
    const entities = [
      createAgentEntity('entity1', { importance: 5, lastAccessedAt: new Date().toISOString() }),
      createAgentEntity('entity2', { importance: 8, lastAccessedAt: new Date().toISOString() }),
    ];
    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const decayed = await decay.getDecayedMemories(0.1);
    expect(decayed).toEqual([]);
  });

  it('should return decayed memories below threshold', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      // Fresh entity - high effective importance
      createAgentEntity('fresh', {
        importance: 5,
        lastAccessedAt: new Date().toISOString(),
      }),
      // Old entity - low effective importance
      createAgentEntity('old', {
        importance: 1,
        lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(), // Very old
      }),
    ];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.05,
    });

    const decayed = await decay.getDecayedMemories(1.0);

    // Old entity should be decayed below 1.0
    expect(decayed.some((e) => e.name === 'old')).toBe(true);
    // Fresh entity should not be included
    expect(decayed.some((e) => e.name === 'fresh')).toBe(false);
  });

  it('should skip non-AgentEntity entities', async () => {
    // Create a regular entity without memoryType
    const entities = [
      { name: 'regular', entityType: 'test', observations: [] },
    ] as unknown as AgentEntity[];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const decayed = await decay.getDecayedMemories(10);
    expect(decayed).toEqual([]);
  });
});

// ==================== getMemoriesAtRisk Tests ====================

describe('DecayEngine.getMemoriesAtRisk', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return memories between minImportance and threshold', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      // Fresh - above threshold
      createAgentEntity('fresh', {
        importance: 5,
        lastAccessedAt: new Date().toISOString(),
      }),
      // At risk - between min and threshold
      createAgentEntity('atRisk', {
        importance: 2,
        lastAccessedAt: new Date(now - 100 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    const storage = createMockStorage(entities);
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.1,
    });

    const atRisk = await decay.getMemoriesAtRisk(3.0);

    // atRisk should have decayed but not below min
    expect(atRisk.length).toBeGreaterThan(0);
  });
});

// ==================== reinforceMemory Tests ====================

describe('DecayEngine.reinforceMemory', () => {
  let storage: IGraphStorage;
  let tracker: AccessTracker;

  beforeEach(() => {
    const entity = createAgentEntity('test_entity', {
      confirmationCount: 5,
      confidence: 0.5,
    });
    storage = createMockStorage([entity]);
    tracker = new AccessTracker(storage);
  });

  it('should throw error for non-existent entity', async () => {
    const decay = new DecayEngine(storage, tracker);

    await expect(decay.reinforceMemory('non_existent')).rejects.toThrow(
      'Entity not found: non_existent'
    );
  });

  it('should update lastAccessedAt to reset decay', async () => {
    const decay = new DecayEngine(storage, tracker);

    await decay.reinforceMemory('test_entity');

    expect(storage.updateEntity).toHaveBeenCalledWith(
      'test_entity',
      expect.objectContaining({
        lastAccessedAt: expect.any(String),
      })
    );
  });

  it('should increment confirmationCount by default', async () => {
    const decay = new DecayEngine(storage, tracker);

    await decay.reinforceMemory('test_entity');

    expect(storage.updateEntity).toHaveBeenCalledWith(
      'test_entity',
      expect.objectContaining({
        confirmationCount: 6, // 5 + 1
      })
    );
  });

  it('should increment confirmationCount by custom amount', async () => {
    const decay = new DecayEngine(storage, tracker);

    await decay.reinforceMemory('test_entity', { confirmationBoost: 5 });

    expect(storage.updateEntity).toHaveBeenCalledWith(
      'test_entity',
      expect.objectContaining({
        confirmationCount: 10, // 5 + 5
      })
    );
  });

  it('should boost confidence when specified', async () => {
    const decay = new DecayEngine(storage, tracker);

    await decay.reinforceMemory('test_entity', { confidenceBoost: 0.2 });

    expect(storage.updateEntity).toHaveBeenCalledWith(
      'test_entity',
      expect.objectContaining({
        confidence: 0.7, // 0.5 + 0.2
      })
    );
  });

  it('should cap confidence at 1.0', async () => {
    // Create entity with high confidence
    const entity = createAgentEntity('high_conf', { confidence: 0.9 });
    storage = createMockStorage([entity]);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    await decay.reinforceMemory('high_conf', { confidenceBoost: 0.5 });

    expect(storage.updateEntity).toHaveBeenCalledWith(
      'high_conf',
      expect.objectContaining({
        confidence: 1.0, // Capped
      })
    );
  });

  it('should record access via AccessTracker', async () => {
    const decay = new DecayEngine(storage, tracker);
    const recordAccessSpy = vi.spyOn(tracker, 'recordAccess');

    await decay.reinforceMemory('test_entity');

    expect(recordAccessSpy).toHaveBeenCalledWith('test_entity', {
      retrievalMethod: 'direct',
    });
  });
});

// ==================== applyDecay Tests ====================

describe('DecayEngine.applyDecay', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return statistics for batch operation', async () => {
    const entities = [
      createAgentEntity('entity1', {
        importance: 5,
        lastAccessedAt: new Date().toISOString(),
      }),
      createAgentEntity('entity2', {
        importance: 8,
        lastAccessedAt: new Date().toISOString(),
      }),
    ];

    const storage = createMockStorage(entities);
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const result = await decay.applyDecay();

    expect(result.entitiesProcessed).toBe(2);
    expect(result.processingTimeMs).toBeGreaterThanOrEqual(0);
    expect(result.averageDecay).toBeGreaterThanOrEqual(0);
    expect(result.averageDecay).toBeLessThanOrEqual(1);
  });

  it('should count memories at risk', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      // Moderately decayed
      createAgentEntity('atRisk', {
        importance: 2,
        lastAccessedAt: new Date(now - 50 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    const storage = createMockStorage(entities);
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.1,
    });

    const result = await decay.applyDecay();

    expect(result.memoriesAtRisk).toBeGreaterThanOrEqual(0);
  });

  it('should return zero for empty graph', async () => {
    const storage = createMockStorage([]);
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const result = await decay.applyDecay();

    expect(result.entitiesProcessed).toBe(0);
    expect(result.averageDecay).toBe(0);
    expect(result.memoriesAtRisk).toBe(0);
  });
});

// ==================== forgetWeakMemories Tests ====================

describe('DecayEngine.forgetWeakMemories', () => {
  let storage: IGraphStorage;
  let tracker: AccessTracker;

  afterEach(() => {
    vi.useRealTimers();
  });

  it('should return empty result when no memories below threshold', async () => {
    const entities = [
      createAgentEntity('strong', {
        importance: 10,
        lastAccessedAt: new Date().toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 1.0,
      dryRun: true,
    });

    expect(result.memoriesForgotten).toBe(0);
    expect(result.forgottenNames).toEqual([]);
    expect(result.dryRun).toBe(true);
  });

  it('should identify memories below threshold in dry-run mode', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('strong', {
        importance: 10,
        lastAccessedAt: new Date().toISOString(),
      }),
      createAgentEntity('weak', {
        importance: 0.5,
        lastAccessedAt: new Date(now - 500 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 5.0,
      dryRun: true,
    });

    expect(result.forgottenNames).toContain('weak');
    expect(result.forgottenNames).not.toContain('strong');
    expect(result.memoriesForgotten).toBe(1);
    expect(result.dryRun).toBe(true);
  });

  it('should not delete in dry-run mode', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('weak', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    // Add saveGraph + deleteEntities mocks
    storage.saveGraph = vi.fn(async () => {});
    storage.deleteEntities = vi.fn(async () => ({ deletedEntities: [], deletedRelations: [] }));

    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 5.0,
      dryRun: true,
    });

    expect(storage.saveGraph).not.toHaveBeenCalled();
    expect(storage.deleteEntities).not.toHaveBeenCalled();
  });

  it('should actually delete in non-dry-run mode', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('weak', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    storage.saveGraph = vi.fn(async () => {});
    storage.deleteEntities = vi.fn(async () => ({ deletedEntities: [], deletedRelations: [] }));

    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 5.0,
      dryRun: false,
    });

    expect(storage.deleteEntities).toHaveBeenCalledWith(['weak']);
    expect(storage.saveGraph).not.toHaveBeenCalled();
    expect(result.dryRun).toBe(false);
  });

  it('should respect olderThanHours filter', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      // Old and weak - should be forgotten
      createAgentEntity('oldWeak', {
        importance: 0.1,
        createdAt: new Date(now - 200 * 60 * 60 * 1000).toISOString(),
        lastAccessedAt: new Date(now - 200 * 60 * 60 * 1000).toISOString(),
      }),
      // Young and weak - should be protected by age
      createAgentEntity('youngWeak', {
        importance: 0.1,
        createdAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
        lastAccessedAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    storage.saveGraph = vi.fn(async () => {});
    storage.deleteEntities = vi.fn(async () => ({ deletedEntities: [], deletedRelations: [] }));

    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 10.0,
      olderThanHours: 100, // Must be older than 100 hours
      dryRun: true,
    });

    expect(result.forgottenNames).toContain('oldWeak');
    expect(result.forgottenNames).not.toContain('youngWeak');
    expect(result.memoriesTooYoung).toBe(1);
  });

  it('should respect excludeTags protection', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('protectedWeak', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 500 * 60 * 60 * 1000).toISOString(),
        tags: ['important', 'preserve'],
      }),
      createAgentEntity('unprotectedWeak', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 500 * 60 * 60 * 1000).toISOString(),
        tags: ['temporary'],
      }),
    ];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 10.0,
      excludeTags: ['important', 'permanent'],
      dryRun: true,
    });

    expect(result.forgottenNames).not.toContain('protectedWeak');
    expect(result.forgottenNames).toContain('unprotectedWeak');
    expect(result.memoriesProtected).toBe(1);
  });

  it('should be case-insensitive for tag matching', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('mixedCaseTags', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 500 * 60 * 60 * 1000).toISOString(),
        tags: ['IMPORTANT', 'Protected'],
      }),
    ];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 10.0,
      excludeTags: ['important'],
      dryRun: true,
    });

    expect(result.forgottenNames).not.toContain('mixedCaseTags');
    expect(result.memoriesProtected).toBe(1);
  });

  it('should skip non-AgentEntity records', async () => {
    const entities = [
      { name: 'regularEntity', entityType: 'test', observations: [] },
    ] as unknown as AgentEntity[];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 10.0,
      dryRun: true,
    });

    expect(result.memoriesForgotten).toBe(0);
  });

  it('should combine all filters correctly', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      // Should be forgotten: old, weak, no protected tags
      createAgentEntity('candidate', {
        importance: 0.1,
        createdAt: new Date(now - 200 * 60 * 60 * 1000).toISOString(),
        lastAccessedAt: new Date(now - 200 * 60 * 60 * 1000).toISOString(),
        tags: ['temporary'],
      }),
      // Should NOT be forgotten: protected by tag
      createAgentEntity('protectedByTag', {
        importance: 0.1,
        createdAt: new Date(now - 200 * 60 * 60 * 1000).toISOString(),
        lastAccessedAt: new Date(now - 200 * 60 * 60 * 1000).toISOString(),
        tags: ['permanent'],
      }),
      // Should NOT be forgotten: too young
      createAgentEntity('tooYoung', {
        importance: 0.1,
        createdAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
        lastAccessedAt: new Date(now - 10 * 60 * 60 * 1000).toISOString(),
      }),
      // Should NOT be forgotten: above threshold
      createAgentEntity('aboveThreshold', {
        importance: 10,
        lastAccessedAt: new Date().toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 5.0,
      olderThanHours: 100,
      excludeTags: ['permanent'],
      dryRun: true,
    });

    expect(result.forgottenNames).toEqual(['candidate']);
    expect(result.memoriesForgotten).toBe(1);
    expect(result.memoriesProtected).toBe(1);
    expect(result.memoriesTooYoung).toBe(1);
  });

  it('should default dryRun to false when not specified', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('weak', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(),
      }),
    ];

    storage = createMockStorage(entities);
    storage.saveGraph = vi.fn(async () => {});
    storage.deleteEntities = vi.fn(async () => ({ deletedEntities: [], deletedRelations: [] }));

    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    const result = await decay.forgetWeakMemories({
      effectiveImportanceThreshold: 5.0,
    });

    expect(result.dryRun).toBe(false);
    expect(storage.deleteEntities).toHaveBeenCalledWith(['weak']);
    expect(storage.saveGraph).not.toHaveBeenCalled();
  });

  it('falls back to a full saveGraph rewrite when the backend has no deleteEntities', async () => {
    vi.useFakeTimers();
    const now = Date.now();
    vi.setSystemTime(now);

    const entities = [
      createAgentEntity('weak', {
        importance: 0.1,
        lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(),
      }),
      createAgentEntity('strong', { importance: 9.0, lastAccessedAt: new Date(now).toISOString() }),
    ];

    storage = createMockStorage(entities);
    storage.saveGraph = vi.fn(async () => {});
    // No deleteEntities member: legacy backend path.

    tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 24,
      minImportance: 0.01,
    });

    await decay.forgetWeakMemories({ effectiveImportanceThreshold: 5.0 });

    expect(storage.saveGraph).toHaveBeenCalledTimes(1);
    const saved = (storage.saveGraph as ReturnType<typeof vi.fn>).mock.calls[0][0] as {
      entities: AgentEntity[];
    };
    expect(saved.entities.map((e) => e.name)).toEqual(['strong']);
  });
});

// ==================== getConfig Tests ====================

describe('DecayEngine.getConfig', () => {
  it('should return readonly copy of config', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      halfLifeHours: 100,
    });

    const config1 = decay.getConfig();
    const config2 = decay.getConfig();

    expect(config1).toEqual(config2);
    expect(config1).not.toBe(config2); // Different object references
    expect(config1.halfLifeHours).toBe(100);
  });
});

// ==================== PRD Effective Importance Tests (v1.12.0) ====================

describe('DecayEngine.calculatePrdEffectiveImportance', () => {
  function makeEntity(overrides: Partial<AgentEntity> = {}): AgentEntity {
    const now = new Date().toISOString();
    return {
      name: 'turn-1',
      entityType: 'memory_turn',
      observations: ['hello world example content'],
      createdAt: now,
      lastModified: now,
      lastAccessedAt: now,
      memoryType: 'episodic',
      accessCount: 0,
      confidence: 0.8,
      confirmationCount: 0,
      visibility: 'private',
      importance: 5,
      ...overrides,
    } as AgentEntity;
  }

  it('returns the auto-scaled PRD importance when no decay applies (now=createdAt, no query)', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);
    const entity = makeEntity({ importance: 5 });
    // memoryjs 5/10 → PRD 1.0 + 0.5*2.0 = 2.0; recency=1, freshness=1, no boost.
    const score = decay.calculatePrdEffectiveImportance(
      entity,
      undefined,
      Date.parse(entity.createdAt!),
    );
    expect(score).toBeCloseTo(2.0, 5);
  });

  it('decays with age (lower score when older)', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, { halfLifeHours: 1 });
    const t0 = Date.parse('2026-01-01T00:00:00Z');
    const entity = makeEntity({
      importance: 5,
      createdAt: '2026-01-01T00:00:00Z',
      lastAccessedAt: '2026-01-01T00:00:00Z',
    });
    const fresh = decay.calculatePrdEffectiveImportance(entity, undefined, t0);
    const oneHourLater = decay.calculatePrdEffectiveImportance(entity, undefined, t0 + 3600 * 1000);
    expect(oneHourLater).toBeLessThan(fresh);
    // halfLifeHours=1 → recency = 1/2 after 1h; freshness term reduces further.
    expect(oneHourLater).toBeLessThan(fresh / 2);
  });

  it('relevance boost adds when query tokens overlap', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);
    const entity = makeEntity({ observations: ['the quick brown fox'] });
    const t0 = Date.parse(entity.createdAt!);
    const noQuery = decay.calculatePrdEffectiveImportance(entity, undefined, t0);
    const overlap = decay.calculatePrdEffectiveImportance(entity, 'quick fox', t0);
    expect(overlap).toBeGreaterThan(noQuery);
  });

  it('relevance boost is zero when no overlap', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);
    const entity = makeEntity({ observations: ['the quick brown fox'] });
    const t0 = Date.parse(entity.createdAt!);
    const noOverlap = decay.calculatePrdEffectiveImportance(entity, 'lorem ipsum', t0);
    const noQuery = decay.calculatePrdEffectiveImportance(entity, undefined, t0);
    expect(noOverlap).toBeCloseTo(noQuery, 5);
  });

  it('auto-scales memoryjs importance [0,10] to PRD [1.0, 3.0]', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);
    const t0 = Date.parse('2026-01-01T00:00:00Z');
    const at0 = makeEntity({ importance: 0, createdAt: '2026-01-01T00:00:00Z', lastAccessedAt: '2026-01-01T00:00:00Z' });
    const at5 = makeEntity({ importance: 5, createdAt: '2026-01-01T00:00:00Z', lastAccessedAt: '2026-01-01T00:00:00Z' });
    const at10 = makeEntity({ importance: 10, createdAt: '2026-01-01T00:00:00Z', lastAccessedAt: '2026-01-01T00:00:00Z' });
    expect(decay.calculatePrdEffectiveImportance(at0, undefined, t0)).toBeCloseTo(1.0, 5);
    expect(decay.calculatePrdEffectiveImportance(at5, undefined, t0)).toBeCloseTo(2.0, 5);
    expect(decay.calculatePrdEffectiveImportance(at10, undefined, t0)).toBeCloseTo(3.0, 5);
  });

  it('exposes prdMinImportanceThreshold from config (default 0.1)', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);
    expect(decay.prdMinImportanceThreshold).toBe(0.1);
  });

  it('respects an overridden minImportanceThreshold', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, { minImportanceThreshold: 0.5 });
    expect(decay.prdMinImportanceThreshold).toBe(0.5);
  });

  it('accepts decayRate / freshnessCoefficient / relevanceWeight overrides', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker, {
      decayRate: 0.001,
      freshnessCoefficient: 0.005,
      relevanceWeight: 0.5,
    });
    const cfg = decay.getConfig() as DecayEngineConfig;
    expect(cfg.decayRate).toBe(0.001);
    expect(cfg.freshnessCoefficient).toBe(0.005);
    expect(cfg.relevanceWeight).toBe(0.5);
  });

  it('does not affect legacy calculateEffectiveImportance (formula preserved)', () => {
    const storage = createMockStorage();
    const tracker = new AccessTracker(storage);
    const decay = new DecayEngine(storage, tracker);
    const entity = makeEntity({ importance: 7 });
    const legacy = decay.calculateEffectiveImportance(entity);
    expect(legacy).toBeGreaterThan(0);
    expect(legacy).toBeLessThanOrEqual(10);
    const prd = decay.calculatePrdEffectiveImportance(entity);
    expect(prd).toBeGreaterThan(0);
  });
});

describe('DecayEngine.getDecayedMemories and getMemoriesAtRisk (pins)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('select memories on each side of the thresholds', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    const now = '2026-01-01T00:00:00.000Z';
    vi.setSystemTime(new Date(now));
    const storage = createMockStorage([
      createAgentEntity('below-floor', { importance: 0.05, lastAccessedAt: now, createdAt: now }),
      createAgentEntity('at-risk-low', { importance: 2.5, lastAccessedAt: now, createdAt: now }),
      createAgentEntity('at-risk-high', { importance: 2.99, lastAccessedAt: now, createdAt: now }),
      createAgentEntity('on-threshold', { importance: 3, lastAccessedAt: now, createdAt: now }),
      createAgentEntity('high', { importance: 7, lastAccessedAt: now, createdAt: now }),
    ]);
    const decay = new DecayEngine(storage, new AccessTracker(storage));

    expect((await decay.getDecayedMemories(3)).map((e) => e.name)).toStrictEqual(['below-floor', 'at-risk-low', 'at-risk-high']);
    expect((await decay.getMemoriesAtRisk(3)).map((e) => e.name)).toStrictEqual(['below-floor', 'at-risk-low', 'at-risk-high']);
  });
});

describe('DecayEngine.getMemoriesAtRisk reads its floor late (pins)', () => {
  it('uses the minImportance that is set when the graph has loaded', async () => {
    const now = new Date().toISOString();
    const storage = createMockStorage([
      createAgentEntity('low', { importance: 2, lastAccessedAt: now, createdAt: now }),
    ]);
    const decay = new DecayEngine(storage, new AccessTracker(storage), { minImportance: 5 });
    vi.mocked(storage.loadGraph).mockImplementation(async () => {
      (decay as unknown as { config: { minImportance: number } }).config.minImportance = 0.1;
      return { entities: [createAgentEntity('low', { importance: 2, lastAccessedAt: now, createdAt: now })], relations: [] };
    });

    expect((await decay.getMemoriesAtRisk(3)).map((e) => e.name)).toStrictEqual(['low']);
  });
});

describe('DecayEngine half-life factors (pins)', () => {
  const now = '2026-01-02T00:00:00.000Z';
  const hoursBefore = (hours: number) => new Date(Date.parse(now) - hours * 60 * 60 * 1000).toISOString();

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'] });
    vi.setSystemTime(new Date(now));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('calculateDecayFactorStatic at 24 hours with a 24 hour half-life', () => {
    expect(DecayEngine.calculateDecayFactorStatic(hoursBefore(24), 24)).toBe(0.5);
  });

  it('calculateDecayFactor at 1 hour with a 168 hour half-life', () => {
    const storage = createMockStorage([]);
    const decay = new DecayEngine(storage, new AccessTracker(storage));
    expect(decay.calculateDecayFactor(hoursBefore(1), 168)).toBe(0.9958826236582974);
  });

  describe('forgetWeakMemories on a real GraphStorage', () => {
    it('deletes the forgotten entity and its relations, and survives reload', async () => {
      vi.useFakeTimers();
      const now = Date.now();
      vi.setSystemTime(now);
      const dir = makeTempDir('decay-forget-');
      const file = path.join(dir, 'memory.jsonl');
      try {
        const gs = new GraphStorage(file);
        await gs.appendEntity(createAgentEntity('weak', {
          importance: 0.1,
          lastAccessedAt: new Date(now - 1000 * 60 * 60 * 1000).toISOString(),
        }) as Entity);
        await gs.appendEntity(createAgentEntity('strong', { importance: 9.0 }) as Entity);
        await gs.appendRelation({ from: 'weak', to: 'strong', relationType: 'knows' });
        await gs.appendRelation({ from: 'strong', to: 'strong', relationType: 'self' });

        const decay = new DecayEngine(gs, new AccessTracker(gs), {
          halfLifeHours: 24,
          minImportance: 0.01,
        });
        const result = await decay.forgetWeakMemories({ effectiveImportanceThreshold: 5.0 });
        expect(result.forgottenNames).toEqual(['weak']);

        expect(gs.getEntityByName('weak')).toBeFalsy();
        const live = await gs.loadGraph();
        expect(live.relations.some((r) => r.from === 'weak' || r.to === 'weak')).toBe(false);
        expect(live.relations.some((r) => r.relationType === 'self')).toBe(true);

        // Reload from disk: the deletion must be durable.
        gs.clearCache();
        const reloaded = await gs.loadGraph();
        expect(reloaded.entities.map((e) => e.name)).toEqual(['strong']);
        expect(reloaded.relations.some((r) => r.from === 'weak' || r.to === 'weak')).toBe(false);
      } finally {
        removeTempDir(dir);
      }
    });
  });
});
