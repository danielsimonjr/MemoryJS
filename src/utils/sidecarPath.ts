/**
 * Sidecar path derivation.
 *
 * Several subsystems keep a companion file next to the main storage file
 * (saved searches, tag aliases, ref index, audit log, tiered-index shards).
 * All of them use the same `<dir>/<basename><suffix><ext>` shape, so the
 * derivation lives here instead of being repeated at each call site.
 *
 * @module utils/sidecarPath
 * @internal
 */

import path from 'path';
import { isPostgresConnectionString, validateFilePath } from './entityUtils.js';

/** The environment variable that holds the base path of the sidecar files. */
export const SIDECAR_BASE_PATH_ENV = 'MEMORY_SIDECAR_BASE_PATH';

/**
 * Derive a sidecar file path from a storage file path.
 *
 * The result is `<dir>/<basename><suffix><ext>`, where `basename` is the
 * storage file name without its final extension. `suffix` is appended
 * verbatim, so it normally includes its leading hyphen (for example
 * `'-audit'`). Paths are assembled with `path.join`, so separators are
 * platform-correct.
 *
 * @example
 * sidecarPath('/data/memory.db', '-audit')          // '/data/memory-audit.jsonl'
 * sidecarPath('/data/memory.v2.jsonl', '-audit')    // '/data/memory.v2-audit.jsonl'
 * sidecarPath('/data/memory', '-tiered-cold', '.jsonl.br') // '/data/memory-tiered-cold.jsonl.br'
 *
 * @param storageFilePath - Path of the primary storage file.
 * @param suffix - Text inserted between the basename and the extension.
 * @param ext - Extension for the sidecar, including the leading dot.
 * @returns The derived sidecar path.
 * @internal
 */
export function sidecarPath(storageFilePath: string, suffix: string, ext = '.jsonl'): string {
  const dir = path.dirname(storageFilePath);
  const basename = path.basename(storageFilePath, path.extname(storageFilePath));
  return path.join(dir, `${basename}${suffix}${ext}`);
}

/**
 * Resolve the base path from which every sidecar file and folder is derived (saved searches, tag aliases, ref
 * index, observation columns, audit log, transition ledger, tiered index, procedural graph, backups, archives).
 *
 * The base path is, in order: `explicit`, the environment variable `MEMORY_SIDECAR_BASE_PATH`, the storage
 * path. A configured base path is validated like a storage path. The storage path is no fallback when
 * `required` is true or when it is a PostgreSQL connection string: a connection string is secret and no file.
 *
 * @param storagePath - The storage path, already validated, or a connection string.
 * @param options - `explicit` is the option value; `required` is true for a backend without a storage file; `env` defaults to `process.env`.
 * @returns The base path.
 * @throws Error naming the option and the variable, when a base path is needed and none is set. The text holds no part of a connection string.
 * @internal
 */
export function resolveSidecarBase(
  storagePath: string,
  options: { explicit?: string; required: boolean; env?: NodeJS.ProcessEnv },
): string {
  const configured = options.explicit || (options.env ?? process.env)[SIDECAR_BASE_PATH_ENV];
  if (configured) return validateFilePath(configured, undefined, false);
  if (options.required || isPostgresConnectionString(storagePath)) {
    throw new Error(
      'The sidecar files need a base path when the storage is PostgreSQL: a connection string is not a file path. ' +
        `Set the sidecarBasePath option of ManagerContext or the environment variable ${SIDECAR_BASE_PATH_ENV}.`,
    );
  }
  return storagePath;
}
