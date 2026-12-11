/**
 * Streaming Export Module
 *
 * Writes large knowledge graphs to disk as JSONL or CSV without building the whole output in memory.
 *
 * @module features/StreamingExporter
 */

import { createWriteStream } from 'fs';
import type { Entity, ReadonlyKnowledgeGraph, LongRunningOperationOptions } from '../types/types.js';
import { checkCancellation, createProgressReporter, createProgress, validateFilePath } from '../utils/index.js';
import { escapeCsvCell } from '../utils/entityUtils.js';
import { CSV_ENTITY_HEADER, CSV_FORMAT_MARKER, CSV_RELATION_HEADER, assertExportable, csvEntityRow, csvRelationRow } from './csvFormat.js';
import { PiiRedactor } from '../security/PiiRedactor.js';
import { restrictSensitiveFilePermissions } from '../utils/durableWriteFile.js';

/** Per-call options for streaming exports; `redactPii` masks PII in a per-entity copy and never changes the graph; `importable` makes `streamCSV` write the CSV that `IOManager.importGraph` reads; `includeRestricted: true` lets `streamCSV` write restricted entities (`isRestricted`). */
export type StreamingExportOptions = LongRunningOperationOptions & { redactPii?: boolean; importable?: boolean; includeRestricted?: boolean };

type Bucket = 'entities' | 'relations';
/** Writes one line; a line with a bucket is an item (cancellable, counted, reported), one without is raw output. */
type Emit = (line: string, bucket?: Bucket) => void;

const STREAM_REDACTOR = new PiiRedactor();

