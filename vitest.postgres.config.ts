import { defineConfig, mergeConfig } from 'vitest/config';
import base from './vitest.config.js';

// Config for `bun run test:postgres` (scripts/test-postgres.mjs). It is the default config plus one
// setting: when the script installed `pg` in its cache folder instead of in this repository, the
// script sets MEMORYJS_TEST_PG_MODULE to that copy's entry file and `import('pg')` resolves to it.
// `pg` stays an optional peer dependency; it is not a devDependency.
const pgModule = process.env.MEMORYJS_TEST_PG_MODULE;

// Real-database tests make databases, run DDL and stop servers. On a busy machine that takes
// seconds (measured: CREATE DATABASE about 5 s, schema creation about 3 s), so the limits are wider
// than the 30 s of the default config.
export default mergeConfig(base, defineConfig({
  resolve: { alias: pgModule ? { pg: pgModule } : {} },
  // One test file at a time: a test may stop the server (postgres-resilience), which would break any
  // file that runs at the same moment.
  test: { testTimeout: 120_000, hookTimeout: 120_000, fileParallelism: false },
}));
