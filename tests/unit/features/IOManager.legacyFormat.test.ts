import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import type { KnowledgeGraph } from '../../../src/types/index.js';

// The corpus holds files that the released writer wrote and what the released reader made of them. Both came from
// running the released code (see CHANGELOG, "format marker"); this test never calls it.
interface Projected {
  entities: { name: string; entityType: string; observations: string[]; tags: string[] | null; importance: number | null }[];
  relations: { from: string; to: string; relationType: string }[];
  errors?: string[];
}
interface Case { label: string; graph: KnowledgeGraph; csv: string; graphml: string; csvReadByOld: Projected; graphmlReadByOld: Projected }
interface Corpus {
  cases: Case[];
  forward: { simple: KnowledgeGraph; markedCsv: string; markedGraphml: string; markedCsvReadByOld: Projected; markedGraphmlReadByOld: Projected };
}
const corpus = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'legacyIoCorpus.json'), 'utf8')) as Corpus;

const project = (g: KnowledgeGraph): Projected => ({
  entities: g.entities.map(e => ({ name: e.name, entityType: e.entityType, observations: e.observations, tags: e.tags ?? null, importance: e.importance ?? null })),
  relations: g.relations.map(r => ({ from: r.from, to: r.to, relationType: r.relationType })),
});

describe('IOManager: a CSV or GraphML file without the format marker reads as the released reader reads it (a quoted CSV field with a line break excepted: see CHANGELOG)', () => {
  let tmpDir: string;
  let counter = 0;
  const fresh = (): ManagerContext => new ManagerContext(path.join(tmpDir, `m-${counter++}.jsonl`));
  const readBack = async (format: 'csv' | 'graphml', text: string) => {
    const ctx = fresh();
    const result = await ctx.ioManager.importGraph(format, text);
    return { ...project(await ctx.storage.loadGraph()), errors: result.errors };
  };

  beforeAll(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-legacy-'));
  });
  afterAll(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it.each(corpus.cases.map(c => [c.label, c] as const))('reads the released CSV of "%s" value by value', async (_label, c) => {
    expect(await readBack('csv', c.csv)).toEqual(c.csvReadByOld);
  });

  it.each(corpus.cases.map(c => [c.label, c] as const))('reads the released GraphML of "%s" value by value', async (_label, c) => {
    expect(await readBack('graphml', c.graphml)).toEqual(c.graphmlReadByOld);
  });

  it('the corpus holds the hostile values: a backslash pair, an escaped semicolon, a leading apostrophe', () => {
    const csv = corpus.cases.map(c => c.csv).join('\n');
    expect(csv).toContain('D:\\Data\\x');
    expect(csv).toContain('a\\;b');
    expect(csv).toContain("''=y");
  });

  it('writes a marked file that reads back losslessly', async () => {
    for (const c of corpus.cases) {
      const graph: KnowledgeGraph = {
        ...c.graph,
        entities: c.graph.entities.filter(e => !/[\t\r]/.test(e.name)),
        relations: c.graph.relations.filter(r => !/[\t\r]/.test(r.from + r.to)),
      };
      for (const format of ['csv', 'graphml'] as const) {
        const text = fresh().ioManager.exportGraph(graph, format);
        const got = await readBack(format, text);
        expect(got.errors, `${c.label} ${format}`).toEqual([]);
        // GraphML has no way to tell an absent tag list from an empty one, and reads both as an empty list.
        const noTags = (list: Projected['entities']) => list.map(e => ({ ...e, tags: e.tags ?? [] }));
        expect(noTags(got.entities), `${c.label} ${format}`).toEqual(noTags(project(graph).entities));
        expect(got.relations, `${c.label} ${format}`).toEqual(project(graph).relations);
      }
    }
  });

  it('marks what the writer writes, and the released reader skips the marker', () => {
    const { forward } = corpus;
    expect(forward.markedCsv.split('\n')[0]).toBe('# memoryjs-csv v2');
    expect(forward.markedGraphml).toMatch(/<data key="g0">2<\/data>/);
    // Measured with the released reader: the marker line and the graph-level data element are not data.
    expect(forward.markedCsvReadByOld.errors).toEqual([]);
    expect(forward.markedCsvReadByOld.entities).toEqual(project(forward.simple).entities);
    expect(forward.markedGraphmlReadByOld.errors).toEqual([]);
    expect(forward.markedGraphmlReadByOld.entities).toEqual(project(forward.simple).entities);
  });
});