/** Restrict an existing export before truncation; ignore a new path. */
async function secureExistingOutput(filePath: string): Promise<void> {
  try {
    await restrictSensitiveFilePermissions(filePath);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
}

/** The entity to write: a redacted copy when `redact` is truthy, else the entity itself. */
function outputEntity(entity: Entity, redact?: boolean): Entity {
  return redact ? { ...entity, observations: entity.observations.map(o => STREAM_REDACTOR.redact(o)) } : entity;
}

/** Result summary of a streaming export: bytes written, entity and relation counts, duration. */
export interface StreamResult { bytesWritten: number; entitiesWritten: number; relationsWritten: number; durationMs: number }

/** Writes a knowledge graph to a file as JSONL or CSV, one item at a time. */
export class StreamingExporter {
  private readonly validatedFilePath: string;

  /**
   * Create a new streaming exporter.
   *
   * @param filePath - Path to the output file
   * @throws FileOperationError If path traversal is detected
   */
  constructor(filePath: string) {
    // Targets may lie outside cwd (tmpdir, shares); only the ".." check of validateFilePath applies.
    this.validatedFilePath = validateFilePath(filePath, undefined, false);
  }

  /** The validated file path. */
  get filePath(): string {
    return this.validatedFilePath;
  }

  /**
   * Stream a graph as JSONL: one JSON line per entity, then one per relation.
   *
   * @throws OperationCancelledError If operation is cancelled via signal (Phase 9B)
   */
  async streamJSONL(graph: ReadonlyKnowledgeGraph, options?: StreamingExportOptions): Promise<StreamResult> {
    return this.writeStreamed({
      operationName: 'streamJSONL',
      total: graph.entities.length + graph.relations.length,
      options,
      writeBody: emit => {
        for (const entity of graph.entities) emit(JSON.stringify(outputEntity(entity, options?.redactPii)) + '\n', 'entities');
        for (const relation of graph.relations) emit(JSON.stringify(relation) + '\n', 'relations');
      },
    });
  }

  /**
   * Stream the entities as CSV; relations are not written. With `importable` the output is the text of
   * `IOManager.exportGraph(graph, 'csv')` (entity and relation sections, the same header and quoting), which
   * `IOManager.importGraph` reads back.
   *
   * @throws OperationCancelledError If operation is cancelled via signal (Phase 9B)
   */
  async streamCSV(graph: ReadonlyKnowledgeGraph, options?: StreamingExportOptions): Promise<StreamResult> {
    assertExportable(graph.entities, 'CSV', options?.includeRestricted);
    if (options?.importable) return this.streamImportableCSV(graph, options);
    return this.writeStreamed({
      operationName: 'streamCSV',
      total: graph.entities.length,
      options,
      writeBody: emit => {
        emit('name,type,observations,tags,importance,createdAt,lastModified\n');
        for (const entity of graph.entities) {
          emit(this.entityToCSVRow(outputEntity(entity, options?.redactPii)) + '\n', 'entities');
        }
      },
    });
  }

  private async streamImportableCSV(graph: ReadonlyKnowledgeGraph, options: StreamingExportOptions): Promise<StreamResult> {
    return this.writeStreamed({
      operationName: 'streamCSV',
      total: graph.entities.length + graph.relations.length,
      options,
      // The lines join with a line feed and the text has no final one, as `exportGraph(graph, 'csv')` has.
      writeBody: emit => {
        emit(`${CSV_FORMAT_MARKER}\n# ENTITIES\n${CSV_ENTITY_HEADER}`);
        for (const entity of graph.entities) emit('\n' + csvEntityRow(outputEntity(entity, options.redactPii)), 'entities');
        emit(`\n\n# RELATIONS\n${CSV_RELATION_HEADER}`);
        for (const relation of graph.relations) emit('\n' + csvRelationRow(relation), 'relations');
      },
    });
  }

  /** Shared writer frame. The file is truncated in place and a failed or cancelled run leaves a partial file. */
  private async writeStreamed(args: {
    operationName: string;
    total: number;
    options?: StreamingExportOptions;
    writeBody: (emit: Emit) => void;
  }): Promise<StreamResult> {
    const { operationName, total, options, writeBody } = args;
    checkCancellation(options?.signal, operationName);

    const reportProgress = createProgressReporter(options?.onProgress);
    reportProgress?.(createProgress(0, total, operationName));

    const start = Date.now();
    await secureExistingOutput(this.filePath);
    const writeStream = createWriteStream(this.filePath, { mode: 0o600 });

    let writeError: Error | null = null;
    writeStream.on('error', err => {
      writeError = err;
    });

    let bytesWritten = 0;
    const counts = { entities: 0, relations: 0 };
    writeBody((line, bucket) => {
      if (bucket) {
        if (writeError) throw writeError;
        checkCancellation(options?.signal, operationName);
      }
      writeStream.write(line);
      bytesWritten += Buffer.byteLength(line, 'utf-8');
      if (bucket) {
        counts[bucket]++;
        reportProgress?.(createProgress(counts.entities + counts.relations, total, `writing ${bucket}`));
      }
    });

    checkCancellation(options?.signal, operationName);

    await new Promise<void>((resolve, reject) => {
      writeStream.end(() => (writeError ? reject(writeError) : resolve()));
      writeStream.on('error', reject);
    });
    await restrictSensitiveFilePermissions(this.filePath);

    reportProgress?.(createProgress(total, total, operationName));

    return {
      bytesWritten,
      entitiesWritten: counts.entities,
      relationsWritten: counts.relations,
      durationMs: Date.now() - start,
    };
  }

  /**
   * A fully quoted CSV row; observations and tags join with `'; '`.
   *
   * @private Helper of `streamCSV`; it is not part of the public API.
   */
  private entityToCSVRow(entity: Entity): string {
    const quote = (s: string) => escapeCsvCell(s, { alwaysQuote: true });

    return [
      quote(entity.name),
      quote(entity.entityType),
      quote(entity.observations.join('; ')),
      quote((entity.tags ?? []).join('; ')),
      quote(entity.importance?.toString() ?? ''),
      quote(entity.createdAt ?? ''),
      quote(entity.lastModified ?? ''),
    ].join(',');
  }
}
