/** Unified manager for import, export, and backup operations. */

import { dirname, join } from 'path';
import type {
  Entity, Relation, KnowledgeGraph, ReadonlyKnowledgeGraph, ImportResult, BackupOptions, BackupResult,
  RestoreResult, ExportOptions, ExportResult, LongRunningOperationOptions,
} from '../types/index.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import {
  EntityManager, fireGovernanceAudits, preflightGovernedGraphMutation, type GovernanceHooks,
} from '../core/EntityManager.js';
import { RelationManager } from '../core/RelationManager.js';
import { bindCallerActor } from '../core/governedStorage.js';
import { visibilityWindowError } from '../utils/visibilityWindow.js';
import { FileOperationError } from '../utils/errors.js';
import {
  compress, COMPRESSION_CONFIG, STREAMING_CONFIG, checkCancellation, createProgressReporter, createProgress,
  validateFilePath, formatZodErrors,
} from '../utils/index.js';
import { escapeRegExp, unescapeCsvFormula } from '../utils/entityUtils.js';
import { StreamingExporter, type StreamResult } from './StreamingExporter.js';
import { BackupManager } from './BackupManager.js';
import { EntitySchema, CreateEntitySchema, RelationSchema, type SafeParseSchema } from '../utils/schemas.js';
import { OPTIONAL_PERSISTED_ENTITY_FIELDS } from '../core/persistedEntityFields.js';
import { setOwnValue } from '../utils/ownValue.js';
import { contradictsFireCap, FIRE_COUNT_CAP_MESSAGE, FIRE_COUNT_CAP_PATH } from '../utils/prospectiveFireCap.js';
import {
  ACCESS_CONTROL_FIELDS, ACCESS_CONTROL_LIST_FIELDS, ACCESS_CONTROL_VERSION, CSV_ENTITY_HEADER, CSV_ENTITY_HEADER_V2,
  CSV_FORMAT_MARKER, CSV_FORMAT_MARKER_PATTERN, CSV_RELATION_HEADER, FORMAT_VERSION, GRAPHML_FORMAT_KEY,
  GRAPHML_FORMAT_NAME, LIST_ESCAPE_VERSION, accessControlText, accessControlValueError, assertExportable, newerFormatWarning, type AccessControlField,
  csvEntityRow, csvRelationRow, joinList, splitList, splitListLegacy,
} from './csvFormat.js';
import { mdCode, mdText } from './markdownText.js';
import { PiiRedactor } from '../security/PiiRedactor.js';
import { durableWriteFile } from '../utils/durableWriteFile.js';
import { SkillManager } from '../agent/skills/SkillManager.js';
import { SkillPublisher, type PublishResult, type ImportReport } from '../agent/skills/SkillPublisher.js';
export type { ImportConflict, ImportReport, PublishResult } from '../agent/skills/SkillPublisher.js';

/** Opt-in PII redaction for export and backup surfaces; the live graph is never mutated. */
export interface PiiRedactionOption { redactPii?: boolean }
/**
 * `includeRestricted: true` lets an export write restricted entities (`isRestricted`) into a format whose readers can
 * drop the restriction: every format except `json`.
 */
export interface RestrictedExportOption { includeRestricted?: boolean }

/** Output formats that the export operations support. */
export type ExportFormat =
  'json' | 'csv' | 'graphml' | 'gexf' | 'dot' | 'markdown' | 'mermaid' | 'turtle' | 'rdf-xml' | 'json-ld';
/** Input formats that the import operations support. */
export type ImportFormat = 'json' | 'csv' | 'graphml';
/** Conflict rule for an import: replace, skip or merge the existing entity, or fail. */
export type MergeStrategy = 'replace' | 'skip' | 'merge' | 'fail';

/** Conversation input for an ingest run: an ordered list of role-tagged messages. */
export interface IngestInput {
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string; timestamp?: string }>;
  source?: string;
  metadata?: Record<string, unknown>;
}

/** Relation type linking each ingested entity to its ingest manifest. */
export const INGEST_DERIVED_FROM_RELATION = 'derived_from';
/** Entity type of the per-run ingest manifest entity. */
export const INGEST_MANIFEST_ENTITY_TYPE = 'ingest-manifest';
/** Observation prefix of manifest chunk lines: prefix plus a `JSON.stringify` payload. */
export const INGEST_CHUNK_PREFIX = '[chunk]: ';

/** Ingestion cost/quality dial: `lightweight` never calls the LLM provider, `accurate` also runs the `validate` hook. */
export type IngestMode = 'accurate' | 'balanced' | 'lightweight';

/** Summed LLM token usage for one ingest run. */
export interface IngestTokenUsage { input: number; output: number; approximate: boolean }

/** Artifacts produced by an ingest run, handed to the accurate-mode validator. */
export interface IngestProduced { ingestId: string; manifestEntity: string; entities: Entity[]; relations: Relation[] }

/** Feedback returned by an accurate-mode ingest validator. */
export interface IngestValidationFeedback { valid: boolean; issues?: string[] }

/** Options that control how an ingest run maps messages to entities and observations. */
export interface IngestOptions {
  projectId?: string;
  entityType?: string;
  tags?: string[];
  chunkBy?: 'exchange' | 'paragraph' | 'fixed';
  maxChunkSize?: number;
  deduplicateThreshold?: number;
  dryRun?: boolean;
  mode?: IngestMode;
  keepSourceText?: boolean;
  llmProvider?: import('../search/LLMQueryPlanner.js').LLMProvider;
  validate?: (produced: IngestProduced) => Promise<IngestValidationFeedback>;
}

/** Counts and details that an ingest run returns. */
export interface IngestResult {
  entitiesCreated: number;
  observationsAdded: number;
  skippedDuplicates: number;
  entityNames: string[];
  ingestId: string;
  manifestEntity: string;
  chunkCount: number;
  tokenUsage?: IngestTokenUsage;
  validation?: IngestValidationFeedback;
}

/** Metadata that a backup file records: time, graph counts, size and compression. */
export interface BackupMetadata {
  timestamp: string; entityCount: number; relationCount: number; fileSize: number; description?: string;
  compressed?: boolean; originalSize?: number; compressionRatio?: number; compressionFormat?: 'brotli' | 'none';
}

/** One backup file on disk, with its path, metadata and size. */
export interface BackupInfo { fileName: string; filePath: string; metadata: BackupMetadata; compressed: boolean; size: number }

/** Options for splitting a transcript into sessions (`minMessages` defaults to 2). */
export interface SplitOptions { minMessages?: number; delimiters?: RegExp[]; dryRun?: boolean }

/** Result of a transcript split: session counts and a preview of each kept session. */
export interface SplitResult {
  sessionsFound: number;
  sessionsKept: number;
  sessionsSkipped: number;
  sessions: Array<{ index: number; messageCount: number; preview: string }>;
}

/** Options for the HTML graph visualization; without `outputPath` the HTML is only returned, and a `..` segment in it is refused. */
export interface VisualizeOptions { maxEntities?: number; projectId?: string; outputPath?: string; title?: string }

/** Optional managers and governance hooks that an `IOManager` uses for writes. */
export interface IOManagerOptions {
  /** The base path from which the backup folder and the skill root are named; the storage path when unset. */
  sidecarBasePath?: string;
  entityManager?: EntityManager;
  relationManager?: RelationManager;
  governanceHooks?: GovernanceHooks;
}

const DEFAULT_EXPORT_REDACTOR = new PiiRedactor();
const MAX_INPUT_SIZE = 10 * 1024 * 1024;
const MAX_IMPORT_ITEMS = 100000;
const TURTLE_ECHARS: Record<string, string> = { '\n': '\\n', '\r': '\\r', '\t': '\\t', '\b': '\\b', '\f': '\\f' };
// [id, scope, attr.name, attr.type] of the GraphML <key> elements.
const GRAPHML_KEYS = [
  [GRAPHML_FORMAT_KEY, 'graph', GRAPHML_FORMAT_NAME, 'int'],
  ['d0', 'node', 'entityType', 'string'], ['d1', 'node', 'observations', 'string'],
  ['d2', 'node', 'createdAt', 'string'], ['d3', 'node', 'lastModified', 'string'],
  ['d4', 'node', 'tags', 'string'], ['d5', 'node', 'importance', 'double'],
  ...ACCESS_CONTROL_FIELDS.map((field, i) => [`d${6 + i}`, 'node', field, 'string']),
  ['e0', 'edge', 'relationType', 'string'], ['e1', 'edge', 'createdAt', 'string'],
  ['e2', 'edge', 'lastModified', 'string'],
];

/** A parsed import: the graph, and one message for each record that was read but not kept. */
type ParsedImport = KnowledgeGraph & { errors?: string[]; warnings?: string[] };
type Chunk = IngestInput['messages'];
type Distiller = import('../agent/reconstruction/MemoryDistiller.js').MemoryDistiller;

/**
 * Raw text of the first GraphML `<data key="...">` element in one node or edge body (no entity decoding).
 *
 * @param xml - Inner XML of one `<node>` or `<edge>` element.
 * @param key - The `key` attribute to look up; regex characters are escaped.
 * @returns The element text, or `undefined` when no element has that key.
 */
export function readGraphMlDataValue(xml: string, key: string): string | undefined {
  return new RegExp(`<data\\s+key="${escapeRegExp(key)}">([^<]*)<\\/data>`).exec(xml)?.[1];
}

const XML_NAMED_ENTITIES: Record<string, string> = { lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' };
const GRAPHML_DATA_RE = /<data\s+key="([^"]+)">([^<]*)<\/data>/g;
const GRAPHML_EDGE_SOURCE_RE = /source="([^"]+)"/;
const GRAPHML_EDGE_TARGET_RE = /target="([^"]+)"/;

/** Whether `code` is a character of the XML 1.0 `Char` production, the only kind that a character reference can name. */
const isXmlChar = (code: number): boolean =>
  code === 0x9 || code === 0xA || code === 0xD || (code >= 0x20 && code <= 0xD7FF) ||
  (code >= 0xE000 && code <= 0xFFFD) || (code >= 0x10000 && code <= 0x10FFFF);

/**
 * Decode the five XML entities and the numeric character references (`&#10;`, `&#x0A;`) in one pass, so the text
 * `&amp;#10;` reads as `&#10;` and never as a line feed. A reference to a code point that XML 1.0 forbids or that
 * is outside Unicode stays as written.
 */
function decodeXmlEntities(value: string): string {
  if (value.indexOf('&') === -1) return value;
  return value.replace(/&(?:(lt|gt|quot|apos|amp)|#(\d+)|#x([0-9a-fA-F]+));/g, (reference, name?: string, dec?: string, hex?: string) => {
    if (name !== undefined) return XML_NAMED_ENTITIES[name];
    const code = dec !== undefined ? Number(dec) : parseInt(hex!, 16);
    return isXmlChar(code) ? String.fromCodePoint(code) : reference;
  });
}

/** Escape HTML text; the apostrophe becomes `&#39;`. */
function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

