import { defineConfig, mergeConfig } from 'vitest/config';
import base from './vitest.config.js';

// Config for `bun run test:postgres` (scripts/test-postgres.mjs). It is the default config plus one
// setting: when the script installed `pg` in its cache folder instead of in this repository, the
// script sets MEMORYJS_TEST_PG_MODULE to that copy's entry file and `import('pg')` resolves to it.
// `pg` stays an optional peer dependency; it is not a devDependency.
const pgModule = process.env.MEMORYJS_TEST_PG_MODULE;

export default mergeConfig(base, defineConfig({
  resolve: { alias: pgModule ? { pg: pgModule } : {} },
}));
