/**
 * ChildKnowledgeOverlay: overlapping calls after the cached scratch was dropped.
 *
 * A rejected `applyRevision` drops the cached scratch. Two calls that overlap before the next
 * build ends must share one scratch, so a revision that `applyRevision` applied stays visible.
 */
import { describe, it, expect, afterEach } from 'vitest';
import { GraphStorage } from '../../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../../src/core/EntityManager.js';
import { RelationManager } from '../../../../src/core/RelationManager.js';
import { LearningTrace } from '../../../../src/agent/learning/LearningTrace.js';
import { ChildKnowledgeOverlay, type OverlayBase } from '../../../../src/agent/learning/ChildKnowledgeOverlay.js';
import { ScratchKnowledge } from '../../../../src/agent/knowledge/ScratchKnowledge.js';
import type { SkillId } from '../../../../src/types/skills.js';
import { fakeFailures, makeRevision, skillInput } from '../knowledge/knowledgeFixtures.js';
import { cleanupTempDirs, makeTempJsonlPath } from '../../../helpers/tempStorage.js';

afterEach(() => cleanupTempDirs());

/** Base whose `cloneForValidation` waits until the test releases it. */
function controlledBase(): {
  base: OverlayBase;
  waiting: () => number;
  release: () => void;
  releaseLastFirst: () => void;
} {
  const pending: Array<() => void> = [];
  const base: OverlayBase = {
    cloneForValidation: () =>
      new Promise<ScratchKnowledge>((resolve) => {
        pending.push(() => resolve(new ScratchKnowledge({ instructionSets: [], skills: [] }, fakeFailures([]))));
      }),
    liveDigest: async () => 'digest',
  };
  return {
    base,
    waiting: () => pending.length,
    release: () => pending.splice(0).forEach((resolve) => resolve()),
    releaseLastFirst: () => pending.splice(0).reverse().forEach((resolve) => resolve()),
  };
}

async function until(condition: () => boolean): Promise<void> {
  for (let i = 0; i < 100 && !condition(); i++) await new Promise((resolve) => setTimeout(resolve, 0));
  expect(condition()).toBe(true);
}

async function openOverlay(): Promise<{
  overlay: ChildKnowledgeOverlay;
  release: () => void;
  releaseLastFirst: () => void;
  waiting: () => number;
}> {
  const storage = new GraphStorage(makeTempJsonlPath());
  const traces = new LearningTrace(storage, {
    entityManager: new EntityManager(storage as never),
    relationManager: new RelationManager(storage as never),
  });
  const traceId = await traces.create({
    learnerKind: 'leaf',
    round: 0,
    subsetLabel: 'all',
    actions: [],
    revisionIds: [],
    metrics: { tasks: 0, allPass: 0, meanCriteria: 0, byCategory: {} },
  });
  const { base, waiting, release, releaseLastFirst } = controlledBase();
  const opening = ChildKnowledgeOverlay.open(base, storage, new EntityManager(storage as never), traceId);
  await until(() => waiting() === 1);
  release();
  return { overlay: await opening, release, releaseLastFirst, waiting };
}

const addSkill = makeRevision('rev-good', 'base', [
  { op: 'skill.add', skill: skillInput('fix-t1', { scope: { domains: ['api'], tasks: ['task:t1'] } }) },
]);
const badRevision = makeRevision('rev-bad', 'base', [{ op: 'skill.retire', id: 'no-such-skill' as SkillId, reason: 'x' }]);

describe('ChildKnowledgeOverlay overlapping calls', () => {
  it('keeps an applied revision visible when a load overlaps the apply after a rejected apply', async () => {
    const { overlay, release, waiting } = await openOverlay();
    expect((await overlay.applyRevision(badRevision)).status).toBe('rejected');
    expect(overlay.revisions()).toEqual([]);

    // The cached scratch is gone: both calls below must build one. Release the base clones in
    // the same tick, the apply first.
    const applying = overlay.applyRevision(addSkill);
    const loading = overlay.loadForContext({ role: 'solver', taskHint: 'paginating api results' });
    await until(() => waiting() >= 1);
    release();
    expect((await applying).status).toBe('applied');
    await loading;

    expect(await overlay.skillIdsForTasks(['t1'])).toHaveLength(1);
    const loaded = await overlay.loadForContext({ role: 'solver', taskHint: 'paginating api results' });
    expect(loaded.skillIds).toHaveLength(1);
  });

  it('keeps an applied revision visible when a skill lookup starts before the apply and the apply build ends first', async () => {
    const { overlay, releaseLastFirst, waiting } = await openOverlay();
    expect((await overlay.applyRevision(badRevision)).status).toBe('rejected');

    // The lookup starts first. Without one shared build, each call clones the base and the apply's
    // clone ends first; the lookup's clone then ends last and would replace the scratch that holds
    // the applied revision.
    const looking = overlay.skillIdsForTasks(['t1']);
    const applying = overlay.applyRevision(addSkill);
    await until(() => waiting() >= 1);
    releaseLastFirst();
    await Promise.all([looking, applying]);

    expect(await overlay.skillIdsForTasks(['t1'])).toHaveLength(1);
  });

  it('retries the build on the next call after a build failed', async () => {
    const storage = new GraphStorage(makeTempJsonlPath());
    const traces = new LearningTrace(storage, {
      entityManager: new EntityManager(storage as never),
      relationManager: new RelationManager(storage as never),
    });
    const traceId = await traces.create({
      learnerKind: 'leaf',
      round: 0,
      subsetLabel: 'all',
      actions: [],
      revisionIds: [],
      metrics: { tasks: 0, allPass: 0, meanCriteria: 0, byCategory: {} },
    });
    let failing = false;
    const base: OverlayBase = {
      cloneForValidation: async () => {
        if (failing) throw new Error('clone failed');
        return new ScratchKnowledge({ instructionSets: [], skills: [] }, fakeFailures([]));
      },
      liveDigest: async () => 'digest',
    };
    const overlay = await ChildKnowledgeOverlay.open(base, storage, new EntityManager(storage as never), traceId);
    expect((await overlay.applyRevision(badRevision)).status).toBe('rejected');

    failing = true;
    await expect(overlay.skillIdsForTasks(['t1'])).rejects.toThrow('clone failed');
    failing = false;
    expect(await overlay.skillIdsForTasks(['t1'])).toEqual([]);
    expect((await overlay.applyRevision(addSkill)).status).toBe('applied');
    expect(await overlay.skillIdsForTasks(['t1'])).toHaveLength(1);
  });
});