const LONE_SURROGATE = /[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;
// eslint-disable-next-line no-control-regex -- the XML 1.0 Char production is the point
const XML_ILLEGAL = /[\x00-\x08\x0B\x0C\x0E-\x1F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?<![\uD800-\uDBFF])[\uDC00-\uDFFF]/g;
// eslint-disable-next-line no-control-regex -- fast bitmap pre-check avoiding lookaround regex on clean text
const XML_ILLEGAL_FAST = /[\x00-\x08\x0B\x0C\x0E-\x1F\uD800-\uDFFF\uFFFE\uFFFF]/;
// eslint-disable-next-line no-control-regex -- fast pre-check for XML element text escaping
const XML_TEXT_FAST = /[\x00-\x08\x0B-\x1F&<>"'\uD800-\uDFFF\uFFFE\uFFFF]/;
// eslint-disable-next-line no-control-regex -- fast pre-check for XML attribute escaping
const XML_ATTR_FAST = /[\x00-\x1F&<>"'\uD800-\uDFFF\uFFFE\uFFFF]/;

/** XML 1.0 refuses U+0000 to U+0008, U+000B, U+000C, U+000E to U+001F, U+FFFE, U+FFFF and a lone surrogate, even as a character reference: each becomes U+FFFD. */
const xmlLegal = (text: string): string => (XML_ILLEGAL_FAST.test(text) ? text.replace(XML_ILLEGAL, '\uFFFD') : text);

/** Apply `xmlLegal` to a list only when at least one item contains a potentially illegal code unit. */
function legalList(items: readonly string[]): readonly string[] {
  for (let i = 0; i < items.length; i++) {
    if (XML_ILLEGAL_FAST.test(items[i])) {
      return items.map(xmlLegal);
    }
  }
  return items;
}

/** URI component of a name; a lone surrogate becomes U+FFFD first, because `encodeURIComponent` throws on it. */
const uriPart = (text: string): string => encodeURIComponent(text.replace(LONE_SURROGATE, '\uFFFD'));

/** Words that the Mermaid flowchart grammar reads as a keyword when they stand where a node id stands, in any letter case. */
const MERMAID_KEYWORD = /^(end|graph|subgraph|flowchart|class|classDef|click|style|linkStyle|default|direction)$/i;

/** A node id that the flowchart grammar can misread: a keyword, or a first character that is a digit. */
const isFragileMermaidId = (id: string): boolean => MERMAID_KEYWORD.test(id) || /^[0-9]/.test(id);

// Characters that a quoted Mermaid label must write as an entity code (`#59;`, `#quot;`).
const MERMAID_ENTITY: Record<string, string> = {
  '"': 'quot', '#': '35', '&': 'amp', ';': '59', '`': '96', '[': '91', ']': '93', '(': '40', ')': '41',
  '{': '123', '}': '125', '<': 'lt', '>': 'gt',
};

/** Text of a quoted Mermaid label: each line break becomes `<br/>` and each fragile character becomes its entity code. */
const escapeMermaidLabel = (text: string): string =>
  text.split(/\r\n|[\r\n]/).map(part => part.replace(/["#&;`[\](){}<>]/g, c => `#${MERMAID_ENTITY[c]};`)).join('<br/>');

/** Single-pass XML escaper handling entities, whitespace refs (`isAttr`), illegal C0 controls, and lone surrogates. */
function escapeXmlSinglePass(s: string, isAttr: boolean): string {
  const len = s.length;
  let out = '';
  let last = 0;

  for (let i = 0; i < len; i++) {
    const code = s.charCodeAt(i);
    let rep: string | undefined;

    if (code < 0x20) {
      if (code === 0x0D) rep = '&#13;';
      else if (code === 0x09) rep = isAttr ? '&#9;' : undefined;
      else if (code === 0x0A) rep = isAttr ? '&#10;' : undefined;
      else rep = '\uFFFD';
    } else if (code === 0x26) {
      rep = '&amp;';
    } else if (code === 0x3C) {
      rep = '&lt;';
    } else if (code === 0x3E) {
      rep = '&gt;';
    } else if (code === 0x22) {
      rep = '&quot;';
    } else if (code === 0x27) {
      rep = '&apos;';
    } else if (code >= 0xD800) {
      if (code <= 0xDBFF) {
        if (i + 1 < len) {
          const next = s.charCodeAt(i + 1);
          if (next >= 0xDC00 && next <= 0xDFFF) {
            i++;
            continue;
          }
        }
        rep = '\uFFFD';
      } else if (code <= 0xDFFF || code === 0xFFFE || code === 0xFFFF) {
        rep = '\uFFFD';
      }
    }

    if (rep !== undefined) {
      if (i > last) out += s.slice(last, i);
      out += rep;
      last = i + 1;
    }
  }

  if (last === 0) return s;
  return last < len ? out + s.slice(last) : out;
}

/**
 * Escape an XML attribute value: as `escapeXml`, and a tab, a line feed or a carriage return becomes a character
 * reference, because an XML parser replaces each of them with a space in an attribute value.
 */
const escapeXmlAttr = (str: string): string => (XML_ATTR_FAST.test(str) ? escapeXmlSinglePass(str, true) : str);

/** Write each carriage return of escaped element text as a character reference, because an XML parser reads a raw one as a line feed. */
const crAsReference = (escaped: string): string => (escaped.indexOf('\r') === -1 ? escaped : escaped.replace(/\r/g, '&#13;'));

/** Escape XML element text: as `escapeXml`, and a carriage return becomes a character reference. */
function escapeXmlText(str: string | number | undefined | null): string {
  if (str === undefined || str === null) return '';
  const s = typeof str === 'string' ? str : String(str);
  return XML_TEXT_FAST.test(s) ? escapeXmlSinglePass(s, false) : s;
}

/** Escape XML text; the apostrophe becomes `&apos;`, null and undefined give `''`, a number keeps its digits. */
function escapeXml(str: string | number | undefined | null): string {
  if (str === undefined || str === null) return '';
  return xmlLegal(String(str)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

function stringifyForInlineScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

const errorMessage = (err: unknown): string => (err instanceof Error ? err.message : String(err));
const relationKey = (r: Relation): string => `${r.from}|${r.to}|${r.relationType}`;
const importResult = (errors: string[] = [], warnings: string[] = []): ImportResult => ({
  entitiesAdded: 0, entitiesSkipped: 0, entitiesUpdated: 0, relationsAdded: 0, relationsSkipped: 0, errors, warnings,
});

/** Name and type line, plus a tag line when tags exist; the DOT and Mermaid exporters join these. */
function entityLabelParts(entity: Entity): string[] {
  const parts = [entity.name, `Type: ${entity.entityType}`];
  if (entity.tags?.length) parts.push(`Tags: ${entity.tags.join(', ')}`);
  return parts;
}

// Import limits. `kind` is JSON, CSV or GraphML; it picks the message text and the error path.
function importLimitError(kind: string, problem: string): FileOperationError {
  return new FileOperationError(`${kind} import ${problem}`, `${kind.toLowerCase()}-import`);
}

function assertImportSize(data: string, kind: string): void {
  if (data.length > MAX_INPUT_SIZE) {
    throw importLimitError(kind, `data exceeds maximum size of ${MAX_INPUT_SIZE / (1024 * 1024)}MB`);
  }
}

function importCountError(kind: string, what: 'entity' | 'relation'): FileOperationError {
  return importLimitError(kind, `exceeds maximum ${what} count of ${MAX_IMPORT_ITEMS}`);
}

/** True when the text has a line feed outside quotes: then LF is its line end, and a lone CR is data. */
function hasLineFeedOutsideQuotes(data: string): boolean {
  let quoted = false;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === '"') quoted = !quoted;
    else if (data[i] === '\n' && !quoted) return true;
  }
  return false;
}

/** One CSV record: its fields, the line where it starts, its trimmed raw text and a read error, if any. */
interface CsvRecord { fields: string[]; line: number; raw: string; error?: string }

const CSV_WS_RE = /\s/;

/**
 * Split CSV text into records (RFC 4180). A quoted field can hold commas, line breaks (CR, LF or CRLF) and
 * doubled quotes. LF and CRLF end a record outside quotes; a lone CR does too when `crEndsLine` is set (a file
 * with no LF outside quotes), and is data otherwise, as the released reader read it. A quote opens a quoted field only at the start of a field; elsewhere it is data.
 * Space around a record is dropped. A record that ends inside a quote has `error` set.
 */
function parseCsvRecords(data: string, crEndsLine = false): CsvRecord[] {
  const len = data.length;
  const records: CsvRecord[] = [];
  let fields: string[] = [];
  let field = '';
  let quoted = false;
  let fieldStart = true;
  let kept = 0; // length of `field` up to its last closing quote: only space after it is dropped at the record end
  let recordStart = 0;
  let recordLine = 1;
  let line = 1;

  const endRecord = (end: number, error?: string): void => {
    const finalField =
      kept === 0
        ? field.trimEnd()
        : kept === field.length
          ? field
          : field.slice(0, kept) + field.slice(kept).trimEnd();
    fields.push(finalField);
    records.push({ fields, line: recordLine, raw: data.slice(recordStart, end).trim(), error });
    fields = [];
    field = '';
    quoted = false;
    fieldStart = true;
    kept = 0;
    recordStart = end + 1;
    recordLine = line;
  };

  let i = 0;
  while (i < len) {
    if (quoted) {
      const qIdx = data.indexOf('"', i);
      if (qIdx === -1) {
        // Count any remaining newlines in the unterminated quoted field
        let nl = data.indexOf('\n', i);
        while (nl !== -1) {
          line++;
          nl = data.indexOf('\n', nl + 1);
        }
        field = field.length === 0 ? data.slice(i) : field + data.slice(i);
        i = len;
        break;
      }
      // Count newlines within [i, qIdx) only if a newline exists in that span
      let nl = data.indexOf('\n', i);
      while (nl !== -1 && nl < qIdx) {
        line++;
        nl = data.indexOf('\n', nl + 1);
      }
      if (qIdx + 1 < len && data.charCodeAt(qIdx + 1) === 34 /* '"' */) {
        field = field.length === 0 ? data.slice(i, qIdx + 1) : field + data.slice(i, qIdx + 1);
        i = qIdx + 2;
      } else {
        field = field.length === 0 ? data.slice(i, qIdx) : field + data.slice(i, qIdx);
        quoted = false;
        kept = field.length;
        i = qIdx + 1;
      }
      continue;
    }

    const code = data.charCodeAt(i);
    if (code === 34 /* '"' */ && fieldStart) {
      quoted = true;
      fieldStart = false;
      i++;
    } else if (code === 44 /* ',' */) {
      fields.push(field);
      field = '';
      fieldStart = true;
      kept = 0;
      i++;
    } else if (code === 10 /* '\n' */ || (code === 13 /* '\r' */ && crEndsLine)) {
      if (code === 13 && i + 1 < len && data.charCodeAt(i + 1) === 10) i++;
      line++;
      endRecord(i);
      i++;
    } else if (
      fieldStart &&
      fields.length === 0 &&
      (code === 32 || (code >= 9 && code <= 13) || (code >= 160 && CSV_WS_RE.test(data[i])))
    ) {
      i++; // leading space of a record
    } else {
      // Slice-scan an entire unquoted span until comma or line end
      const spanStart = i;
      i++;
      while (i < len) {
        const c = data.charCodeAt(i);
        if (c === 44 || c === 10 || (c === 13 && crEndsLine)) break;
        i++;
      }
      field = field.length === 0 ? data.slice(spanStart, i) : field + data.slice(spanStart, i);
      fieldStart = false;
    }
  }

  if (quoted) endRecord(len, 'unterminated quote');
  else if (recordStart < len) endRecord(len);
  return records;
}

/**
 * Id of the graph-level GraphML key named `memoryjs_format`, in any attribute order and with either quote, so a
 * tool that saves the file again with other key ids keeps the marker; `undefined` when there is no such key.
 */
function graphMlFormatKeyId(head: string): string | undefined {
  for (const [tag] of head.matchAll(/<key\b[^>]*>/g)) {
    const attrs = new Map([...tag.matchAll(/([\w.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map(m => [m[1], m[2] ?? m[3]]));
    if (attrs.get('attr.name') === GRAPHML_FORMAT_NAME && attrs.get('for') === 'graph' && attrs.get('id')) return attrs.get('id');
  }
  return undefined;
}

/** Extract all `<data key="...">...</data>` values from one node/edge body in one pass (first match wins per key). */
function extractGraphMlData(xml: string, out: Map<string, string>): void {
  out.clear();
  GRAPHML_DATA_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = GRAPHML_DATA_RE.exec(xml)) !== null) {
    const key = m[1];
    if (!out.has(key)) out.set(key, m[2]);
  }
}

/** Decoded text of the `<data>` element with key `id` or else `name` from an extracted map; `fallback` when both are empty or absent. */
function graphMlFieldFromMap(dataMap: Map<string, string>, id: string, name: string, fallback = ''): string {
  const raw = dataMap.get(id) || dataMap.get(name) || fallback;
  return raw ? decodeXmlEntities(raw) : '';
}

/** True when the policy allows the write that an import of `imported` makes (nothing for `skip` or `fail`). */
function dryRunAllowed(hooks: GovernanceHooks, existing: Entity | undefined, imported: Entity, strategy: MergeStrategy): boolean {
  if (!existing) return !hooks.canCreate || hooks.canCreate(imported);
  if (strategy !== 'merge' && strategy !== 'replace') return true;
  return !hooks.canUpdate || hooks.canUpdate(existing, imported);
}

/**
 * Apply the merge strategy to an entity that already exists in the graph. `merge` unions the observations and
 * the tags and takes the importance; every other field of the existing entity stays, the lifecycle of a prospective
 * intention included. `replace` copies every field, so it restores an intention from a backup.
 */
function mergeEntity(
  existing: Entity, importedEntity: Entity, strategy: MergeStrategy, dryRun: boolean, result: ImportResult,
): void {
  if (strategy === 'skip') {
    result.entitiesSkipped++;
  } else if (strategy === 'fail') {
    result.errors.push(`Entity "${importedEntity.name}" already exists`);
  } else if (strategy === 'replace' || strategy === 'merge') {
    result.entitiesUpdated++;
    if (dryRun) return;
    if (strategy === 'replace') {
      // Own data properties: a key such as `__proto__` inside a stored value stays data and sets no prototype.
      for (const [key, value] of Object.entries(importedEntity)) setOwnValue(existing as unknown as Record<string, unknown>, key, value);
      return;
    }
    existing.observations = [...new Set([...existing.observations, ...importedEntity.observations])];
    if (importedEntity.tags) existing.tags = [...new Set([...(existing.tags || []), ...importedEntity.tags])];
    if (importedEntity.importance !== undefined) existing.importance = importedEntity.importance;
    existing.lastModified = new Date().toISOString();
  }
}

const ENTITY_CORE_KEYS: ReadonlySet<string> = new Set(Object.keys(EntitySchema.shape));
// The fields that the storage backends persist besides the core ones, as the exporter writes them.
const ENTITY_STORED_KEYS: ReadonlySet<string> = new Set(OPTIONAL_PERSISTED_ENTITY_FIELDS);
const STORED_FIELD_SCHEMAS: Record<string, SafeParseSchema<unknown> | undefined> = CreateEntitySchema.shape;
const RELATION_KEYS: ReadonlySet<string> = new Set(Object.keys(RelationSchema.shape));

/**
 * Add the access-control fields of one CSV or GraphML record to an entity that passed `EntitySchema`. A field with
 * no text stays absent, so an import with the `merge` or `replace` strategy keeps the restriction of the existing
 * entity. A value that fails its schema throws, as a bad core field does.
 */
function addAccessControl(
  entity: Entity, text: (field: AccessControlField) => string | undefined,
  list: (text: string) => string[], format: 'CSV' | 'GraphML', position: number,
): Entity {
  for (const field of ACCESS_CONTROL_FIELDS) {
    const raw = text(field);
    if (raw === undefined || raw === '') continue;
    const value = ACCESS_CONTROL_LIST_FIELDS.has(field) ? list(raw) : raw;
    const invalid = accessControlValueError(field, value);
    if (invalid) throw new Error(`Invalid ${format} entity ${position}: ${invalid}`);
    const checked = STORED_FIELD_SCHEMAS[field]?.safeParse(value);
    if (checked && !checked.success) {
      throw new Error(`Invalid ${format} entity ${position}: ${field}: ${formatZodErrors(checked.error).join('; ')}`);
    }
    setOwnValue(entity as unknown as Record<string, unknown>, field, checked ? checked.data : value);
  }
  const window = visibilityWindowError(entity as unknown as Record<string, unknown>);
  if (window) throw new Error(`Invalid ${format} entity ${position}: ${window}`);
  return entity;
}

/**
 * Read one JSON entity. The core fields go through `EntitySchema`, a stored extension field through its create
 * schema (when it has one). A key that no backend persists is ignored and named in `warnings`. An entity that fails
 * a schema is dropped and named in `errors`. A key such as `__proto__` is never copied as an own key of the entity.
 */
function readJsonEntity(raw: unknown, index: number, errors: string[], warnings: string[]): Entity | undefined {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    errors.push(`Entity ${index + 1}: not an object`);
    return undefined;
  }
  const source = raw as Record<string, unknown>;
  const label = typeof source.name === 'string' ? `Entity "${source.name}"` : `Entity ${index + 1}`;
  const core: Record<string, unknown> = {};
  const stored: string[] = [];
  const unknown: string[] = [];
  for (const key of Object.keys(source)) {
    if (ENTITY_CORE_KEYS.has(key)) setOwnValue(core, key, source[key]);
    else if (ENTITY_STORED_KEYS.has(key)) stored.push(key);
    else unknown.push(key);
  }
  const parsed = EntitySchema.safeParse(core);
  if (!parsed.success) {
    errors.push(`${label}: ${formatZodErrors(parsed.error).join('; ')}`);
    return undefined;
  }
  const entity = parsed.data as Entity;
  for (const key of stored) {
    const checked = STORED_FIELD_SCHEMAS[key]?.safeParse(source[key]);
    if (checked && !checked.success) {
      errors.push(`${label}: ${key}: ${formatZodErrors(checked.error).join('; ')}`);
      return undefined;
    }
    setOwnValue(entity as unknown as Record<string, unknown>, key, checked ? checked.data : source[key]);
  }
  const window = visibilityWindowError(entity as unknown as Record<string, unknown>);
  if (window) {
    errors.push(`${label}: ${window}`);
    return undefined;
  }
  // Each stored field passed its own schema above; the count and the cap of one intention are checked together here.
  const { lifecycle, maxFireCount } = entity as unknown as { lifecycle?: { status: string; fireCount: number }; maxFireCount?: number };
  if (contradictsFireCap(lifecycle, maxFireCount)) {
    errors.push(`${label}: ${FIRE_COUNT_CAP_PATH.join('.')}: ${FIRE_COUNT_CAP_MESSAGE}`);
    return undefined;
  }
  for (const key of unknown) warnings.push(`${label}: unknown field "${key}" ignored`);
  return entity;
}

/**
 * Read one JSON relation like `readJsonEntity`: a key outside `RelationSchema` is ignored and named in `warnings`,
 * and every nested key of `properties` stays, because the storage backends keep the whole object.
 */
function readJsonRelation(raw: unknown, index: number, errors: string[], warnings: string[]): Relation | undefined {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    errors.push(`Relation ${index + 1}: not an object`);
    return undefined;
  }
  const source = raw as Record<string, unknown>;
  const label = typeof source.from === 'string' && typeof source.to === 'string'
    ? `Relation "${source.from}" -> "${source.to}"` : `Relation ${index + 1}`;
  const known: Record<string, unknown> = {};
  const unknown: string[] = [];
  let metadata: unknown;
  for (const key of Object.keys(source)) {
    if (key === 'metadata') metadata = source[key];
    else if (RELATION_KEYS.has(key)) setOwnValue(known, key, source[key]);
    else unknown.push(key);
  }
  const parsed = RelationSchema.safeParse(known);
  if (!parsed.success) {
    errors.push(`${label}: ${formatZodErrors(parsed.error).join('; ')}`);
    return undefined;
  }
  const relation = parsed.data as Relation;
  if (metadata !== undefined) {
    // The record schema leaves out an own `__proto__` key, so a plain record is copied here, key by key, as own data.
    if (metadata === null || typeof metadata !== 'object' || Array.isArray(metadata)) {
      errors.push(`${label}: metadata: expected a record`);
      return undefined;
    }
    const copy: Record<string, unknown> = {};
    for (const key of Object.keys(metadata)) setOwnValue(copy, key, (metadata as Record<string, unknown>)[key]);
    relation.metadata = copy;
  }
  // Both storage backends keep the whole `properties` object, so a nested key that the schema does not list stays,
  // as own data (the schema checks the keys that it lists).
  const rawProperties = source.properties;
  if (relation.properties && rawProperties !== null && typeof rawProperties === 'object') {
    const kept = relation.properties as Record<string, unknown>;
    for (const key of Object.keys(rawProperties)) {
      if (!Object.hasOwn(kept, key)) setOwnValue(kept, key, (rawProperties as Record<string, unknown>)[key]);
    }
  }
  for (const key of unknown) warnings.push(`${label}: unknown field "${key}" ignored`);
  return relation;
}

/** Plain write of an export that cannot stream, reported like a stream result. */
async function writeWhole(path: string, content: string, graph: ReadonlyKnowledgeGraph): Promise<StreamResult> {
  await durableWriteFile(path, content);
  return {
    bytesWritten: Buffer.byteLength(content, 'utf-8'),
    entitiesWritten: graph.entities.length,
    relationsWritten: graph.relations.length,
    durationMs: 0,
  };
}

/** The manifest line of one chunk: the prefixed JSON record, with the chunk text cut at 4000 characters when kept. */
function manifestLine(record: Record<string, unknown>, text: string, keepText: boolean): string {
  if (keepText) {
    record.text = text.slice(0, 4000);
    if (text.length > 4000) record.truncated = true;
  }
  return INGEST_CHUNK_PREFIX + JSON.stringify(record);
}

/** Distilled `[distilled] ...` observations of one chunk, minus those already present, plus the token usage. */
async function distillExtras(distiller: Distiller, chunk: Chunk, chunkId: string, observations: string[]) {
  const distilled = await distiller.distill(
    chunk.map((m, j) => ({ id: `${chunkId}:${j + 1}`, speaker: m.role, text: m.content, timestamp: m.timestamp })),
  );
  const seen = new Set(observations);
  const extra = distilled.sentences
    .map(s => `[distilled] ${s.text}`.slice(0, 5000))
    .filter(o => !seen.has(o) && (seen.add(o), true));
  return { extra, distilled };
}

/** Split `splitContent` at the first delimiter that matches, or return undefined when it gives fewer than two parts. */
function splitAt(splitContent: string, delimiter: RegExp): string[] | undefined {
  const flags = delimiter.flags.includes('g') ? delimiter.flags : delimiter.flags + 'g';
  if (!new RegExp(delimiter.source, flags).test(splitContent)) return undefined;
  // The first split keeps the delimiter at the start of the next part; the fallback drops it.
  const lookaheadFlags = delimiter.flags.replace(/[gm]/g, '') + 'm';
  let parts = splitContent.split(new RegExp(`(?=${delimiter.source})`, lookaheadFlags));
  if (parts.length <= 1) parts = splitContent.split(new RegExp(delimiter.source, flags));
  return parts.length > 1 ? parts : undefined;
}

/** The self-contained D3 page; the three arguments are the only varying parts. */
function renderGraphHtml(escapedTitle: string, nodesJson: string, linksJson: string): string {
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${escapedTitle}</title>
  <script src="https://d3js.org/d3.v7.min.js"></script>
  <style>
    body { margin: 0; font-family: sans-serif; background: #1a1a2e; }
    svg { width: 100vw; height: 100vh; }
    .node circle { stroke: #fff; stroke-width: 1.5px; cursor: grab; }
    .node circle:active { cursor: grabbing; }
    .node text { fill: #e0e0e0; font-size: 11px; pointer-events: none; }
    .link { stroke: #555; stroke-opacity: 0.6; }
    .link-label { fill: #888; font-size: 9px; pointer-events: none; }
    .tooltip { position: absolute; background: #16213e; color: #e0e0e0;
               padding: 8px 12px; border-radius: 4px; font-size: 12px;
               pointer-events: none; max-width: 300px; border: 1px solid #0f3460;
               display: none; }
    h1 { color: #e0e0e0; text-align: center; margin: 10px 0 0 0; font-size: 16px;
         position: absolute; width: 100%; top: 0; }
  </style>
</head>
<body>
  <h1>${escapedTitle}</h1>
  <svg></svg>
  <div class="tooltip" id="tooltip"></div>
  <script>
    const nodes = ${nodesJson};
    const links = ${linksJson};

    const width = window.innerWidth;
    const height = window.innerHeight;

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const svg = d3.select("svg")
      .attr("width", width)
      .attr("height", height);

    const g = svg.append("g");

    svg.call(
      d3.zoom()
        .scaleExtent([0.1, 10])
        .on("zoom", (event) => g.attr("transform", event.transform))
    );

    const simulation = d3.forceSimulation(nodes)
      .force("link", d3.forceLink(links).id(d => d.id).distance(120))
      .force("charge", d3.forceManyBody().strength(-300))
      .force("center", d3.forceCenter(width / 2, height / 2))
      .force("collision", d3.forceCollide().radius(d => Math.max(5, (d.importance || 1) * 3) + 10));

    svg.append("defs").append("marker")
      .attr("id", "arrowhead")
      .attr("viewBox", "0 -5 10 10")
      .attr("refX", 20)
      .attr("refY", 0)
      .attr("markerWidth", 6)
      .attr("markerHeight", 6)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,-5L10,0L0,5")
      .attr("fill", "#555");

    const link = g.append("g")
      .selectAll("line")
      .data(links)
      .enter().append("line")
      .attr("class", "link")
      .attr("stroke-width", 1.5)
      .attr("marker-end", "url(#arrowhead)");

    const linkLabel = g.append("g")
      .selectAll("text")
      .data(links)
      .enter().append("text")
      .attr("class", "link-label")
      .text(d => d.type);

    const node = g.append("g")
      .selectAll("g")
      .data(nodes)
      .enter().append("g")
      .attr("class", "node")
      .call(
        d3.drag()
          .on("start", (event, d) => {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x; d.fy = d.y;
          })
          .on("drag", (event, d) => { d.fx = event.x; d.fy = event.y; })
          .on("end", (event, d) => {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null; d.fy = null;
          })
      );

    node.append("circle")
      .attr("r", d => Math.max(5, (d.importance || 1) * 3))
      .attr("fill", d => color(d.type));

    node.append("text")
      .attr("dx", d => Math.max(5, (d.importance || 1) * 3) + 3)
      .attr("dy", 4)
      .text(d => d.id);

    const tooltip = document.getElementById("tooltip");

    function buildTooltip(d) {
      while (tooltip.firstChild) tooltip.removeChild(tooltip.firstChild);
      const header = document.createElement("div");
      header.textContent = d.id + " (" + d.type + ")";
      header.style.fontWeight = "bold";
      tooltip.appendChild(header);
      const meta = document.createElement("div");
      meta.textContent = "Importance: " + d.importance + "  Observations: " + d.observations;
      tooltip.appendChild(meta);
      d.observationList.forEach(obs => {
        const item = document.createElement("div");
        item.style.fontStyle = "italic";
        item.textContent = obs;
        tooltip.appendChild(item);
      });
    }

    node.on("mouseover", (event, d) => {
      buildTooltip(d);
      tooltip.style.display = "block";
      tooltip.style.left = (event.pageX + 12) + "px";
      tooltip.style.top = (event.pageY - 10) + "px";
    })
    .on("mousemove", (event) => {
      tooltip.style.left = (event.pageX + 12) + "px";
      tooltip.style.top = (event.pageY - 10) + "px";
    })
    .on("mouseout", () => { tooltip.style.display = "none"; });

    simulation.on("tick", () => {
      link
        .attr("x1", d => d.source.x)
        .attr("y1", d => d.source.y)
        .attr("x2", d => d.target.x)
        .attr("y2", d => d.target.y);

      linkLabel
        .attr("x", d => (d.source.x + d.target.x) / 2)
        .attr("y", d => (d.source.y + d.target.y) / 2);

      node.attr("transform", d => "translate(" + d.x + "," + d.y + ")");
    });
  </script>
</body>
</html>`;
}

/** Imports, exports, ingests and backs up the knowledge graph; writes use the supplied managers and governance hooks. */
export class IOManager {
  private readonly backupDir: string;
  private readonly sidecarBasePath?: string;
  private readonly entityManager?: EntityManager;
  private readonly relationManager?: RelationManager;
  private readonly governanceHooks?: GovernanceHooks;
  private readonly backups: BackupManager;

  constructor(
    private storage: GraphStorage,
    options: IOManagerOptions = {},
  ) {
    this.sidecarBasePath = options.sidecarBasePath;
    this.backupDir = join(dirname(this.sidecarBasePath ?? this.storage.getFilePath()), '.backups');
    this.entityManager = options.entityManager;
    this.relationManager = options.relationManager;
    this.governanceHooks = options.governanceHooks;
    this.backups = new BackupManager(storage, this.backupDir, options.governanceHooks);
  }

  /**
   * Publish every non-retired skill as a SKILL.md tree inside the storage directory.
   *
   * @experimental Recursa skill publishing.
   */
  async exportSkills(dir: string): Promise<PublishResult> {
    return this.skillPublisher().publish(validateFilePath(dir, this.storageDir(), true));
  }

  /**
   * Compare a published SKILL.md tree inside the storage directory with the skill entities.
   *
   * @experimental Recursa skill import.
   */
  async importSkills(dir: string): Promise<ImportReport> {
    return this.skillPublisher().importSkills(validateFilePath(dir, this.storageDir(), true));
  }

  private storageDir(): string {
    return dirname(this.sidecarBasePath ?? this.storage.getFilePath());
  }

  private skillPublisher(): SkillPublisher {
    return new SkillPublisher(this.storage, new SkillManager(this.storage), { root: this.storageDir() });
  }

  get backupManager(): BackupManager {
    return this.backups;
  }

  /**
   * Export graph to specified format; `redactPii` masks PII on a copy and never changes the input graph.
   *
   * The importable formats (`json`, `csv`, `graphml`) carry the access-control fields (`agentId`, `visibility`,
   * `allowedRoles`, `visibleFrom`, `visibleUntil`), so an import keeps each restriction. The export-only formats
   * (`gexf`, `dot`, `markdown`, `mermaid`, `turtle`, `rdf-xml`, `json-ld`) do not carry access control: an export
   * in one of them shows every exported entity to each reader of the file.
   */
  exportGraph(graph: ReadonlyKnowledgeGraph, format: ExportFormat, options?: PiiRedactionOption & RestrictedExportOption): string {
    if (format !== 'json') assertExportable(graph.entities, format, options?.includeRestricted);
    if (options?.redactPii) graph = DEFAULT_EXPORT_REDACTOR.redactGraph(graph);
    switch (format) {
      case 'json': return this.exportAsJson(graph);
      case 'csv': return this.exportAsCsv(graph);
      case 'graphml': return this.exportAsGraphML(graph);
      case 'gexf': return this.exportAsGEXF(graph);
      case 'dot': return this.exportAsDOT(graph);
      case 'markdown': return this.exportAsMarkdown(graph);
      case 'mermaid': return this.exportAsMermaid(graph);
      case 'turtle': return this.exportAsTurtle(graph);
      case 'rdf-xml': return this.exportAsRdfXml(graph);
      case 'json-ld': return this.exportAsJsonLd(graph);
      default: throw new Error(`Unsupported export format: ${String(format)}`);
    }
  }

  private entityIri(name: string): string {
    return `urn:memoryjs:entity:${uriPart(name)}`;
  }

  private relationIri(type: string): string {
    return `urn:memoryjs:rel:${uriPart(type)}`;
  }

  /** Escape for a Turtle string literal; C0 controls without a named escape become `\uXXXX`, U+007F stays. */
  private turtleEscape(s: string): string {
    return s
      .replace(/\\/g, '\\\\')
      .replace(/"/g, '\\"')
      // eslint-disable-next-line no-control-regex -- escaping C0 controls is the point
      .replace(/[\x00-\x1F]/g, c => TURTLE_ECHARS[c] ?? `\\u${c.charCodeAt(0).toString(16).toUpperCase().padStart(4, '0')}`);
  }

  private isValidNCName(s: string): boolean {
    return /^[A-Za-z_][A-Za-z0-9_\-.]*$/.test(s);
  }

  private exportAsTurtle(graph: ReadonlyKnowledgeGraph): string {
    const out = [
      '@prefix rdf: <http://www.w3.org/1999/02/22-rdf-syntax-ns#> .',
      '@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .',
      '@prefix dcterms: <http://purl.org/dc/terms/> .',
      '',
    ];

    for (const entity of graph.entities) {
      const block = [
        `<${this.entityIri(entity.name)}> a <urn:memoryjs:type:${uriPart(entity.entityType)}> ;`,
        `  rdfs:label "${this.turtleEscape(entity.name)}" ;`,
      ];
      for (const obs of entity.observations) block.push(`  rdfs:comment "${this.turtleEscape(obs)}" ;`);
      for (const tag of entity.tags ?? []) block.push(`  dcterms:subject "${this.turtleEscape(tag)}" ;`);
      if (entity.createdAt) block.push(`  dcterms:created "${this.turtleEscape(entity.createdAt)}" ;`);
      block[block.length - 1] = block[block.length - 1].replace(/ ;$/, ' .');
      out.push(block.join('\n'));
    }
    if (graph.entities.length > 0) out.push('');

    for (const relation of graph.relations) {
      out.push(`<${this.entityIri(relation.from)}> <${this.relationIri(relation.relationType)}> <${this.entityIri(relation.to)}> .`);
    }
    return out.join('\n');
  }

  /**
   * Export as RDF/XML. A relation type that is a valid NCName becomes a property element under `mjsRel:`;
   * any other type becomes an asserted `mjsRel:link` plus a reified `rdf:Statement`.
   * The local escaper does not escape the apostrophe.
   */
  private exportAsRdfXml(graph: ReadonlyKnowledgeGraph): string {
    const xmlEscape = (s: string): string =>
      crAsReference(xmlLegal(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'));
    const out = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<rdf:RDF',
      '  xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#"',
      '  xmlns:rdfs="http://www.w3.org/2000/01/rdf-schema#"',
      '  xmlns:dcterms="http://purl.org/dc/terms/"',
      '  xmlns:mjsRel="urn:memoryjs:rel:">',
    ];

    for (const entity of graph.entities) {
      const block = [
        `  <rdf:Description rdf:about="${xmlEscape(this.entityIri(entity.name))}">`,
        `    <rdf:type rdf:resource="urn:memoryjs:type:${xmlEscape(uriPart(entity.entityType))}"/>`,
        `    <rdfs:label>${xmlEscape(entity.name)}</rdfs:label>`,
      ];
      for (const obs of entity.observations) block.push(`    <rdfs:comment>${xmlEscape(obs)}</rdfs:comment>`);
      for (const tag of entity.tags ?? []) block.push(`    <dcterms:subject>${xmlEscape(tag)}</dcterms:subject>`);
      block.push('  </rdf:Description>');
      out.push(block.join('\n'));
    }

    for (const relation of graph.relations) {
      const fromIri = xmlEscape(this.entityIri(relation.from));
      const toIri = xmlEscape(this.entityIri(relation.to));
      const plain = this.isValidNCName(relation.relationType);
      const property = plain ? `mjsRel:${xmlEscape(relation.relationType)}` : 'mjsRel:link';
      const block = [
        `  <rdf:Description rdf:about="${fromIri}">`,
        `    <${property} rdf:resource="${toIri}"/>`,
        '  </rdf:Description>',
      ];
      if (!plain) {
        block.push(
          '  <rdf:Description>',
          '    <rdf:type rdf:resource="http://www.w3.org/1999/02/22-rdf-syntax-ns#Statement"/>',
          `    <rdf:subject rdf:resource="${fromIri}"/>`,
          `    <rdf:predicate rdf:resource="${xmlEscape(this.relationIri(relation.relationType))}"/>`,
          `    <rdf:object rdf:resource="${toIri}"/>`,
          '  </rdf:Description>',
        );
      }
      out.push(block.join('\n'));
    }

    out.push('</rdf:RDF>');
    return out.join('\n');
  }

  /** Export as JSON-LD; observations and tags use `@container: @set`, so each value is its own triple. */
  private exportAsJsonLd(graph: ReadonlyKnowledgeGraph): string {
    const context = {
      '@vocab': 'urn:memoryjs:', rdfs: 'http://www.w3.org/2000/01/rdf-schema#', dcterms: 'http://purl.org/dc/terms/',
      name: 'rdfs:label', entityType: '@type',
      observations: { '@id': 'rdfs:comment', '@container': '@set' }, tags: { '@id': 'dcterms:subject', '@container': '@set' },
      createdAt: 'dcterms:created', lastModified: 'dcterms:modified',
      from: { '@id': 'urn:memoryjs:rel:from', '@type': '@id' }, to: { '@id': 'urn:memoryjs:rel:to', '@type': '@id' },
      relationType: 'urn:memoryjs:rel:type',
    };
    const entityNodes = graph.entities.map(entity => ({
      '@id': this.entityIri(entity.name),
      name: entity.name,
      entityType: `urn:memoryjs:type:${uriPart(entity.entityType)}`,
      observations: entity.observations,
      ...(entity.tags && entity.tags.length > 0 ? { tags: entity.tags } : {}),
      ...(entity.createdAt ? { createdAt: entity.createdAt } : {}),
      ...(entity.lastModified ? { lastModified: entity.lastModified } : {}),
    }));
    const relationNodes = graph.relations.map(relation => ({
      '@id': 'urn:memoryjs:relation:' + [relation.from, relation.relationType, relation.to].map(uriPart).join(':'),
      from: this.entityIri(relation.from),
      to: this.entityIri(relation.to),
      relationType: relation.relationType,
    }));
    return JSON.stringify({ '@context': context, '@graph': [...entityNodes, ...relationNodes] }, null, 2);
  }

  /** Export with optional brotli compression and PII redaction; streams to `outputPath` for large graphs. */
  async exportGraphWithCompression(
    graph: ReadonlyKnowledgeGraph,
    format: ExportFormat,
    options?: ExportOptions & PiiRedactionOption & RestrictedExportOption
  ): Promise<ExportResult> {
    const wantsStream = options?.streaming ||
      (options?.outputPath && graph.entities.length >= STREAMING_CONFIG.STREAMING_THRESHOLD);
    if (wantsStream && options?.outputPath) {
      return this.streamExport(format, graph, options as ExportOptions & PiiRedactionOption & RestrictedExportOption & { outputPath: string });
    }

    const text = this.exportGraph(graph, format, { redactPii: options?.redactPii, includeRestricted: options?.includeRestricted });
    const rawSize = Buffer.byteLength(text, 'utf-8');
    const wantsBrotli = options?.compress === true ||
      (options?.compress !== false && rawSize > COMPRESSION_CONFIG.AUTO_COMPRESS_EXPORT_SIZE);
    const packed = wantsBrotli
      ? await compress(text, {
          quality: options?.compressionQuality ?? COMPRESSION_CONFIG.BROTLI_QUALITY_BATCH,
          mode: 'text',
        })
      : undefined;

    return {
      format,
      content: packed ? packed.compressed.toString('base64') : text,
      entityCount: graph.entities.length,
      relationCount: graph.relations.length,
      compressed: Boolean(packed),
      encoding: packed ? 'base64' : 'utf-8',
      originalSize: rawSize,
      compressedSize: packed ? packed.compressedSize : rawSize,
      compressionRatio: packed ? packed.ratio : 1,
    };
  }

  /** `json` streams as JSONL, `csv` as streaming CSV, other formats as one plain file write. */
  private async streamExport(
    format: ExportFormat,
    graph: ReadonlyKnowledgeGraph,
    options: ExportOptions & PiiRedactionOption & RestrictedExportOption & { outputPath: string }
  ): Promise<ExportResult> {
    const path = validateFilePath(options.outputPath, undefined, false);
    const exporter = new StreamingExporter(path);
    const { redactPii, includeRestricted } = options;

    const stats = format === 'json' ? await exporter.streamJSONL(graph, { redactPii })
      : format === 'csv' ? await exporter.streamCSV(graph, { redactPii, importable: true, includeRestricted })
      : await writeWhole(path, this.exportGraph(graph, format, { redactPii, includeRestricted }), graph);

    return {
      format,
      content: `Streamed to ${path}`,
      entityCount: stats.entitiesWritten,
      relationCount: stats.relationsWritten,
      compressed: false,
      encoding: 'utf-8',
      originalSize: stats.bytesWritten,
      compressedSize: stats.bytesWritten,
      compressionRatio: 1,
      streamed: true,
      outputPath: path,
    };
  }

  private exportAsJson(graph: ReadonlyKnowledgeGraph): string {
    return JSON.stringify(graph, null, 2);
  }

  private exportAsCsv(graph: ReadonlyKnowledgeGraph): string {
    return [
      CSV_FORMAT_MARKER, '# ENTITIES', CSV_ENTITY_HEADER, ...graph.entities.map(csvEntityRow),
      '', '# RELATIONS', CSV_RELATION_HEADER, ...graph.relations.map(csvRelationRow),
    ].join('\n');
  }

  // Entities first, then relations; ids are escaped here, the edge id counters stay with the writers.
  private mapGraphXml(
    graph: ReadonlyKnowledgeGraph,
    writeNode: (entity: Entity, id: string) => void,
    writeEdge: (relation: Relation, from: string, to: string) => void,
    escapeId: (name: string) => string = escapeXml,
  ): void {
    for (const entity of graph.entities) writeNode(entity, escapeId(entity.name));
    for (const relation of graph.relations) writeEdge(relation, escapeId(relation.from), escapeId(relation.to));
  }

  private exportAsGraphML(graph: ReadonlyKnowledgeGraph): string {
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<graphml xmlns="http://graphml.graphdrawing.org/xmlns">',
      ...GRAPHML_KEYS.map(([id, scope, name, type]) => `  <key id="${id}" for="${scope}" attr.name="${name}" attr.type="${type}"/>`),
      '  <graph id="G" edgedefault="directed">',
      `    <data key="${GRAPHML_FORMAT_KEY}">${FORMAT_VERSION}</data>`,
    ];
    // `text` is written as given, so every caller escapes it.
    const data = (key: string, text: string): string => `      <data key="${key}">${text}</data>`;

    let edgeId = 0;
    this.mapGraphXml(
      graph,
      (entity, nodeId) => {
        lines.push(
          `    <node id="${nodeId}">`,
          data('d0', escapeXmlText(entity.entityType)),
          data('d1', escapeXmlText(joinList(legalList(entity.observations)))),
        );
        if (entity.createdAt) lines.push(data('d2', escapeXmlText(entity.createdAt)));
        if (entity.lastModified) lines.push(data('d3', escapeXmlText(entity.lastModified)));
        if (entity.tags?.length) lines.push(data('d4', escapeXmlText(joinList(legalList(entity.tags)))));
        // `importance` is typed as a number, but a stored or hand-built value can be a string.
        if (entity.importance !== undefined) lines.push(data('d5', escapeXmlText(entity.importance)));
        const e = entity as unknown as Record<string, unknown>;
        if (
          e.agentId != null ||
          e.visibility != null ||
          e.allowedRoles != null ||
          e.visibleFrom != null ||
          e.visibleUntil != null
        ) {
          for (let i = 0; i < ACCESS_CONTROL_FIELDS.length; i++) {
            const text = accessControlText(entity, ACCESS_CONTROL_FIELDS[i]);
            if (text !== undefined) lines.push(data(`d${6 + i}`, escapeXmlText(xmlLegal(text))));
          }
        }
        lines.push('    </node>');
      },
      (relation, sourceId, targetId) => {
        lines.push(
          `    <edge id="e${edgeId++}" source="${sourceId}" target="${targetId}">`,
          data('e0', escapeXmlText(relation.relationType)),
        );
        if (relation.createdAt) lines.push(data('e1', escapeXmlText(relation.createdAt)));
        if (relation.lastModified) lines.push(data('e2', escapeXmlText(relation.lastModified)));
        lines.push('    </edge>');
      },
      escapeXmlAttr,
    );

    lines.push('  </graph>', '</graphml>');
    return lines.join('\n');
  }

  private exportAsGEXF(graph: ReadonlyKnowledgeGraph): string {
    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<gexf xmlns="http://www.gexf.net/1.2draft" version="1.2">',
      '  <meta>',
      '    <creator>Memory MCP Server</creator>',
      '  </meta>',
      '  <graph mode="static" defaultedgetype="directed">',
      '    <attributes class="node">',
      '      <attribute id="0" title="entityType" type="string"/>',
      '      <attribute id="1" title="observations" type="string"/>',
      '    </attributes>',
    ];

    const nodeLines: string[] = [];
    const edgeLines: string[] = [];
    let edgeId = 0;
    this.mapGraphXml(
      graph,
      (entity, nodeId) => {
        nodeLines.push(
          `      <node id="${nodeId}" label="${nodeId}">`,
          '        <attvalues>',
          `          <attvalue for="0" value="${escapeXmlAttr(entity.entityType)}"/>`,
          `          <attvalue for="1" value="${escapeXmlAttr(entity.observations.join('; '))}"/>`,
          '        </attvalues>',
          '      </node>',
        );
      },
      (relation, sourceId, targetId) => {
        edgeLines.push(`      <edge id="${edgeId++}" source="${sourceId}" target="${targetId}" label="${escapeXmlAttr(relation.relationType)}"/>`);
      },
      escapeXmlAttr,
    );

    // Array literals spread without a call, so the graph size does not limit the stack.
    return [
      ...lines, '    <nodes>', ...nodeLines, '    </nodes>',
      '    <edges>', ...edgeLines, '    </edges>', '  </graph>', '</gexf>',
    ].join('\n');
  }

  private exportAsDOT(graph: ReadonlyKnowledgeGraph): string {
    const escapeText = (str: string): string => str.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\n/g, '\\n');
    const escapeDot = (str: string): string => '"' + escapeText(str) + '"';
    const lines = ['digraph KnowledgeGraph {', '  rankdir=LR;', '  node [shape=box, style=rounded];', ''];

    for (const entity of graph.entities) {
      // Each part is escaped alone, then the parts join with `\n`, the DOT line break.
      lines.push(`  ${escapeDot(entity.name)} [label="${entityLabelParts(entity).map(escapeText).join('\\n')}"];`);
    }
    lines.push('');
    for (const relation of graph.relations) {
      lines.push(`  ${escapeDot(relation.from)} -> ${escapeDot(relation.to)} [label=${escapeDot(relation.relationType)}];`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  private exportAsMarkdown(graph: ReadonlyKnowledgeGraph): string {
    const lines = [
      '# Knowledge Graph Export',
      '',
      `**Exported:** ${new Date().toISOString()}`,
      `**Entities:** ${graph.entities.length}`,
      `**Relations:** ${graph.relations.length}`,
      '',
      '## Entities',
      '',
    ];

    for (const entity of graph.entities) {
      lines.push(`### ${mdText(entity.name)}`, '', `- **Type:** ${mdText(entity.entityType)}`);
      if (entity.tags?.length) lines.push(`- **Tags:** ${entity.tags.map(mdCode).join(', ')}`);
      if (entity.importance !== undefined) lines.push(`- **Importance:** ${entity.importance}/10`);
      if (entity.observations.length > 0) {
        lines.push('', '**Observations:**');
        for (const obs of entity.observations) lines.push(`- ${mdText(obs)}`);
      }
      lines.push('');
    }

    if (graph.relations.length > 0) {
      lines.push('## Relations', '');
      for (const relation of graph.relations) {
        lines.push(`- **${mdText(relation.from)}** → *${mdText(relation.relationType)}* → **${mdText(relation.to)}**`);
      }
      lines.push('');
    }
    return lines.join('\n');
  }

  private exportAsMermaid(graph: ReadonlyKnowledgeGraph): string {
    const sanitizeId = (str: string): string => str.replace(/[^a-zA-Z0-9_]/g, '_');
    const lines = ['graph LR', '  %% Knowledge Graph', ''];

    // One unique id per entity. The first entity with a sanitised name takes that name as its id, so a graph
    // without a collision keeps its ids. Every other entity (a repeated name, a name that sanitises alike,
    // an empty name) takes a numbered suffix that no other id has. An edge refers to the first entity of a name.
    const ids: string[] = [];
    const usedIds = new Set<string>();
    graph.entities.forEach((entity, i) => {
      const base = sanitizeId(entity.name);
      if (base && !isFragileMermaidId(base) && !usedIds.has(base)) {
        usedIds.add(base);
        ids[i] = base;
      }
    });
    graph.entities.forEach((entity, i) => {
      if (ids[i] !== undefined) return;
      const base = sanitizeId(entity.name) || 'node';
      const stem = isFragileMermaidId(base) ? `n_${base}` : base;
      let id = stem;
      for (let n = 2; usedIds.has(id); n++) id = `${stem}_${n}`;
      usedIds.add(id);
      ids[i] = id;
    });
    const nodeIds = new Map<string, string>();
    graph.entities.forEach((entity, i) => {
      if (!nodeIds.has(entity.name)) nodeIds.set(entity.name, ids[i]);
    });

    graph.entities.forEach((entity, i) => {
      lines.push(`  ${ids[i]}["${entityLabelParts(entity).map(escapeMermaidLabel).join('<br/>')}"]`);
    });
    lines.push('');
    for (const relation of graph.relations) {
      const fromId = nodeIds.get(relation.from);
      const toId = nodeIds.get(relation.to);
      if (!fromId || !toId) continue;
      // The grammar refuses an empty quoted label, so an empty relation type is an edge without a label.
      const label = escapeMermaidLabel(relation.relationType);
      lines.push(`  ${fromId} ${label ? `-->|"${label}"|` : '-->'} ${toId}`);
    }
    return lines.join('\n');
  }

  /** Import graph from formatted data; a parse failure returns zero counts and one error instead of throwing. */
  async importGraph(
    format: ImportFormat,
    data: string,
    mergeStrategy: MergeStrategy = 'skip',
    dryRun: boolean = false,
    options?: LongRunningOperationOptions
  ): Promise<ImportResult> {
    checkCancellation(options?.signal, 'importGraph');

    const report = createProgressReporter(options?.onProgress);
    report?.(createProgress(0, 100, 'importGraph'));

    let parsed: ParsedImport;
    try {
      report?.(createProgress(5, 100, 'parsing data'));
      checkCancellation(options?.signal, 'importGraph');
      switch (format) {
        case 'json': parsed = this.parseJsonImport(data); break;
        case 'csv': parsed = this.parseCsvImport(data); break;
        case 'graphml': parsed = this.parseGraphMLImport(data); break;
        default: throw new Error(`Unsupported import format: ${String(format)}`);
      }
      report?.(createProgress(20, 100, 'parsing complete'));
    } catch (error) {
      return importResult([`Failed to parse ${format} data: ${errorMessage(error)}`]);
    }

    return await this.mergeImportedGraph(parsed, mergeStrategy, dryRun, options);
  }

  private parseJsonImport(data: string): ParsedImport {
    assertImportSize(data, 'JSON');
    const parsed = JSON.parse(data);

    if (!parsed.entities || !Array.isArray(parsed.entities)) {
      throw new Error('Invalid JSON: missing or invalid entities array');
    }
    if (!parsed.relations || !Array.isArray(parsed.relations)) {
      throw new Error('Invalid JSON: missing or invalid relations array');
    }
    if (parsed.entities.length > MAX_IMPORT_ITEMS) throw importCountError('JSON', 'entity');
    if (parsed.relations.length > MAX_IMPORT_ITEMS) throw importCountError('JSON', 'relation');

    // An item that fails its schema is dropped and named in `errors`; an unknown field is ignored and named in `warnings`.
    const errors: string[] = [];
    const warnings: string[] = [];
    const keep = <T>(raws: unknown[], read: (raw: unknown, index: number, errors: string[], warnings: string[]) => T | undefined): T[] => {
      const out: T[] = [];
      for (let i = 0; i < raws.length; i++) {
        const item = read(raws[i], i, errors, warnings);
        if (item !== undefined) out.push(item);
      }
      return out;
    };

    return {
      entities: keep(parsed.entities, readJsonEntity),
      relations: keep(parsed.relations, readJsonRelation),
      errors,
      warnings,
    };
  }

  private validateImportedEntity(fields: Record<string, unknown>, format: 'CSV' | 'GraphML', position: number): Entity {
    return this.validateImported<Entity>(EntitySchema, 'entity', fields, format, position);
  }

  private validateImportedRelation(fields: Record<string, unknown>, format: 'CSV' | 'GraphML', position: number): Relation {
    return this.validateImported<Relation>(RelationSchema, 'relation', fields, format, position);
  }

  private validateImported<T>(
    schema: SafeParseSchema<unknown>, kind: 'entity' | 'relation', fields: Record<string, unknown>,
    format: 'CSV' | 'GraphML', position: number,
  ): T {
    // Callers build `fields` as fresh plain object literals with fixed safe keys,
    // so recursive prototype-key sanitization is unnecessary here.
    const parsed = schema.safeParse(fields);
    if (!parsed.success) {
      throw new Error(`Invalid ${format} ${kind} ${position}: ${formatZodErrors(parsed.error).join('; ')}`);
    }
    return parsed.data as T;
  }

  private parseCsvImport(data: string): ParsedImport {
    assertImportSize(data, 'CSV');

    const entities: Entity[] = [];
    const relations: Relation[] = [];
    const errors: string[] = [];
    const warnings: string[] = [];
    let section: 'entities' | 'relations' | null = null;
    let awaitingHeader = false;
    // The writer's first line is the format marker. A file without it is read as the released reader read it.
    let version = 1;
    let first = true;

    for (const record of parseCsvRecords(data, !hasLineFeedOutsideQuotes(data))) {
      const { raw } = record;
      if (!raw) continue;
      if (first) {
        first = false;
        const marker = CSV_FORMAT_MARKER_PATTERN.exec(raw);
        if (marker) {
          version = Number(marker[1]);
          if (version > FORMAT_VERSION) warnings.push(newerFormatWarning('CSV', marker[1]));
          // A file with a newer marker is read as the newest version that this reader knows.
          version = Math.min(version, FORMAT_VERSION);
          continue;
        }
      }
      const heading = raw.startsWith('# ENTITIES') ? 'entities' : raw.startsWith('# RELATIONS') ? 'relations' : null;
      if (heading) {
        section = heading;
        awaitingHeader = true;
        continue;
      }
      if (!section || raw.startsWith('#')) continue;
      if (awaitingHeader) {
        awaitingHeader = false;
        continue;
      }
      const expectedFirstHeader = section === 'entities' ? 'name' : 'from';
      if (record.fields[0] === expectedFirstHeader) {
        const header = section === 'entities' ? (version >= ACCESS_CONTROL_VERSION ? CSV_ENTITY_HEADER : CSV_ENTITY_HEADER_V2) : CSV_RELATION_HEADER;
        if (record.fields.join(',') === header) {
          warnings.push(`CSV record at line ${record.line}: repeated header row skipped`);
          continue;
        }
      }
      if (record.error) {
        errors.push(`CSV record at line ${record.line}: ${record.error}`);
        continue;
      }

      // A marked file holds guarded cells (`escapeCsvCell`) and escaped lists; take both off again.
      const rawFields = record.fields;
      let fields = rawFields;
      if (version >= LIST_ESCAPE_VERSION) {
        for (let fi = 0; fi < rawFields.length; fi++) {
          if (rawFields[fi].charCodeAt(0) === 39 /* "'" */) {
            fields = rawFields.map(unescapeCsvFormula);
            break;
          }
        }
      }
      const list = version >= LIST_ESCAPE_VERSION ? splitList : splitListLegacy;
      const entityMax = version >= ACCESS_CONTROL_VERSION ? 7 + ACCESS_CONTROL_FIELDS.length : 7;
      const [min, max] = section === 'entities' ? [2, entityMax] : [3, 5];
      if (fields.length < min || fields.length > max) {
        errors.push(
          `CSV ${section === 'entities' ? 'entity' : 'relation'} record at line ${record.line}: ` +
          `${fields.length} ${fields.length === 1 ? 'field' : 'fields'}, expected ${min} to ${max}`,
        );
        continue;
      }
      if (section === 'entities') {
        if (entities.length >= MAX_IMPORT_ITEMS) throw importCountError('CSV', 'entity');
        const rawImportance = fields[6]?.trim();
        const position = entities.length + 1;
        const entity = this.validateImportedEntity({
          name: fields[0],
          entityType: fields[1],
          observations: fields[2] ? list(fields[2]) : [],
          createdAt: fields[3] || undefined,
          lastModified: fields[4] || undefined,
          tags: fields[5] ? list(fields[5]) : undefined,
          importance: rawImportance ? Number(rawImportance) : undefined,
        }, 'CSV', position);
        if (version >= ACCESS_CONTROL_VERSION && fields.length > 7) {
          let hasAc = false;
          for (let k = 7; k < fields.length; k++) {
            if (fields[k] !== undefined && fields[k] !== '') { hasAc = true; break; }
          }
          if (hasAc) {
            addAccessControl(entity, field => fields[7 + ACCESS_CONTROL_FIELDS.indexOf(field)], list, 'CSV', position);
          }
        }
        entities.push(entity);
      } else {
        if (relations.length >= MAX_IMPORT_ITEMS) throw importCountError('CSV', 'relation');
        relations.push(this.validateImportedRelation({
          from: fields[0],
          to: fields[1],
          relationType: fields[2],
          createdAt: fields[3] || undefined,
          lastModified: fields[4] || undefined,
        }, 'CSV', relations.length + 1));
      }
    }

    return { entities, relations, errors, warnings };
  }

  private parseGraphMLImport(data: string): ParsedImport {
    const entities: Entity[] = [];
    const relations: Relation[] = [];
    const warnings: string[] = [];
    assertImportSize(data, 'GraphML');

    // The writer's graph-level data element is the format marker, and its key is declared with the name
    // `memoryjs_format`. A file without both is read as the released reader read it.
    const text = String(data);
    const firstItem = text.search(/<(?:node|edge)[\s>]/);
    const head = firstItem < 0 ? text : text.slice(0, firstItem);
    const keyId = graphMlFormatKeyId(head);
    const marker = keyId === undefined ? null
      : new RegExp(`<data\\s+key=["']${escapeRegExp(keyId)}["']\\s*>\\s*(\\d+)\\s*</data>`).exec(head);
    const version = marker ? Math.min(Number(marker[1]), FORMAT_VERSION) : 1;
    if (marker && Number(marker[1]) > FORMAT_VERSION) warnings.push(newerFormatWarning('GraphML', marker[1]));
    const list = version >= LIST_ESCAPE_VERSION ? splitList : splitListLegacy;
    const dataMap = new Map<string, string>();
    // `exec` coerces `data` to a string on every call, as a non-string `data` needs; `matchAll` would not.
    const nodeRegex = /<node\s+id="([^"]+)"[^>]*>([\s\S]*?)<\/node>/g;
    let nodeCount = 0;
    let match: RegExpExecArray | null;
    while ((match = nodeRegex.exec(data)) !== null) {
      const [, nodeId, body] = match;
      if (++nodeCount > MAX_IMPORT_ITEMS) throw importCountError('GraphML', 'entity');
      extractGraphMlData(body, dataMap);
      const rawImportance = graphMlFieldFromMap(dataMap, 'd5', 'importance').trim();
      const position = entities.length + 1;
      const entity = this.validateImportedEntity({
        name: decodeXmlEntities(nodeId),
        entityType: graphMlFieldFromMap(dataMap, 'd0', 'entityType', 'unknown'),
        observations: list(graphMlFieldFromMap(dataMap, 'd1', 'observations')),
        createdAt: graphMlFieldFromMap(dataMap, 'd2', 'createdAt') || undefined,
        lastModified: graphMlFieldFromMap(dataMap, 'd3', 'lastModified') || undefined,
        tags: list(graphMlFieldFromMap(dataMap, 'd4', 'tags')),
        importance: rawImportance ? Number(rawImportance) : undefined,
      }, 'GraphML', position);
      if (version >= ACCESS_CONTROL_VERSION) {
        let hasAc = false;
        for (let i = 0; i < ACCESS_CONTROL_FIELDS.length; i++) {
          if (dataMap.has(`d${6 + i}`) || dataMap.has(ACCESS_CONTROL_FIELDS[i])) {
            hasAc = true;
            break;
          }
        }
        if (hasAc) {
          addAccessControl(
            entity,
            field => graphMlFieldFromMap(dataMap, `d${6 + ACCESS_CONTROL_FIELDS.indexOf(field)}`, field),
            list,
            'GraphML',
            position,
          );
        }
      }
      entities.push(entity);
    }

    const edgeRegex = /<edge\s+([^>]*?)>([\s\S]*?)<\/edge>/g;
    let edgeCount = 0;
    while ((match = edgeRegex.exec(data)) !== null) {
      const [, attrs, body] = match;
      if (++edgeCount > MAX_IMPORT_ITEMS) throw importCountError('GraphML', 'relation');
      const source = GRAPHML_EDGE_SOURCE_RE.exec(attrs);
      const target = GRAPHML_EDGE_TARGET_RE.exec(attrs);
      if (!source || !target) continue;
      extractGraphMlData(body, dataMap);
      relations.push(this.validateImportedRelation({
        from: decodeXmlEntities(source[1]),
        to: decodeXmlEntities(target[1]),
        relationType: graphMlFieldFromMap(dataMap, 'e0', 'relationType', 'related_to'),
        createdAt: graphMlFieldFromMap(dataMap, 'e1', 'createdAt') || undefined,
        lastModified: graphMlFieldFromMap(dataMap, 'e2', 'lastModified') || undefined,
      }, 'GraphML', relations.length + 1));
    }

    return { entities, relations, warnings };
  }

  private async mergeImportedGraph(
    importedGraph: ParsedImport,
    mergeStrategy: MergeStrategy,
    dryRun: boolean,
    options?: LongRunningOperationOptions
  ): Promise<ImportResult> {
    checkCancellation(options?.signal, 'importGraph');
    const report = createProgressReporter(options?.onProgress);
    // The policy decides the import as a write of the caller of `withGovernanceActor`.
    const hooks = bindCallerActor(this.governanceHooks);

    const beforeGraph = await this.storage.loadGraph();
    const existingGraph: KnowledgeGraph = dryRun
      ? (beforeGraph as KnowledgeGraph)
      : await this.storage.getGraphForMutation();
    const result = importResult([...(importedGraph.errors ?? [])], [...(importedGraph.warnings ?? [])]);

    const entitiesByName = new Map<string, Entity>();
    for (const entity of existingGraph.entities) entitiesByName.set(entity.name, entity);
    const knownRelations = new Set<string>();
    for (const relation of existingGraph.relations) knownRelations.add(relationKey(relation));

    // Entity items report 20-60 percent, relation items 60-95 percent.
    const totalEntities = importedGraph.entities.length;
    const totalRelations = importedGraph.relations.length;

    for (const [i, importedEntity] of importedGraph.entities.entries()) {
      checkCancellation(options?.signal, 'importGraph');
      const existing = entitiesByName.get(importedEntity.name);
      // A dry run asks the policy too, so its counts match a real run; a denial is listed as an error.
      if (dryRun && hooks && !dryRunAllowed(hooks, existing, importedEntity, mergeStrategy)) {
        result.errors.push(`Entity "${importedEntity.name}": the governance policy denies the ${existing ? 'update' : 'create'}`);
        continue;
      }
      if (existing) {
        mergeEntity(existing, importedEntity, mergeStrategy, dryRun, result);
      } else {
        result.entitiesAdded++;
        // A dry run records the name as well, so the later items of the import count as in a real run.
        entitiesByName.set(importedEntity.name, importedEntity);
        if (!dryRun) existingGraph.entities.push(importedEntity);
      }
      report?.(createProgress(Math.round(20 + ((i + 1) / totalEntities) * 40), 100, 'importing entities'));
    }

    report?.(createProgress(60, 100, 'importing relations'));

    for (const [i, importedRelation] of importedGraph.relations.entries()) {
      checkCancellation(options?.signal, 'importGraph');
      const key = relationKey(importedRelation);

      if (!entitiesByName.has(importedRelation.from)) {
        result.errors.push(`Relation source entity "${importedRelation.from}" does not exist`);
        continue;
      }
      if (!entitiesByName.has(importedRelation.to)) {
        result.errors.push(`Relation target entity "${importedRelation.to}" does not exist`);
        continue;
      }

      if (!knownRelations.has(key)) {
        result.relationsAdded++;
        knownRelations.add(key);
        if (!dryRun) existingGraph.relations.push(importedRelation);
      } else if (mergeStrategy === 'fail') {
        result.errors.push(`Relation "${key}" already exists`);
      } else {
        result.relationsSkipped++;
      }
      report?.(createProgress(Math.round(60 + ((i + 1) / totalRelations) * 35), 100, 'importing relations'));
    }

    checkCancellation(options?.signal, 'importGraph');
    report?.(createProgress(95, 100, 'saving graph'));

    if (!dryRun && (mergeStrategy !== 'fail' || result.errors.length === 0)) {
      const auditEvents = preflightGovernedGraphMutation(hooks, beforeGraph, existingGraph);
      await this.storage.saveGraph(existingGraph);
      fireGovernanceAudits(hooks, auditEvents, 'IOManager');
    }

    report?.(createProgress(100, 100, 'importGraph'));
    return result;
  }

  /** Create a backup of the current knowledge graph; `redactPii` builds it from redacted copies. */
  async createBackup(options?: (BackupOptions & PiiRedactionOption) | string): Promise<BackupResult> { return this.backups.create(options); }

  /** List all available backups, sorted by timestamp (newest first). */
  async listBackups(): Promise<BackupInfo[]> { return this.backups.list(); }

  /** Restore the knowledge graph from a backup file. */
  async restoreFromBackup(backupPath: string): Promise<RestoreResult> { return this.backups.restore(backupPath); }

  /** Delete a specific backup file. */
  async deleteBackup(backupPath: string): Promise<void> { return this.backups.delete(backupPath); }

  /** Clean old backups, keeping only the most recent N. */
  async cleanOldBackups(keepCount: number = 10): Promise<number> { return this.backups.cleanOld(keepCount); }

  /** Get the path to the backup directory. */
  getBackupDir(): string { return this.backups.getDir(); }

  /**
   * Ingest pre-normalized conversation data: chunk entities first, then an `ingest-<id>` manifest entity,
   * then one `derived_from` relation per chunk entity.
   */
  async ingest(
    input: IngestInput | IngestInput[],
    options: IngestOptions = {}
  ): Promise<IngestResult> {
    const inputs = Array.isArray(input) ? input : [input];
    const entityType = options.entityType ?? 'memory';
    const chunkBy = options.chunkBy ?? 'exchange';
    const dryRun = options.dryRun ?? false;
    const mode: IngestMode = options.mode ?? 'balanced';
    const keepSourceText = options.keepSourceText ?? false;
    const baseTags = [...(options.tags ?? []), 'ingested'];

    const { createHash, randomBytes } = await import('crypto');
    const sha256 = (text: string): string => createHash('sha256').update(text).digest('hex');
    const ingestId = randomBytes(4).toString('hex');
    const manifestEntity = `ingest-${ingestId}`;

    const result: IngestResult = {
      entitiesCreated: 0,
      observationsAdded: 0,
      skippedDuplicates: 0,
      entityNames: [],
      ingestId,
      manifestEntity,
      chunkCount: 0,
    };

    let distiller: Distiller | undefined;
    if (options.llmProvider && !dryRun) {
      const { MemoryDistiller } = await import('../agent/reconstruction/MemoryDistiller.js');
      distiller = new MemoryDistiller(options.llmProvider, {
        mode: mode === 'lightweight' ? 'heuristic-only' : mode === 'accurate' ? 'llm-preferred' : 'auto',
        heuristicStrictness: mode === 'accurate' && !options.validate ? 'strict' : 'normal',
      });
    }

    const graph = await this.storage.loadGraph();
    const knownHashes = new Set<string>();
    for (const e of graph.entities) {
      knownHashes.add(sha256(e.observations.join('\n')));
      if (e.contentHash) knownHashes.add(e.contentHash);
    }

    const em = this.entityManager ?? new EntityManager(this.storage);

    const manifestLines: string[] = [];
    const createdEntities: Entity[] = [];
    let chunkNo = 0;
    let tokenUsage: IngestTokenUsage | undefined;

    for (const inp of inputs) {
      const chunks = this._chunkMessages(inp.messages, chunkBy, options.maxChunkSize);
      const source = inp.source ?? `ingest-${new Date().toISOString().slice(0, 10)}`;
      let offset = 0;

      for (let i = 0; i < chunks.length; i++) {
        const chunk = chunks[i];
        const entityName = `${source}-${String(i + 1).padStart(3, '0')}`;
        const observations = chunk.map(m => `[${m.role}] ${m.content}`);
        const chunkText = observations.join('\n');
        const hash = sha256(chunkText);

        const chunkId = `${ingestId}-chunk-${++chunkNo}`;
        const record = { id: chunkId, source, offset, length: chunkText.length, hash };
        manifestLines.push(manifestLine(record, chunkText, keepSourceText));
        offset += chunkText.length + 1;

        if (knownHashes.has(hash)) {
          result.skippedDuplicates++;
          continue;
        }

        let extraObs: string[] = [];
        if (distiller) {
          const { extra, distilled } = await distillExtras(distiller, chunk, chunkId, observations);
          extraObs = extra;
          if (distilled.tokenUsage) {
            tokenUsage = {
              input: (tokenUsage?.input ?? 0) + distilled.tokenUsage.input,
              output: (tokenUsage?.output ?? 0) + distilled.tokenUsage.output,
              approximate: (tokenUsage?.approximate ?? false) || distilled.tokenUsage.approximate,
            };
          }
        }

        const allObs = [...observations, ...extraObs];
        result.entitiesCreated++;
        result.observationsAdded += allObs.length;
        result.entityNames.push(entityName);
        if (dryRun) continue;

        const recordedAt = new Date().toISOString();
        try {
          const [created] = await em.createEntities([{
            name: entityName,
            entityType,
            observations: allObs,
            tags: [...baseTags],
            projectId: options.projectId,
            contentHash: hash,
            observationMeta: allObs.map(content => ({ content, recordedAt, sourceRef: chunkId })),
          }]);
          createdEntities.push(created);
        } catch (err) {
          throw new Error(
            `[ingest] Failed to create entity '${entityName}' (source: ${source}, chunk: ${i + 1}): ${errorMessage(err)}`
          );
        }
        knownHashes.add(hash);
      }
    }

    result.chunkCount = chunkNo;
    if (tokenUsage) result.tokenUsage = tokenUsage;

    let createdRelations: Relation[] = [];
    if (!dryRun && manifestLines.length > 0) {
      try {
        await em.createEntities([{
          name: manifestEntity,
          entityType: INGEST_MANIFEST_ENTITY_TYPE,
          observations: manifestLines,
          tags: [...baseTags, INGEST_MANIFEST_ENTITY_TYPE],
          projectId: options.projectId,
        }]);
      } catch (err) {
        throw new Error(`[ingest] Failed to create manifest '${manifestEntity}': ${errorMessage(err)}`);
      }
      if (createdEntities.length > 0) {
        const rm = this.relationManager ?? new RelationManager(this.storage);
        createdRelations = await rm.createRelations(createdEntities.map(e => ({
          from: e.name,
          to: manifestEntity,
          relationType: INGEST_DERIVED_FROM_RELATION,
        })));
      }
    }

    if (mode === 'accurate' && options.validate && !dryRun) {
      result.validation = await options.validate({
        ingestId,
        manifestEntity,
        entities: createdEntities,
        relations: createdRelations,
      });
    }

    return result;
  }

  private _chunkMessages(messages: Chunk, strategy: string, maxSize?: number): Chunk[] {
    if (strategy === 'paragraph') return messages.map(m => [m]);

    const chunks: Chunk[] = [];
    let open: Chunk = [];
    const close = () => {
      chunks.push(open);
      open = [];
    };
    if (strategy === 'exchange') {
      for (const msg of messages) {
        open.push(msg);
        if (msg.role === 'assistant' && open.length >= 2) close();
      }
    } else {
      const limit = maxSize ?? 2000;
      let size = 0;
      for (const msg of messages) {
        if (size + msg.content.length > limit && open.length > 0) {
          close();
          size = 0;
        }
        open.push(msg);
        size += msg.content.length;
      }
    }
    if (open.length > 0) chunks.push(open);
    return chunks;
  }

  /** Split a transcript into sessions at the first delimiter that matches. Pure: it writes nothing. */
  splitTranscript(content: string, options?: SplitOptions): SplitResult {
    const minMessages = options?.minMessages ?? 2;
    const delimiters = options?.delimiters ?? [
      /^-{3,}$/m,
      /^={3,}$/m,
      /^#{1,2}\s+(?:New |Session |Conversation)/mi,
      /^\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}/m,
    ];

    const splitContent = content.length > MAX_INPUT_SIZE ? content.slice(0, MAX_INPUT_SIZE) : content;
    let rawSessions: string[] = [splitContent];
    for (const delimiter of delimiters) {
      const parts = splitAt(splitContent, delimiter);
      if (parts) {
        rawSessions = parts.slice(0, 10000);
        break;
      }
    }

    const sessions: SplitResult['sessions'] = [];
    rawSessions.forEach((sessionText, index) => {
      const trimmed = sessionText.trim();
      const messageCount = trimmed === '' ? 0 : trimmed.split('\n').filter(line => line.trim().length > 0).length;
      if (messageCount < minMessages) return;
      sessions.push({ index, messageCount, preview: trimmed.slice(0, 100) });
    });

    return {
      sessionsFound: rawSessions.length,
      sessionsKept: sessions.length,
      sessionsSkipped: rawSessions.length - sessions.length,
      sessions,
    };
  }

  /**
   * Generate a self-contained D3 HTML page of the graph.
   * `outputPath` gets the check of the export writers: a `..` segment throws a `FileOperationError`
   * before any work, and the path is not confined to a base directory.
   */
  async visualizeGraph(options?: VisualizeOptions): Promise<string> {
    const outputPath = options?.outputPath ? validateFilePath(options.outputPath, undefined, false) : undefined;
    const maxEntities = options?.maxEntities ?? 100;
    const title = options?.title ?? 'Knowledge Graph';
    const escapedTitle = escapeHtml(title);

    const graph = await this.storage.loadGraph();

    let entities = graph.entities;
    if (options?.projectId) {
      const pid = options.projectId;
      entities = entities.filter(e => e.parentId === pid || (e.tags ?? []).includes(pid));
    }

    entities = [...entities]
      .sort((a, b) => {
        const ia = a.importance ?? 0;
        const ib = b.importance ?? 0;
        return ib !== ia ? ib - ia : a.name.localeCompare(b.name);
      })
      .slice(0, maxEntities);

    const visible = new Set(entities.map(e => e.name));
    const nodes = entities.map(e => ({
      id: e.name,
      type: e.entityType,
      observations: e.observations.length,
      importance: e.importance ?? 1,
      observationList: e.observations.slice(0, 3),
    }));
    const links = graph.relations
      .filter(r => visible.has(r.from) && visible.has(r.to))
      .map(r => ({ source: r.from, target: r.to, type: r.relationType }));

    const html = renderGraphHtml(escapedTitle, stringifyForInlineScript(nodes), stringifyForInlineScript(links));
    if (outputPath) await durableWriteFile(outputPath, html);
    return html;
  }
}
