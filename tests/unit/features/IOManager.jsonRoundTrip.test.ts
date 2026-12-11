import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { OPTIONAL_PERSISTED_ENTITY_FIELDS } from '../../../src/core/persistedEntityFields.js';
import type { Entity, KnowledgeGraph, Relation } from '../../../src/types/index.js';

const ISO = '2026-01-02T03:04:05.000Z';
// A value of the right type for each stored field that has a create schema; any value for the others.
const TYPED: Record<string, unknown> = {
  id: 'id-1', tags: ['t1'], importance: 4, parentId: 'P', projectId: 'proj', version: 2, parentEntityName: 'PE',
  rootEntityName: 'RE', isLatest: true, supersededBy: 'S', causedByFailureId: 'F', contentHash: 'a'.repeat(64),
  ttl: 60000, confidence: 0.5, validFrom: ISO, validUntil: ISO,
  observationMeta: [{ content: 'o', recordedAt: ISO, sourceRef: 'c-1', meta: { k: ['v'] } }],
  lifecycleStatus: 'published', memoryType: 'episodic', agentId: 'ag', visibility: 'shared', confirmationCount: 3,
  accessCount: 2, source: { agent: 'x' }, allowedRoles: ['admin'], visibleFrom: ISO, visibleUntil: ISO,
  trigger: { kind: 'time', at: ISO }, action: { kind: 'inject-context' }, lifecycle: { status: 'pending', fireCount: 0 },
  maxFireCount: 2, cancelOnEvent: { text: 'cancel' }, isWorkingMemory: true, markedForPromotion: false,
  relatedSessionIds: ['s1'], failureCauses: ['c1'], memoryCount: 5, consolidatedCount: 1, decayRate: 0.1,
};
const valueFor = (key: string): unknown => TYPED[key] ?? (key.endsWith('Record') || key === 'exclusionRule' ? { key, n: 1 } : `v-${key}`);

