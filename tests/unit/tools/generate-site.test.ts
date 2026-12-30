import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { expect, it } from 'vitest';

it('builds a repeatable project site from public TypeScript exports and README examples', () => {
  const output = mkdtempSync(join(tmpdir(), 'memoryjs-site-'));
  try {
    const generate = () => {
      execFileSync(process.execPath, ['tools/create-dependency-graph/generate-site.mjs', output]);
      return {
        home: readFileSync(join(output, 'index.html'), 'utf8'),
        api: readFileSync(join(output, 'api/index.html'), 'utf8'),
      };
    };

    const { home, api } = generate();
    expect(home).toContain('href="api/"');
    expect(home).toContain('npm install @danielsimonjr/memoryjs');
    expect(home).toContain('bun add @danielsimonjr/memoryjs');
    expect(home).toContain('await ctx.entityManager.createEntities(');
    expect(home).toContain('await ctx.closeAsync()');
    expect(home).toContain('href="https://www.npmjs.com/package/@danielsimonjr/memoryjs"');
    expect(home).toContain('href="https://buymeacoffee.com/danielsimonjr" target="_blank" rel="noopener"');
    expect(api).toContain('href="../"');
    expect(api).toContain('@danielsimonjr/memoryjs/core');
    expect(api).toContain('import type { ManagerContextOptions }');
    expect(api).toContain('import { KnowledgeGraphManager }');
    expect(api).toContain('createStorage(config: StorageConfig): IGraphStorage');
    expect(api).toContain('withStorageWriteLock&lt;T&gt;');
    expect(api).not.toContain('{@link');
    expect(api).toContain('href="https://github.com/danielsimonjr/MemoryJS/blob/master/src/core/ManagerContext.ts#L');
    expect(api).toContain('Holds every manager instance');
    expect(api).not.toContain('<code>StorageInfraFacade</code>');
    expect(generate()).toEqual({ home, api });
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
