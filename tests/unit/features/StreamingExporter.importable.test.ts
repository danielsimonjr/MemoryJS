import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { StreamingExporter } from '../../../src/features/StreamingExporter.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

const ISO = '2026-01-02T03:04:05.000Z';
const SAMPLES = ['plain', 'line1\nline2', 'say "hi"', 'a,b', '#hash', '=cmd', "'=x", 'a;b', 'c\\d', 'x\n# RELATIONS\ny'];

describe('streaming CSV in the importable layout', () => {
  let tmpDir: string;
  let counter = 0;
  const file = (): string => path.join(tmpDir, `out-${counter++}.csv`);
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `memory-${counter++}.jsonl`));

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-stream-csv-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  const graph: KnowledgeGraph = {
    entities: SAMPLES.map((s, i) => ({
      name: s, entityType: `type ${s}`, observations: [s, `after ${s}`], tags: [s.toLowerCase()],
      createdAt: ISO, lastModified: ISO, importance: i % 10,
    })),
    relations: SAMPLES.slice(1).map((s, i) => ({ from: SAMPLES[i], to: s, relationType: `r ${s}`, createdAt: ISO, lastModified: ISO })),
  };

  it('writes the same text as the in-memory CSV export (header, markers, quoting, guard, lists)', async () => {
    const out = file();
    const result = await new StreamingExporter(out).streamCSV(graph, { importable: true });
    expect(fs.readFileSync(out, 'utf-8')).toBe(fresh().ioManager.exportGraph(graph, 'csv'));
    expect(result.entitiesWritten).toBe(SAMPLES.length);
    expect(result.relationsWritten).toBe(SAMPLES.length - 1);
    expect(result.bytesWritten).toBe(fs.statSync(out).size);
  });

  it('writes the same text for an empty graph', async () => {
    const out = file();
    await new StreamingExporter(out).streamCSV({ entities: [], relations: [] }, { importable: true });
    expect(fs.readFileSync(out, 'utf-8')).toBe(fresh().ioManager.exportGraph({ entities: [], relations: [] }, 'csv'));
  });

  it('can be read back by the importer', async () => {
    const out = file();
    await new StreamingExporter(out).streamCSV(graph, { importable: true });
    const target = fresh();
    const result = await target.ioManager.importGraph('csv', fs.readFileSync(out, 'utf-8'));
    expect(result.errors).toEqual([]);
    expect(result.entitiesAdded).toBe(SAMPLES.length);
    expect(result.relationsAdded).toBe(SAMPLES.length - 1);
    const loaded = await target.storage.loadGraph();
    expect(loaded.entities.map(e => e.name)).toEqual(SAMPLES);
    expect(loaded.entities.map(e => e.observations)).toEqual(graph.entities.map(e => e.observations));
  });

  it('is the format of exportGraphWithCompression with format "csv" when it streams', async () => {
    const out = file();
    const io = fresh().ioManager;
    const result = await io.exportGraphWithCompression(graph, 'csv', { streaming: true, outputPath: out });
    expect(result.streamed).toBe(true);
    expect(result.entityCount).toBe(SAMPLES.length);
    expect(result.relationCount).toBe(SAMPLES.length - 1);
    expect(fs.readFileSync(out, 'utf-8')).toBe(io.exportGraph(graph, 'csv'));
  });

  it('keeps the entity-only layout when the option is not set', async () => {
    const out = file();
    await new StreamingExporter(out).streamCSV({ entities: [{ name: 'A', entityType: 't', observations: ['o'] }], relations: [] });
    expect(fs.readFileSync(out, 'utf-8')).toBe('name,type,observations,tags,importance,createdAt,lastModified\n"A","t","o","","","",""\n');
  });
});
