import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join, relative, resolve } from 'node:path';
import { defineConfig, type Options } from 'tsup';

/**
 * Library entries (S7): the root plus one entry per module barrel, matching
 * the package.json `exports` subpaths (`./core`, `./search`, …, `./sqlite`).
 * Subpath consumers only load the module family they ask for — e.g.
 * `@danielsimonjr/memoryjs/search` never evaluates the SQLite backend.
 */
const libraryEntry: Record<string, string> = {
  index: 'src/index.ts',
  sqlite: 'src/sqlite.ts',
  'core/index': 'src/core/index.ts',
  'search/index': 'src/search/index.ts',
  'agent/index': 'src/agent/index.ts',
  'features/index': 'src/features/index.ts',
  'utils/index': 'src/utils/index.ts',
  'types/index': 'src/types/index.ts',
  'adapters/index': 'src/adapters/index.ts',
  'security/index': 'src/security/index.ts',
};

/**
 * Compact whitespace and syntax while preserving all class/function identifiers
 * natively (no `__name()` wrapper overhead, intact `this.constructor.name` and
 * readable stack traces) and omit duplicated inline `sourcesContent` from maps.
 */
const compactEsbuildOptions: NonNullable<Options['esbuildOptions']> = (options) => {
  options.minifyWhitespace = true;
  options.minifySyntax = true;
  options.sourcesContent = false;
};

const libraryShared = {
  sourcemap: true,
  outDir: 'dist',
  target: 'node22' as const,
};

/**
 * Consolidate esbuild's ~53 split ESM micro-chunks into ~10 domain chunks using
 * tsup's bundled Rollup, then minify whitespace/syntax per chunk.
 *
 * Preserves 100% of:
 * - public exports across all 10 entries,
 * - single-instance shared ESM module state across root and subpath imports,
 * - subpath isolation (non-sqlite entries never evaluate `sqlite-register.ts`),
 * - `./dist/chunk-*.js` naming (matching `package.json` `sideEffects`), and
 * - valid external `.js.map` files without duplicated `sourcesContent`.
 */
async function consolidateEsmChunks(): Promise<void> {
  const localRequire = createRequire(import.meta.url);
  const tsupRequire = createRequire(localRequire.resolve('tsup/package.json'));
  const { rollup } = tsupRequire('rollup') as typeof import('rollup');
  const esbuild = localRequire('esbuild') as typeof import('esbuild');

  const distDir = resolve('dist');
  const entryRels = Object.keys(libraryEntry).map((name) => `${name}.js`);
  const entryPaths = new Set(entryRels.map((rel) => resolve(distDir, rel)));

  const importPattern = /(?:from|import)\s*["'](\.[^"']+)["']|import\(\s*["'](\.[^"']+)["']\s*\)/g;
  const stageFiles = new Set<string>();
  const sourceCache = new Map<string, string>();

  const readCached = (fullPath: string): string => {
    let cached = sourceCache.get(fullPath);
    if (cached === undefined) {
      cached = existsSync(fullPath) ? readFileSync(fullPath, 'utf8') : '';
      sourceCache.set(fullPath, cached);
    }
    return cached;
  };

  const reachableFrom = (entryRel: string): Set<string> => {
    const visited = new Set<string>();
    const walk = (rel: string): void => {
      const full = resolve(distDir, rel);
      if (visited.has(full) || !existsSync(full)) return;
      visited.add(full);
      stageFiles.add(full);
      const src = readCached(full);
      for (const match of src.matchAll(importPattern)) {
        const spec = match[1] ?? match[2];
        if (!spec) continue;
        walk(relative(distDir, resolve(dirname(full), spec)));
      }
    };
    walk(entryRel);
    return visited;
  };

  const reachTypes = reachableFrom('types/index.js');
  const reachSecurity = reachableFrom('security/index.js');
  const reachUtils = reachableFrom('utils/index.js');
  const reachSearch = reachableFrom('search/index.js');
  const reachSqlite = reachableFrom('sqlite.js');
  const reachFeatures = reachableFrom('features/index.js');
  const reachAdapters = reachableFrom('adapters/index.js');
  const reachAgent = reachableFrom('agent/index.js');
  reachableFrom('core/index.js');
  reachableFrom('index.js');

  const classifyChunk = (id: string): string | undefined => {
    const full = resolve(id);
    if (entryPaths.has(full)) return undefined;
    const src = readCached(full);
    // Keep sqlite-register side effect isolated so non-sqlite subpaths never evaluate it.
    if (src.includes('registerSQLiteStorage(')) return 'chunk-sqlite-reg';
    if (reachTypes.has(full)) return 'chunk-types';
    if (reachSecurity.has(full) && !reachUtils.has(full)) return 'chunk-security';
    if (reachUtils.has(full)) return 'chunk-utils';
    if (reachSqlite.has(full) && !reachSearch.has(full)) return 'chunk-sqlite';
    if (reachSearch.has(full)) return 'chunk-search';
    if (reachFeatures.has(full)) return 'chunk-features';
    if (reachAdapters.has(full)) return 'chunk-adapters';
    if (reachAgent.has(full)) return 'chunk-agent';
    return 'chunk-core';
  };

  const rollupInput: Record<string, string> = {};
  for (const name of Object.keys(libraryEntry)) {
    rollupInput[name] = resolve(distDir, `${name}.js`);
  }

  const bundle = await rollup({
    input: rollupInput,
    external: (id) => !id.startsWith('.') && !id.startsWith('/') && !/^[A-Za-z]:[\\/]/.test(id),
    treeshake: false,
    plugins: [
      {
        name: 'esbuild-minify-ws-syntax',
        renderChunk(code) {
          const transformed = esbuild.transformSync(code, {
            minifyWhitespace: true,
            minifySyntax: true,
            target: 'node22',
            format: 'esm',
            sourcemap: true,
            sourcesContent: false,
          });
          return { code: transformed.code, map: transformed.map };
        },
      },
    ],
    onwarn(warning, warn) {
      if (warning.code === 'CIRCULAR_DEPENDENCY') return;
      warn(warning);
    },
  });

  try {
    const { output } = await bundle.generate({
      dir: distDir,
      format: 'esm',
      entryFileNames: '[name].js',
      chunkFileNames: '[name].js',
      manualChunks: classifyChunk,
      sourcemap: true,
      sourcemapExcludeSources: true,
    });

    const keptFiles = new Set<string>();
    for (const item of output) {
      if (item.type !== 'chunk') continue;
      const targetJs = resolve(distDir, item.fileName);
      mkdirSync(dirname(targetJs), { recursive: true });
      const mapFileName = `${basename(item.fileName)}.map`;
      const codeWithMap = item.map
        ? `${item.code}//# sourceMappingURL=${mapFileName}\n`
        : item.code;
      writeFileSync(targetJs, codeWithMap, 'utf8');
      keptFiles.add(targetJs);
      if (item.map) {
        writeFileSync(`${targetJs}.map`, item.map.toString(), 'utf8');
      }
    }

    // Remove obsolete stage-1 ESM micro-chunks (and their maps) without touching CJS/CLI/workers.
    for (const oldFile of stageFiles) {
      if (keptFiles.has(oldFile)) continue;
      if (existsSync(oldFile)) unlinkSync(oldFile);
      const oldMap = `${oldFile}.map`;
      if (existsSync(oldMap)) unlinkSync(oldMap);
    }
  } finally {
    await bundle.close();
  }
}

