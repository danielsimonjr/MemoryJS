/**
 * GraphEventEmitter payload shape of the stamped emit methods.
 *
 * Each method emits one object whose keys come in a fixed order: `type`,
 * `timestamp`, then the fields. A key whose value is `undefined` stays on the
 * object. Listeners and serialized event logs rely on both.
 */

import { describe, it, expect, vi, afterEach } from 'vitest';
import { GraphEventEmitter } from '../../../src/core/GraphEventEmitter.js';
import type { GraphEvent, Entity, Relation } from '../../../src/types/index.js';

const entity: Entity = { name: 'alice', entityType: 'person', observations: ['one'] };
const renamed: Entity = { name: 'alicia', entityType: 'person', observations: ['one'] };
const relation: Relation = { from: 'alice', to: 'bob', relationType: 'knows' };

/** Runs `emit` on a fresh emitter and returns the one event that listeners saw. */
function capture(emit: (emitter: GraphEventEmitter) => void): GraphEvent {
  const emitter = new GraphEventEmitter();
  const seen: GraphEvent[] = [];
  emitter.onAny(event => seen.push(event));
  emit(emitter);
  expect(seen).toHaveLength(1);
  return seen[0]!;
}

describe('GraphEventEmitter stamped payloads', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it.each([
    ['entity:created', (e: GraphEventEmitter) => e.emitEntityCreated(entity),
      ['type', 'timestamp', 'entity']],
    ['entity:updated', (e: GraphEventEmitter) => e.emitEntityUpdated('alice', { importance: 5 }, { importance: 1 }),
      ['type', 'timestamp', 'entityName', 'changes', 'previousValues']],
    ['entity:updated', (e: GraphEventEmitter) => e.emitEntityUpdated('alice', { importance: 5 }),
      ['type', 'timestamp', 'entityName', 'changes', 'previousValues']],
    ['entity:deleted', (e: GraphEventEmitter) => e.emitEntityDeleted('alice', entity),
      ['type', 'timestamp', 'entityName', 'entity']],
    ['entity:deleted', (e: GraphEventEmitter) => e.emitEntityDeleted('alice'),
      ['type', 'timestamp', 'entityName', 'entity']],
    ['entity:renamed', (e: GraphEventEmitter) => e.emitEntityRenamed('alice', 'alicia', renamed),
      ['type', 'timestamp', 'oldName', 'newName', 'entity']],
    ['relation:created', (e: GraphEventEmitter) => e.emitRelationCreated(relation),
      ['type', 'timestamp', 'relation']],
    ['relation:deleted', (e: GraphEventEmitter) => e.emitRelationDeleted('alice', 'bob', 'knows'),
      ['type', 'timestamp', 'from', 'to', 'relationType']],
    ['graph:saved', (e: GraphEventEmitter) => e.emitGraphSaved(3, 2),
      ['type', 'timestamp', 'entityCount', 'relationCount']],
    ['graph:loaded', (e: GraphEventEmitter) => e.emitGraphLoaded(4, 1),
      ['type', 'timestamp', 'entityCount', 'relationCount']],
  ] as const)('%s keeps the key order and the undefined-valued keys', (type, emit, keys) => {
    const event = capture(emit);
    expect(event.type).toBe(type);
    expect(Object.keys(event)).toEqual(keys);
    expect(new Date(event.timestamp).toISOString()).toBe(event.timestamp);
  });

  it('copies the argument values into the payload', () => {
    expect(capture(e => e.emitEntityCreated(entity))).toMatchObject({ entity });
    expect(capture(e => e.emitEntityUpdated('alice', { importance: 5 }, { importance: 1 }))).toMatchObject({
      entityName: 'alice',
      changes: { importance: 5 },
      previousValues: { importance: 1 },
    });
    expect(capture(e => e.emitEntityDeleted('alice', entity))).toMatchObject({ entityName: 'alice', entity });
    expect(capture(e => e.emitEntityRenamed('alice', 'alicia', renamed))).toMatchObject({
      oldName: 'alice',
      newName: 'alicia',
      entity: renamed,
    });
    expect(capture(e => e.emitRelationCreated(relation))).toMatchObject({ relation });
    expect(capture(e => e.emitRelationDeleted('alice', 'bob', 'knows'))).toMatchObject({
      from: 'alice',
      to: 'bob',
      relationType: 'knows',
    });
    expect(capture(e => e.emitGraphSaved(3, 2))).toMatchObject({ entityCount: 3, relationCount: 2 });
    expect(capture(e => e.emitGraphLoaded(4, 1))).toMatchObject({ entityCount: 4, relationCount: 1 });
  });

  it('leaves an omitted optional argument as an undefined key', () => {
    const updated = capture(e => e.emitEntityUpdated('alice', { importance: 5 }));
    expect('previousValues' in updated).toBe(true);
    expect((updated as { previousValues?: unknown }).previousValues).toBeUndefined();
    const deleted = capture(e => e.emitEntityDeleted('alice'));
    expect('entity' in deleted).toBe(true);
    expect((deleted as { entity?: unknown }).entity).toBeUndefined();
  });

  it('stamps the time of the emit call', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2030-05-06T07:08:09.010Z'));
    const event = capture(e => e.emitGraphSaved(0, 0));
    expect(event.timestamp).toBe('2030-05-06T07:08:09.010Z');
  });
});
