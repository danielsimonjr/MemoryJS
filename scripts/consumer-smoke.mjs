#!/usr/bin/env node
// Consumer smoke for the three exported validators: validateWithSchema, validateSafe and
// validateArrayWithSchema.
//
// A consumer sees the BUILT package: the `exports` map of package.json, then dist/. This script
// imports the package by its own name, so Node and TypeScript resolve it through the `exports`
// map, as they do for a consumer. It imports nothing from src/. Run `bun run build` first.
//
// 1. Runtime: load the ESM entry and the CJS entry. Call each validator with a passing value
//    and a failing value, for a schema that the consumer owns and for a MemoryJS schema.
// 2. Types: compile tests/consumer/validate-consumer.ts against the built declarations.
//    The validators must accept a schema that is not a MemoryJS schema.
//
// Every step has a deadline. A deadline that expires is a FAILURE (exit 1).
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEADLINE_MS = Number(process.env.CONSUMER_SMOKE_DEADLINE_MS ?? 120000);
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const packageName = require('../package.json').name;
const consumerProject = join(root, 'tests', 'consumer', 'tsconfig.json');
const tscBin = join(root, 'node_modules', 'typescript', 'bin', 'tsc');

const deadline = setTimeout(() => {
  console.error(`FAIL: consumer smoke did not finish within ${DEADLINE_MS} ms`);
  process.exit(1);
}, DEADLINE_MS);

/** A schema that the consumer owns: the `safeParse` result shape of a Zod schema. */
const positiveInteger = {
  safeParse(data) {
    if (Number.isInteger(data) && data > 0) return { success: true, data };
    return {
      success: false,
      error: { issues: [{ code: 'custom', path: ['count', 0], message: 'Must be a positive integer' }] },
    };
  },
};

/** Call the three validators from one loaded entry with a passing and a failing value each. */
function checkValidators(api, entryName) {
  const { validateWithSchema, validateSafe, validateArrayWithSchema, EntitySchema, ValidationError } = api;
  for (const [name, fn] of Object.entries({ validateWithSchema, validateSafe, validateArrayWithSchema })) {
    assert.equal(typeof fn, 'function', `${entryName} does not export ${name}`);
  }

  // validateWithSchema: a passing value returns the parsed value, a failing value throws.
  assert.equal(validateWithSchema(5, positiveInteger), 5);
  assert.throws(
    () => validateWithSchema(-1, positiveInteger, 'Bad count'),
    (error) =>
      error instanceof ValidationError &&
      error.message === 'Bad count' &&
      JSON.stringify(error.errors) === JSON.stringify(['count.0: Must be a positive integer']),
  );

  // validateSafe: a passing value returns data, a failing value returns errors and does not throw.
  assert.deepEqual(validateSafe(5, positiveInteger), { success: true, data: 5 });
  assert.deepEqual(validateSafe(-1, positiveInteger), {
    success: false,
    errors: ['count.0: Must be a positive integer'],
  });

  // validateArrayWithSchema: a passing array returns the items, a failing array names each index.
  assert.deepEqual(validateArrayWithSchema([1, 2], positiveInteger), [1, 2]);
  assert.throws(
    () => validateArrayWithSchema([1, -2, 0], positiveInteger),
    (error) =>
      error instanceof ValidationError &&
      JSON.stringify(error.errors) ===
        JSON.stringify(['[1] count.0: Must be a positive integer', '[2] count.0: Must be a positive integer']),
  );

  // A schema that MemoryJS exports keeps working through the same functions.
  const entity = { name: 'alpha', entityType: 'note', observations: ['one'] };
  assert.deepEqual(validateSafe(entity, EntitySchema), { success: true, data: entity });
  assert.equal(validateSafe({ name: '', entityType: 'note', observations: 5 }, EntitySchema).success, false);
  console.log(`ok: ${entryName} validators passed a passing and a failing value for each function`);
}

/** Compile the consumer program against the built declarations. */
function checkTypes() {
  try {
    execFileSync(process.execPath, [tscBin, '-p', consumerProject], {
      cwd: root,
      encoding: 'utf8',
      stdio: 'pipe',
      timeout: DEADLINE_MS,
    });
  } catch (error) {
    const output = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim();
    throw new Error(`the consumer program does not compile against the built declarations:\n${output}`);
  }
  console.log('ok: tests/consumer/validate-consumer.ts compiles against the built declarations');
}

async function main() {
  // ESM entry: exports["."].import. CJS entry: exports["."].require.
  checkValidators(await import(packageName), `${packageName} (import)`);
  checkValidators(require(packageName), `${packageName} (require)`);
  checkTypes();
}

main().then(
  () => {
    clearTimeout(deadline);
    console.log('PASS: a consumer can call the three validators with a schema of its own');
    process.exit(0);
  },
  (err) => {
    clearTimeout(deadline);
    console.error(`FAIL: ${err?.stack ?? err}`);
    process.exit(1);
  },
);
