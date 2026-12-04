/**
 * Consumer program for the built package. `scripts/consumer-smoke.mjs` compiles it with
 * `tsc` after `bun run build`.
 *
 * The program imports only the package name. TypeScript resolves the name through the
 * `exports` map to `dist/index.d.ts`, so the built declarations decide whether it compiles.
 * It imports nothing from `src/`.
 *
 * The schema below belongs to the consumer and is not a MemoryJS schema. Its `safeParse`
 * method returns the result shape of a Zod schema.
 */
import { validateWithSchema, validateSafe, validateArrayWithSchema } from '@danielsimonjr/memoryjs';

/** One issue in the shape that a Zod issue has. */
interface ConsumerIssue {
  code: string;
  path: PropertyKey[];
  message: string;
}

/** A schema that accepts a positive whole number. */
const positiveInteger = {
  safeParse(
    data: unknown,
  ):
    | { success: true; data: number; error?: never }
    | { success: false; data?: never; error: { issues: ConsumerIssue[] } } {
    if (typeof data === 'number' && Number.isInteger(data) && data > 0) {
      return { success: true, data };
    }
    return {
      success: false,
      error: { issues: [{ code: 'custom', path: [], message: 'Must be a positive integer' }] },
    };
  },
};

/** The output type of the schema reaches the caller. */
export const parsed: number = validateWithSchema(5, positiveInteger);

/** The result of `validateSafe` narrows on `success`. */
const safe = validateSafe(5, positiveInteger);
export const safeValue: number | undefined = safe.success ? safe.data : undefined;
export const safeErrors: string[] | undefined = safe.success ? undefined : safe.errors;

/** The array form returns an array of the output type. */
export const parsedList: number[] = validateArrayWithSchema([1, 2, 3], positiveInteger);

// @ts-expect-error A value without a `safeParse` method is not a schema.
validateWithSchema(1, 'not a schema');

// @ts-expect-error A `safeParse` that does not return a parse result is not a schema.
validateSafe(1, { safeParse: () => 5 });