describe('IOManager JSON import and export', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `memory-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-json-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const importJson = async (json: string, strategy: 'skip' | 'replace' | 'fail' = 'skip', ctx = fresh()) => {
    const result = await ctx.ioManager.importGraph('json', json, strategy);
    return { ctx, result, graph: await ctx.storage.loadGraph() };
  };

  describe('what the exporter writes imports back', () => {
    it('keeps an entity with an extension field (ttl, confidence, projectId, observationMeta)', async () => {
      const entity = { name: 'A', entityType: 't', observations: ['o'], ttl: 1000, confidence: 0.5, projectId: 'p',
        observationMeta: [{ content: 'o', recordedAt: ISO }] };
      const json = fresh().ioManager.exportGraph({ entities: [entity], relations: [] }, 'json');
      const { result, graph } = await importJson(json);
      expect(result.errors).toEqual([]);
      expect(result.entitiesAdded).toBe(1);
      expect(graph.entities[0]).toMatchObject(entity);
    });

    it('round-trips every field that the storage layer persists, the prospective fields included', async () => {
      const entity: Record<string, unknown> = { name: 'All', entityType: 't', observations: ['o'] };
      for (const key of OPTIONAL_PERSISTED_ENTITY_FIELDS) entity[key] = valueFor(key);
      const json = fresh().ioManager.exportGraph({ entities: [entity as unknown as Entity], relations: [] }, 'json');
      const { result, graph } = await importJson(json);
      expect(result.errors).toEqual([]);
      const out = graph.entities[0] as unknown as Record<string, unknown>;
      for (const key of OPTIONAL_PERSISTED_ENTITY_FIELDS) expect(out[key], key).toEqual(entity[key]);
    });

    it('round-trips every relation field', async () => {
      const relation: Relation = {
        from: 'A', to: 'B', relationType: 'r', createdAt: ISO, lastModified: ISO, weight: 0.4, confidence: 0.6,
        properties: { bidirectional: true, validFrom: ISO, validUntil: ISO, provenance: 'src' }, metadata: { n: 1, s: 'x' },
      };
      const graph: KnowledgeGraph = {
        entities: [{ name: 'A', entityType: 't', observations: [] }, { name: 'B', entityType: 't', observations: [] }],
        relations: [relation],
      };
      const { result, graph: out } = await importJson(fresh().ioManager.exportGraph(graph, 'json'));
      expect(result.errors).toEqual([]);
      expect(out.relations[0]).toMatchObject(relation);
    });
  });

  describe('a field that no storage backend persists is reported, not dropped in silence', () => {
    it('imports the entity, drops the field and names both in the warnings', async () => {
      const { result, graph } = await importJson(JSON.stringify({
        entities: [{ name: 'A', entityType: 't', observations: [], mystery: 1 }], relations: [],
      }));
      expect(result.entitiesAdded).toBe(1);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual(['Entity "A": unknown field "mystery" ignored']);
      expect(graph.entities[0]).not.toHaveProperty('mystery');
    });

    it('does the same for a relation', async () => {
      const { result, graph } = await importJson(JSON.stringify({
        entities: [{ name: 'A', entityType: 't', observations: [] }, { name: 'B', entityType: 't', observations: [] }],
        relations: [{ from: 'A', to: 'B', relationType: 'r', mystery: true }],
      }));
      expect(result.relationsAdded).toBe(1);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual(['Relation "A" -> "B": unknown field "mystery" ignored']);
      expect(graph.relations[0]).not.toHaveProperty('mystery');
    });

    it('names an item that fails its schema', async () => {
      const { result, graph } = await importJson(JSON.stringify({
        entities: [{ name: 'Bad', entityType: 't', observations: [], importance: 11 }, { name: 'Good', entityType: 't', observations: [] }],
        relations: [],
      }));
      expect(graph.entities.map(e => e.name)).toEqual(['Good']);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0]).toMatch(/^Entity "Bad": importance: /);
    });

    it('still saves under the "fail" strategy when a field is unknown: a warning does not block', async () => {
      const { result, graph } = await importJson(JSON.stringify({
        entities: [{ name: 'A', entityType: 't', observations: [], mystery: 1 }], relations: [],
      }), 'fail');
      expect(result.errors).toEqual([]);
      expect(result.warnings).toHaveLength(1);
      expect(graph.entities.map(e => e.name)).toEqual(['A']);
    });
  });

  describe('keys named __proto__, constructor and prototype', () => {
    const polluted = (): unknown => ({} as Record<string, unknown>).polluted;

    it('never change a prototype, and are kept as own data inside a stored field', async () => {
      const json = '{"entities":[{"name":"A","entityType":"t","observations":[],"__proto__":{"polluted":true},"constructor":"c",'
        + '"source":{"__proto__":{"polluted":true},"constructor":"c1","prototype":"p1"}}],"relations":[]}';
      const { result, graph } = await importJson(json);
      expect(polluted()).toBeUndefined();
      expect(result.entitiesAdded).toBe(1);
      expect(result.errors).toEqual([]);
      expect(result.warnings).toEqual([
        'Entity "A": unknown field "__proto__" ignored',
        'Entity "A": unknown field "constructor" ignored',
      ]);
      const entity = graph.entities[0];
      expect(Object.getPrototypeOf(entity)).toBe(Object.prototype);
      const source = (entity as unknown as { source: Record<string, unknown> }).source;
      expect(Object.getPrototypeOf(source)).toBe(Object.prototype);
      expect(Object.hasOwn(source, '__proto__')).toBe(true);
      expect(source.constructor).toBe('c1');
      expect(source.prototype).toBe('p1');
    });

    it('stay data in a relation metadata record and under the "replace" strategy', async () => {
      const json = '{"entities":[{"name":"A","entityType":"t","observations":[],"source":{"__proto__":{"x":1},"constructor":"c1"}},'
        + '{"name":"B","entityType":"t","observations":[]}],'
        + '"relations":[{"from":"A","to":"B","relationType":"r","metadata":{"__proto__":{"polluted":true},"constructor":"m","prototype":"p"}}]}';
      const first = await importJson(json);
      const again = await importJson(json, 'replace', first.ctx);
      expect(again.result.errors).toEqual([]);
      expect(polluted()).toBeUndefined();
      const entity = again.graph.entities.find(e => e.name === 'A')!;
      expect(Object.getPrototypeOf(entity)).toBe(Object.prototype);
      expect(Object.hasOwn((entity as unknown as { source: object }).source, '__proto__')).toBe(true);
      const metadata = again.graph.relations[0].metadata as Record<string, unknown>;
      expect(Object.getPrototypeOf(metadata)).toBe(Object.prototype);
      expect(metadata.constructor).toBe('m');
      expect(metadata.prototype).toBe('p');
      expect(Object.hasOwn(metadata, '__proto__')).toBe(true);
      expect(Object.getPrototypeOf(metadata.__proto__ as object)).toBe(Object.prototype);
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    });
  });
});
