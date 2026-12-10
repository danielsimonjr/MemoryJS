import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ManagerContext } from '../../../src/core/ManagerContext.js';
import { FileOperationError } from '../../../src/utils/errors.js';

// `visualizeGraph({ outputPath })` is a file writer. It applies the same path check as the export writers
// (`exportGraphWithCompression` with `streaming`, `StreamingExporter`): no `..` segment, no confinement.
describe('IOManager.visualizeGraph path guard', () => {
  let tmpDir: string;
  let ctx: ManagerContext;

  beforeEach(async () => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-viz-guard-'));
    ctx = new ManagerContext(path.join(tmpDir, 'memory.jsonl'));
    await ctx.entityManager.createEntities([{ name: 'alice', entityType: 'person', observations: ['Developer'] }]);
  });

  afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  // String concatenation keeps the `..` segment; `path.join` would normalise it away.
  const traversal = (): string => `${tmpDir}${path.sep}sub${path.sep}..${path.sep}escaped.html`;

  it('refuses a path with a ".." segment and writes no file', async () => {
    const bad = traversal();
    await expect(ctx.ioManager.visualizeGraph({ outputPath: bad })).rejects.toBeInstanceOf(FileOperationError);
    await expect(ctx.ioManager.visualizeGraph({ outputPath: bad })).rejects.toThrow(/Path traversal detected in file path/);
    expect(fs.existsSync(path.join(tmpDir, 'escaped.html'))).toBe(false);
    expect(fs.existsSync(path.join(tmpDir, 'sub'))).toBe(false);
  });

  it('refuses with the error type and message form of the streaming export writer', async () => {
    const bad = traversal();
    const graph = await ctx.storage.loadGraph();
    const viaExport = await ctx.ioManager
      .exportGraphWithCompression(graph, 'json', { streaming: true, outputPath: bad })
      .catch((e: unknown) => e);
    const viaVisualize = await ctx.ioManager.visualizeGraph({ outputPath: bad }).catch((e: unknown) => e);
    expect(viaExport).toBeInstanceOf(FileOperationError);
    expect(viaVisualize).toBeInstanceOf(FileOperationError);
    expect((viaVisualize as Error).message).toBe((viaExport as Error).message);
  });

  it('refuses a backslash traversal path', async () => {
    await expect(ctx.ioManager.visualizeGraph({ outputPath: `${tmpDir}\\sub\\..\\escaped.html` }))
      .rejects.toBeInstanceOf(FileOperationError);
  });

  it('refuses before it reads the graph, so an empty graph is refused too', async () => {
    const emptyDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mjs-viz-guard-empty-'));
    try {
      const empty = new ManagerContext(path.join(emptyDir, 'memory.jsonl'));
      await expect(empty.ioManager.visualizeGraph({ outputPath: `${emptyDir}/x/../y.html` }))
        .rejects.toBeInstanceOf(FileOperationError);
    } finally {
      fs.rmSync(emptyDir, { recursive: true, force: true });
    }
  });

  it('still writes a normal absolute path outside the working directory', async () => {
    const out = path.join(tmpDir, 'graph.html');
    const html = await ctx.ioManager.visualizeGraph({ outputPath: out });
    expect(fs.readFileSync(out, 'utf-8')).toBe(html);
  });

  it('still writes a relative path, resolved against the working directory', async () => {
    const rel = path.relative(process.cwd(), path.join(tmpDir, 'rel.html'));
    // A relative path to another drive stays absolute; a ".." in the result means the temp dir is outside the cwd.
    if (path.isAbsolute(rel) || rel.split(/[/\\]/).includes('..')) return;
    await ctx.ioManager.visualizeGraph({ outputPath: rel });
    expect(fs.existsSync(path.join(tmpDir, 'rel.html'))).toBe(true);
  });
});