export default defineConfig([
  // Main library — ESM with code splitting: esbuild emits split ESM, then
  // Rollup consolidates micro-chunks into domain chunks so root and subpath
  // entries share single-instance module state while loading ~4x fewer files.
  {
    entry: libraryEntry,
    format: ['esm'],
    // dts is emitted by tsc, not tsup: rollup-plugin-dts needs TypeScript's
    // programmatic Compiler API, which TS 7.0 does not ship. See scripts/emit-dts.mjs.
    dts: false,
    splitting: true,
    clean: true,
    shims: false,
    esbuildOptions(options) {
      options.sourcesContent = false;
    },
    onSuccess: consolidateEsmChunks,
    ...libraryShared,
  },
  // Main library — CJS. esbuild/tsup does not split CJS output, so each entry
  // is a self-contained bundle. Correct in isolation; callers should avoid
  // mixing root and subpath require()s in one process (duplicate module state
  // / class identities). ESM consumers are unaffected (chunks are shared).
  {
    entry: libraryEntry,
    format: ['cjs'],
    // dts is emitted by tsc, not tsup: rollup-plugin-dts needs TypeScript's
    // programmatic Compiler API, which TS 7.0 does not ship. See scripts/emit-dts.mjs.
    dts: false,
    splitting: false,
    clean: false,
    shims: true,
    esbuildOptions: compactEsbuildOptions,
    ...libraryShared,
  },
  // CLI bundle
  {
    entry: ['src/cli/index.ts'],
    format: ['esm'],
    dts: false,
    splitting: false,
    sourcemap: true,
    clean: false,
    outDir: 'dist/cli',
    target: 'node22',
    shims: false,
    esbuildOptions: compactEsbuildOptions,
    banner: {
      js: '#!/usr/bin/env node',
    },
  },
  // Worker files (must be separate for dynamic loading)
  {
    entry: ['src/workers/levenshteinWorker.ts'],
    format: ['esm', 'cjs'],
    dts: false,
    splitting: false,
    sourcemap: true,
    clean: false,
    outDir: 'dist/workers',
    target: 'node22',
    shims: true,
    esbuildOptions: compactEsbuildOptions,
  },
]);
