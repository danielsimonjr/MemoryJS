/**
 * Lazy-once identity for the facade getters that build one object on first
 * access. Each getter returns an object, builds it once, and returns the same
 * object on every later access.
 */

import { describe, it, expect, afterEach } from 'vitest';
import { ManagerContext } from '../../../../src/core/ManagerContext.js';
import { makeTempJsonlPath, cleanupTempDirs } from '../../../helpers/tempStorage.js';

afterEach(() => {
  cleanupTempDirs();
});

/** Lazy getters on `ManagerContext` that return a facade's single cached instance. */
const LAZY_GETTERS = [
  // AgentBookkeepingFacade
  'freshnessManager',
  'heuristicManager',
  'observationDedupManager',
  'exclusionManager',
  'decisionManager',
  'projectContextManager',
  'spellChecker',
  'toolAffordanceManager',
  'toolCallObserver',
  // AgentCognitionFacade
  'procedureManager',
  'eventManager',
  'failureManager',
  'plan',
  'reflectionManager',
  'causalReasoner',
  'worldModelManager',
  'activeRetrieval',
  // AgentMemoryFacade
  'trajectoryCompressor',
  'experienceExtractor',
  'patternDetector',
  'decayEngine',
  'salienceEngine',
  'memoryFormatter',
  'artifactManager',
  // KnowledgeGovernanceFacade
  'instructionSets',
  'knowledgeRepository',
  'roleAssignmentStore',
  'rbacMiddleware',
  // SearchFacade
  'temporalSearch',
  'factExtractor',
] as const;

describe('facade lazy getters build once', () => {
  it.each(LAZY_GETTERS)('ctx.%s returns the same object on every access', name => {
    const ctx = new ManagerContext(makeTempJsonlPath());
    const first: unknown = ctx[name];
    expect(first).toBeTypeOf('object');
    expect(first).not.toBeNull();
    expect(ctx[name]).toBe(first);
    expect(ctx[name]).toBe(first);
  });

  it('two contexts do not share a lazy instance', () => {
    const a = new ManagerContext(makeTempJsonlPath());
    const b = new ManagerContext(makeTempJsonlPath());
    for (const name of LAZY_GETTERS) {
      expect(a[name]).not.toBe(b[name]);
    }
  });
});
