import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
// The fields that VisibilityResolver reads.
const ACCESS_CONTROL_FIELDS = ['agentId', 'visibility', 'allowedRoles', 'visibleFrom', 'visibleUntil'] as const;
import type { Entity } from '../../../src/types/index.js';

const ISO = '2026-01-02T03:04:05.000Z';
const RESTRICTED = {
  agentId: 'agent-1', visibility: 'team', allowedRoles: ['admin', 'role; with semicolon'], visibleFrom: ISO, visibleUntil: '2027-01-02T03:04:05.000Z',
};
const accessOf = (entity: Entity | undefined): Record<string, unknown> =>
  Object.fromEntries(ACCESS_CONTROL_FIELDS.map(field => [field, (entity as unknown as Record<string, unknown> | undefined)?.[field]]));

// Every format with an importer carries the access-control fields; an import without them never clears them.
describe.each(['jsonl', 'sqlite'] as const)('access-control fields through export and import on the %s backend', backend => {
  let tmpDir: string;
  let counter = 0;
  const contexts: ManagerContext[] = [];
  const fresh = (): ManagerContext => {
    const ctx = new ManagerContext({
      storagePath: path.join(tmpDir, `m-${counter++}.${backend === 'jsonl' ? 'jsonl' : 'db'}`), storageType: backend,
    });
    contexts.push(ctx);
    return ctx;
  };
  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `memoryjs-access-io-${backend}-`));
  });
  afterAll(async () => {
    for (const ctx of contexts) await (ctx.storage as { close?: () => Promise<void> | void }).close?.();
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 25 });
  });

  const restrictedEntity = (): Entity =>
    ({ name: 'Secret', entityType: 'memory', observations: ['only for the team'], createdAt: ISO, lastModified: ISO, ...RESTRICTED }) as unknown as Entity;

  it.each(['json', 'csv', 'graphml'] as const)('%s: export then import keeps every access-control field', async format => {
    const source = fresh();
    await source.storage.saveGraph({ entities: [restrictedEntity()], relations: [] });
    const text = source.ioManager.exportGraph(await source.storage.loadGraph(), format, { includeRestricted: true });

    const target = fresh();
    const result = await target.ioManager.importGraph(format, text);
    expect(result.errors).toEqual([]);
    expect(accessOf(target.storage.getEntityByName('Secret'))).toEqual(RESTRICTED);
  });

  // A reader of a format without access control, and the 5.3 reader of CSV and GraphML, drop each restriction.
  const DROPPING = ['csv', 'graphml', 'gexf', 'dot', 'markdown', 'mermaid', 'turtle', 'rdf-xml', 'json-ld'] as const;
  it.each(DROPPING)('%s: an export refuses a restricted entity unless the caller includes it', async format => {
    const ctx = fresh();
    const open = { name: 'Open', entityType: 'memory', observations: ['x'], visibility: 'public', agentId: 'a' } as unknown as Entity;
    await ctx.storage.saveGraph({ entities: [open, restrictedEntity()], relations: [] });
    const graph = await ctx.storage.loadGraph();
    expect(() => ctx.ioManager.exportGraph(graph, format)).toThrow(/Secret.*includeRestricted/s);
    expect(ctx.ioManager.exportGraph(graph, format, { includeRestricted: true })).toContain('Secret');
    expect(() => ctx.ioManager.exportGraph({ entities: [open], relations: [] }, format)).not.toThrow();
    await expect(ctx.ioManager.exportGraphWithCompression(graph, format)).rejects.toThrow(/includeRestricted/);
    await expect(ctx.ioManager.exportGraphWithCompression(graph, format, {
      streaming: true, outputPath: path.join(tmpDir, `out-${counter++}.${format}`),
    })).rejects.toThrow(/includeRestricted/);
  });

  it('json: an export keeps a restricted entity, because each JSON reader keeps or refuses it', async () => {
    const ctx = fresh();
    await ctx.storage.saveGraph({ entities: [restrictedEntity()], relations: [] });
    expect(ctx.ioManager.exportGraph(await ctx.storage.loadGraph(), 'json')).toContain('Secret');
  });

  it('streamCSV refuses a restricted entity in both CSV forms unless the caller includes it', async () => {
    const ctx = fresh();
    const graph = { entities: [restrictedEntity()], relations: [] };
    for (const importable of [false, true]) {
      const out = path.join(tmpDir, `stream-${counter++}.csv`);
      await expect(ctx.streamingExporter(out).streamCSV(graph, { importable })).rejects.toThrow(/includeRestricted/);
      await ctx.streamingExporter(out).streamCSV(graph, { importable, includeRestricted: true });
      expect(fs.readFileSync(out, 'utf8')).toContain('Secret');
    }
  });

  // Hostile text in every access-control field goes through CSV and GraphML unchanged.
  it.each(['csv', 'graphml'] as const)('%s: hostile access-control values round-trip unchanged', async format => {
    const hostile = {
      agentId: '=cmd|"/c calc"!A1', visibility: 'team',
      allowedRoles: ['a,b', 'say "hi"', 'line\nbreak', '=SUM(A1)', '+1', '-1', '@x', 'semi;colon', 'back\\slash'],
      visibleFrom: ISO, visibleUntil: '2027-01-02T03:04:05.000Z',
    };
    const source = fresh();
    await source.storage.saveGraph({
      entities: [{ name: 'Hostile', entityType: 'memory', observations: ['x'], ...hostile } as unknown as Entity], relations: [],
    });
    const text = source.ioManager.exportGraph(await source.storage.loadGraph(), format, { includeRestricted: true });
    if (format === 'csv') {
      // The writer guards a formula cell as it guards every other cell.
      expect(text).not.toMatch(/(^|,)=cmd/m);
    }
    const target = fresh();
    const result = await target.ioManager.importGraph(format, text);
    expect(result.errors).toEqual([]);
    expect(accessOf(target.storage.getEntityByName('Hostile'))).toEqual(hostile);
  });

  it.each([
    ['visibility', 'everyone'], ['visibleFrom', 'not a date'], ['visibleUntil', '2026-13-45'],
  ])('csv: an invalid %s fails the import', async (field, value) => {
    const columns = ['agentId', 'visibility', 'allowedRoles', 'visibleFrom', 'visibleUntil'];
    const cells = columns.map(c => (c === field ? value : ''));
    const csv = `# memoryjs-csv v3\n# ENTITIES\nname,entityType,observations,createdAt,lastModified,tags,importance,${columns.join(',')}\n` +
      `Bad,memory,x,,,,,${cells.join(',')}\n\n# RELATIONS\nfrom,to,relationType,createdAt,lastModified\n`;
    const ctx = fresh();
    const outcome = await ctx.ioManager.importGraph('csv', csv).then(r => r.errors.join(' '), (e: Error) => e.message);
    expect(outcome).toMatch(new RegExp(field));
    expect(ctx.storage.getEntityByName('Bad')).toBeUndefined();
  });

  // A file that an earlier release wrote has no access-control fields.
  const withoutFields: Record<'csv' | 'graphml' | 'json', string> = {
    csv: '# memoryjs-csv v2\n# ENTITIES\nname,entityType,observations,createdAt,lastModified,tags,importance\nSecret,memory,imported text,,,,\n\n# RELATIONS\nfrom,to,relationType,createdAt,lastModified\n',
    graphml: [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<graphml xmlns="http://graphml.graphdrawing.org/xmlns">',
      '  <key id="g0" for="graph" attr.name="memoryjs_format" attr.type="int"/>',
      '  <key id="d0" for="node" attr.name="entityType" attr.type="string"/>',
      '  <key id="d1" for="node" attr.name="observations" attr.type="string"/>',
      '  <graph id="G" edgedefault="directed">',
      '    <data key="g0">2</data>',
      '    <node id="Secret"><data key="d0">memory</data><data key="d1">imported text</data></node>',
      '  </graph>',
      '</graphml>',
    ].join('\n'),
    json: JSON.stringify({ entities: [{ name: 'Secret', entityType: 'memory', observations: ['imported text'] }], relations: [] }),
  };

  for (const format of ['csv', 'graphml', 'json'] as const) {
    it.each(['merge', 'replace', 'skip', 'fail'] as const)(`${format}: an import without the fields keeps the restriction (%s)`, async strategy => {
      const ctx = fresh();
      await ctx.storage.saveGraph({ entities: [restrictedEntity()], relations: [] });
      await ctx.ioManager.importGraph(format, withoutFields[format], strategy);
      expect(accessOf(ctx.storage.getEntityByName('Secret'))).toEqual(RESTRICTED);
    });
  }

  it('csv: a version 2 file reads as before, with no access-control field', async () => {
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph('csv', withoutFields.csv);
    expect(result.errors).toEqual([]);
    expect(ctx.storage.getEntityByName('Secret')?.observations).toEqual(['imported text']);
    expect(accessOf(ctx.storage.getEntityByName('Secret'))).toEqual(
      Object.fromEntries(ACCESS_CONTROL_FIELDS.map(field => [field, undefined])),
    );
  });
});
