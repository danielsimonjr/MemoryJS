/**
 * 3B.4 — ProcedureManager Tests
 *
 * Covers store roundtrip, step sequencer cursor + fallback, manager
 * add/get/getStep/getNextStep, matchProcedure ranking, and
 * refineProcedure EWMA update.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { RelationManager } from '../../../src/core/RelationManager.js';
import {
  ProcedureManager,
  StepSequencer,
  decodeProcedure,
  PROCEDURE_ENTITY_TYPE,
} from '../../../src/agent/procedural/index.js';
import type { Procedure } from '../../../src/types/procedure.js';

describe('3B.4 Procedural Memory', () => {
  let testDir: string;
  let storage: GraphStorage;
  let entityManager: EntityManager;
  let relationManager: RelationManager;
  let manager: ProcedureManager;

  beforeEach(async () => {
    testDir = join(tmpdir(), `proc-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    storage = new GraphStorage(join(testDir, 'memory.jsonl'));
    entityManager = new EntityManager(storage);
    relationManager = new RelationManager(storage);
    manager = new ProcedureManager(entityManager, relationManager);
  });

  afterEach(async () => {
    try { await fs.rm(testDir, { recursive: true, force: true }); } catch { /* */ }
  });

  // -------- Manager.addProcedure / getProcedure --------
  describe('addProcedure / getProcedure', () => {
    it('refuses two steps with one order before it writes anything', async () => {
      await expect(manager.addProcedure({
        id: 'proc-twice',
        steps: [
          { order: 1, action: 'a', parameters: {} },
          { order: 1, action: 'b', parameters: {} },
        ],
      })).rejects.toThrow(/appears more than once/);
      expect(await manager.getProcedure('proc-twice')).toBeFalsy();
    });

    it('persists steps and metadata through entity storage', async () => {
      const proc = await manager.addProcedure({
        name: 'reset-password',
        description: 'Send a reset link, confirm, set new password.',
        steps: [
          { order: 1, action: 'send-email', parameters: { template: 'reset' } },
          { order: 2, action: 'verify-token', parameters: {} },
          { order: 3, action: 'persist-password', parameters: {} },
        ],
        triggers: ['password reset', 'forgot password'],
      });
      expect(proc.id).toMatch(/^proc-/);

      const loaded = await manager.getProcedure(proc.id);
      expect(loaded).not.toBeNull();
      expect(loaded?.steps).toHaveLength(3);
      expect(loaded?.steps[0].action).toBe('send-email');
      expect(loaded?.triggers).toEqual(['password reset', 'forgot password']);
    });

    it('returns undefined for unknown id', async () => {
      expect(await manager.getProcedure('does-not-exist')).toBeUndefined();
    });

    it('adding an existing id replaces the stored procedure (upsert)', async () => {
      await manager.addProcedure({
        id: 'proc-upsert',
        description: 'first body',
        steps: [{ order: 1, action: 'a', parameters: {} }],
        triggers: ['first'],
      });
      const second = await manager.addProcedure({
        id: 'proc-upsert',
        description: 'second body',
        steps: [
          { order: 1, action: 'x', parameters: {} },
          { order: 2, action: 'y', parameters: {} },
          { order: 3, action: 'z', parameters: {} },
        ],
        triggers: ['second'],
      });

      const loaded = await manager.getProcedure('proc-upsert');
      expect(loaded?.description).toBe('second body');
      expect(loaded?.triggers).toEqual(['second']);
      expect(loaded?.steps.map(s => s.action)).toEqual(['x', 'y', 'z']);
      expect(loaded?.steps).toHaveLength(second.steps.length);
    });

    it('a shorter replacement leaves no step of the first procedure', async () => {
      await manager.addProcedure({
        id: 'proc-shrink',
        steps: [
          { order: 1, action: 'a', parameters: {} },
          { order: 2, action: 'b', parameters: {} },
          { order: 3, action: 'c', parameters: {} },
        ],
      });
      await manager.addProcedure({
        id: 'proc-shrink',
        steps: [{ order: 1, action: 'only', parameters: {} }],
      });

      const loaded = await manager.getProcedure('proc-shrink');
      expect(loaded?.steps.map(s => s.action)).toEqual(['only']);
      expect(await entityManager.getEntity('proc-shrink::step-2')).toBeNull();
    });

    it('a replacement that fails validation leaves the old procedure intact', async () => {
      await manager.addProcedure({
        id: 'proc-keep',
        description: 'old body',
        steps: [
          { order: 1, action: 'a', parameters: {} },
          { order: 2, action: 'b', parameters: {} },
        ],
        triggers: ['old'],
      });
      await expect(
        manager.addProcedure({
          id: 'proc-keep',
          description: 'new body',
          steps: [{ order: 1, action: 'x', parameters: { big: 'p'.repeat(6000) } }],
          triggers: ['new'],
        }),
      ).rejects.toThrow();

      const loaded = await manager.getProcedure('proc-keep');
      expect(loaded?.description).toBe('old body');
      expect(loaded?.triggers).toEqual(['old']);
      expect(loaded?.steps.map(s => s.action)).toEqual(['a', 'b']);
    });

    it('a write failure after the old steps are deleted restores the old procedure', async () => {
      await manager.addProcedure({
        id: 'proc-restore',
        description: 'old body',
        steps: [
          { order: 1, action: 'a', parameters: {}, fallback: { order: 1, action: 'a-fb', parameters: {} } },
          { order: 2, action: 'b', parameters: {} },
        ],
      });
      const original = relationManager.createRelations.bind(relationManager);
      let calls = 0;
      relationManager.createRelations = (async (...args: Parameters<typeof original>) => {
        calls += 1;
        if (calls === 1) throw new Error('injected relation failure');
        return original(...args);
      }) as typeof relationManager.createRelations;
      await expect(
        manager.addProcedure({
          id: 'proc-restore',
          description: 'new body',
          steps: [{ order: 7, action: 'x', parameters: {} }],
        }),
      ).rejects.toThrow('injected relation failure');
      relationManager.createRelations = original;

      const loaded = await manager.getProcedure('proc-restore');
      expect(loaded?.description).toBe('old body');
      expect(loaded?.steps.map(s => s.action)).toEqual(['a', 'b']);
      expect(loaded?.steps[0].fallback?.action).toBe('a-fb');
      expect(await entityManager.getEntity('proc-restore::step-7')).toBeNull();
    });

    it('parallel adds on one id store exactly one of the procedures', async () => {
      const first = {
        description: 'first',
        steps: [
          { order: 1, action: 'a1', parameters: {} },
          { order: 2, action: 'a2', parameters: {} },
          { order: 3, action: 'a3', parameters: {} },
        ],
      };
      const second = {
        description: 'second',
        steps: [
          { order: 11, action: 'b1', parameters: {} },
          { order: 12, action: 'b2', parameters: {} },
        ],
      };
      for (const id of ['proc-race-new', 'proc-race-old']) {
        if (id === 'proc-race-old') {
          await manager.addProcedure({ id, steps: [{ order: 9, action: 'z', parameters: {} }] });
        }
        await Promise.all([
          manager.addProcedure({ id, ...first }),
          manager.addProcedure({ id, ...second }),
          manager.addProcedure({ id, ...first }),
        ]);
        const loaded = await manager.getProcedure(id);
        const winner = loaded?.description === 'first' ? first : second;
        expect(loaded?.steps.map(s => s.action)).toEqual(winner.steps.map(s => s.action));
        const stepEntities = (await entityManager.listEntities({ entityType: 'procedure-step' }))
          .filter(e => e.name.startsWith(`${id}::`));
        expect(stepEntities).toHaveLength(winner.steps.length);
      }
    });

    it('throws when a non-procedure entity has the id, and changes nothing', async () => {
      await entityManager.createEntities([
        { name: 'deploy', entityType: 'project', observations: ['a project'] },
      ]);
      await expect(
        manager.addProcedure({
          id: 'deploy',
          steps: [{ order: 1, action: 'ship', parameters: {} }],
        }),
      ).rejects.toThrow(/not a procedure/);
      expect(await entityManager.getEntity('deploy::step-1')).toBeNull();
      const project = await entityManager.getEntity('deploy');
      expect(project?.entityType).toBe('project');
      expect(project?.observations).toEqual(['a project']);
      expect(await relationManager.getRelations('deploy')).toEqual([]);
    });

    it('throws when steps is omitted', async () => {
      await expect(manager.addProcedure({ name: 'bad' })).rejects.toThrow();
    });

    it('underlying entity has entityType = procedure', async () => {
      const proc = await manager.addProcedure({
        name: 'p',
        steps: [{ order: 1, action: 'a', parameters: {} }],
      });
      const entity = await entityManager.getEntity(proc.id);
      expect(entity?.entityType).toBe(PROCEDURE_ENTITY_TYPE);
    });
  });

  // -------- Stateless step access --------
  describe('getStep / getNextStep', () => {
    let procId: string;
    beforeEach(async () => {
      const p = await manager.addProcedure({
        name: 'test',
        steps: [
          { order: 1, action: 'a', parameters: {} },
          { order: 2, action: 'b', parameters: {} },
          { order: 3, action: 'c', parameters: {} },
        ],
      });
      procId = p.id;
    });

    it('getStep returns the step matching `order`', async () => {
      const step = await manager.getStep(procId, 2);
      expect(step?.action).toBe('b');
    });

    it('getStep returns null for unknown order', async () => {
      expect(await manager.getStep(procId, 99)).toBeNull();
    });

    it('getNextStep returns the next step in order', async () => {
      const step = await manager.getNextStep(procId, 1);
      expect(step?.action).toBe('b');
    });

    it('getNextStep returns null at the end', async () => {
      expect(await manager.getNextStep(procId, 3)).toBeNull();
    });
  });

  // -------- StepSequencer --------
  describe('StepSequencer', () => {
    function makeProc(steps: Procedure['steps']): Procedure {
      return {
        id: 'p', name: 'p', description: '', steps,
      };
    }

    it('cursor starts at step 1, advances to 2 then 3 then null', () => {
      const seq = new StepSequencer(makeProc([
        { order: 1, action: 'a', parameters: {} },
        { order: 2, action: 'b', parameters: {} },
        { order: 3, action: 'c', parameters: {} },
      ]));
      expect(seq.current()?.action).toBe('a');
      expect(seq.next()?.action).toBe('b');
      expect(seq.next()?.action).toBe('c');
      expect(seq.next()).toBeNull();
      expect(seq.isComplete()).toBe(true);
    });

    it('branchToFallback redirects current() to the fallback step', () => {
      const seq = new StepSequencer(makeProc([
        {
          order: 1, action: 'risky', parameters: {},
          fallback: { order: 99, action: 'safe', parameters: {} },
        },
        { order: 2, action: 'after', parameters: {} },
      ]));
      seq.branchToFallback();
      expect(seq.current()?.action).toBe('safe');
      // After running the fallback, next() restores main-track flow.
      expect(seq.next()?.action).toBe('after');
    });

    it('branchToFallback throws when current step has no fallback', () => {
      const seq = new StepSequencer(makeProc([
        { order: 1, action: 'a', parameters: {} },
      ]));
      expect(() => seq.branchToFallback()).toThrow();
    });

    it('reset() rewinds to step 1', () => {
      const seq = new StepSequencer(makeProc([
        { order: 1, action: 'a', parameters: {} },
        { order: 2, action: 'b', parameters: {} },
      ]));
      seq.next();
      seq.next();
      expect(seq.isComplete()).toBe(true);
      seq.reset();
      expect(seq.current()?.action).toBe('a');
      expect(seq.cursorIndex).toBe(0);
    });
  });

  // -------- matchProcedure --------
  describe('matchProcedure', () => {
    it('ranks procedures by token overlap with context', async () => {
      const a = await manager.addProcedure({
        name: 'reset-password',
        steps: [{ order: 1, action: 'a', parameters: {} }],
        triggers: ['password reset', 'forgot password'],
      });
      const b = await manager.addProcedure({
        name: 'create-account',
        steps: [{ order: 1, action: 'b', parameters: {} }],
        triggers: ['signup', 'register'],
      });
      const matches = await manager.matchProcedure(
        'user forgot password again',
        [a, b],
      );
      expect(matches[0].procedure.id).toBe(a.id);
      expect(matches[0].score).toBeGreaterThan(matches[1].score);
    });

    it('threshold filters out low-overlap matches', async () => {
      const a = await manager.addProcedure({
        name: 'reset-password',
        steps: [{ order: 1, action: 'a', parameters: {} }],
        triggers: ['password reset'],
      });
      // Context has zero overlap with the procedure.
      const matches = await manager.matchProcedure(
        'completely unrelated topic',
        [a],
        0.5,
      );
      expect(matches).toHaveLength(0);
    });

    it('returns empty when context has no tokens', async () => {
      const a = await manager.addProcedure({
        name: 'p',
        steps: [{ order: 1, action: 'a', parameters: {} }],
      });
      expect(await manager.matchProcedure('!!! @@@ ###', [a])).toEqual([]);
    });
  });

  // -------- refineProcedure --------
  describe('refineProcedure', () => {
    it('first success initializes successRate from 0.5 baseline (EWMA)', async () => {
      const proc = await manager.addProcedure({
        name: 'p',
        steps: [{ order: 1, action: 'a', parameters: {} }],
      });
      const refined = await manager.refineProcedure(proc.id, { succeeded: true });
      // baseline 0.5 + 0.2 * (1 - 0.5) = 0.6
      expect(refined.successRate).toBeCloseTo(0.6);
      expect(refined.executionCount).toBe(1);
    });

    it('successive successes converge toward 1.0', async () => {
      const proc = await manager.addProcedure({
        name: 'p',
        steps: [{ order: 1, action: 'a', parameters: {} }],
      });
      let refined = await manager.refineProcedure(proc.id, { succeeded: true });
      for (let i = 0; i < 20; i++) {
        refined = await manager.refineProcedure(proc.id, { succeeded: true });
      }
      expect(refined.successRate).toBeGreaterThan(0.95);
      // 120s, not the 30s default — 8.9s here, and the measured 32-core -> 12-core ratio
      // (3.3x) puts that within a second of the default budget. Assertion unchanged.
    }, 120_000);

    it('successive failures converge toward 0.0', async () => {
      const proc = await manager.addProcedure({
        name: 'p',
        steps: [{ order: 1, action: 'a', parameters: {} }],
      });
      let refined: Procedure = proc;
      for (let i = 0; i < 30; i++) {
        refined = await manager.refineProcedure(proc.id, { succeeded: false });
      }
      expect(refined.successRate).toBeLessThan(0.05);
      // Same shape as the sibling test above: 7.3s here, ~24s projected on 12 cores.
    }, 120_000);

    it('throws when procedure does not exist', async () => {
      await expect(
        manager.refineProcedure('ghost', { succeeded: true }),
      ).rejects.toThrow();
    });
  });

  // -------- Decoder --------
  describe('decodeProcedure', () => {
    it('returns empty steps for entities with no JSON observation', () => {
      const decoded = decodeProcedure('p', ['just a description', 'another note']);
      expect(decoded.steps).toEqual([]);
      expect(decoded.description).toBe('just a description\nanother note');
    });

    it('tolerates malformed JSON in the steps line', () => {
      const decoded = decodeProcedure('p', [
        'desc',
        '[procedure-steps]:not-json',
      ]);
      expect(decoded.steps).toEqual([]);
    });
  });

  // -------- invoke() (3B.4 — bridge for ProspectiveMemoryManager) --------
  describe('invoke', () => {
    it('returns found=true with procedure + openSequencer for an existing procedure', async () => {
      const proc = await manager.addProcedure({
        name: 'inv-1',
        steps: [
          { order: 1, action: 'a1', parameters: {} },
          { order: 2, action: 'a2', parameters: {} },
        ],
      });

      const result = await manager.invoke(proc.id);
      expect(result.found).toBe(true);
      if (result.found) {
        expect(result.procedureId).toBe(proc.id);
        expect(result.procedure.id).toBe(proc.id);
        expect(result.procedure.steps).toHaveLength(2);
        expect(typeof result.openSequencer).toBe('function');
      }
    });

    it('returns found=false for an unknown procedureId', async () => {
      const result = await manager.invoke('does-not-exist');
      expect(result.found).toBe(false);
      if (!result.found) {
        expect(result.procedureId).toBe('does-not-exist');
        expect(typeof result.invokedAt).toBe('string');
        expect(Number.isNaN(new Date(result.invokedAt).getTime())).toBe(false);
      }
    });

    it('sets invokedAt to a valid ISO 8601 timestamp', async () => {
      const proc = await manager.addProcedure({
        name: 'inv-iso',
        steps: [{ order: 1, action: 'a', parameters: {} }],
      });
      const before = Date.now();
      const result = await manager.invoke(proc.id);
      const after = Date.now();
      const invokedMs = new Date(result.invokedAt).getTime();
      expect(Number.isNaN(invokedMs)).toBe(false);
      expect(invokedMs).toBeGreaterThanOrEqual(before);
      expect(invokedMs).toBeLessThanOrEqual(after);
    });

    it('openSequencer returns a fresh sequencer at cursor 0', async () => {
      const proc = await manager.addProcedure({
        name: 'inv-seq',
        steps: [
          { order: 1, action: 'step1', parameters: {} },
          { order: 2, action: 'step2', parameters: {} },
        ],
      });
      const result = await manager.invoke(proc.id);
      if (!result.found) throw new Error('expected found');
      const seq = result.openSequencer();
      expect(seq).toBeInstanceOf(StepSequencer);
      expect(seq.cursorIndex).toBe(0);
      expect(seq.current()?.action).toBe('step1');
    });

    it('returns independent sequencers per openSequencer call', async () => {
      const proc = await manager.addProcedure({
        name: 'inv-indep',
        steps: [
          { order: 1, action: 's1', parameters: {} },
          { order: 2, action: 's2', parameters: {} },
        ],
      });
      const result = await manager.invoke(proc.id);
      if (!result.found) throw new Error('expected found');
      const a = result.openSequencer();
      const b = result.openSequencer();
      a.next(); // advance one
      expect(a.cursorIndex).toBe(1);
      expect(b.cursorIndex).toBe(0); // independent
    });

    it('returns independent invocations on repeated invoke calls', async () => {
      const proc = await manager.addProcedure({
        name: 'inv-repeat',
        steps: [{ order: 1, action: 's', parameters: {} }],
      });
      const r1 = await manager.invoke(proc.id);
      const r2 = await manager.invoke(proc.id);
      expect(r1.found).toBe(true);
      expect(r2.found).toBe(true);
      // Distinct invokedAt timestamps (or at minimum, both valid)
      expect(typeof r1.invokedAt).toBe('string');
      expect(typeof r2.invokedAt).toBe('string');
    });
  });

  // -------- Persistence roundtrip --------
  describe('JSONL persistence roundtrip', () => {
    it('procedure survives storage reload', async () => {
      const created = await manager.addProcedure({
        name: 'roundtrip',
        steps: [
          { order: 1, action: 'first', parameters: { x: '1' } },
          { order: 2, action: 'second', parameters: {} },
        ],
        triggers: ['rt'],
      });
      // Force a fresh storage read.
      const fresh = new GraphStorage(storage.getFilePath());
      const freshEntities = new EntityManager(fresh);
      const freshRelations = new RelationManager(fresh);
      const freshManager = new ProcedureManager(freshEntities, freshRelations);
      const loaded = await freshManager.getProcedure(created.id);
      expect(loaded?.steps).toHaveLength(2);
      expect(loaded?.steps[0].parameters.x).toBe('1');
    });
  });
});

describe('ProcedureManager.matchProcedure scores (pinned)', () => {
  // matchProcedure reads no instance field, so the prototype is enough.
  const manager = Object.create(ProcedureManager.prototype) as unknown as {
    matchProcedure(context: string, candidates: Procedure[], threshold?: number): Promise<Array<{ score: number }>>;
  };
  const procedure = (name: string) => ({ id: name, name, triggers: [], steps: [] }) as unknown as Procedure;

  it('returns literal scores and skips empty sides', async () => {
    const matches = await manager.matchProcedure('alpha beta gamma', [procedure('beta gamma delta epsilon')], 0);
    expect(matches.map((m) => m.score)).toEqual([0.4]);
    expect(await manager.matchProcedure('a b', [procedure('alpha beta')], 0)).toEqual([]);
    expect(await manager.matchProcedure('alpha beta', [procedure('a')], 0)).toEqual([]);
  });
});
