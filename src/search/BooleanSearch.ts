/**
 * Boolean Search
 *
 * Advanced search with boolean operators (AND, OR, NOT) and field-specific queries.
 *
 * @module search/BooleanSearch
 */

import { borrowGraphView } from '../utils/graphCopy.js';
import type { BooleanQueryNode, Entity, KnowledgeGraph, LowercaseData } from '../types/index.js';
import type { GraphStorage } from '../core/GraphStorage.js';
import type { CachePressureCoordinator } from '../utils/CachePressureCoordinator.js';
import { SEARCH_LIMITS, QUERY_LIMITS } from '../utils/constants.js';
import { ValidationError } from '../utils/errors.js';
import { cleanupExpiredEntries, getGraphGenerations } from '../utils/searchCache.js';
import { SearchFilterChain, type SearchFilters } from './SearchFilterChain.js';
import { collectInducedRelations, inducedSubgraph } from './inducedSubgraph.js';

/**
 * Phase 4 Sprint 4: Cache entry for Boolean search AST and results.
 */
interface BooleanCacheEntry {
  /** Parsed AST */
  ast: BooleanQueryNode;
  /** Cached entity names that matched */
  entityNames: string[];
  /** Entity count when cache was created (for invalidation) */
  entityCount: number;
  /** Storage mutation generation; count alone misses same-size updates. */
  entityGeneration?: number;
  /** Timestamp when cached */
  timestamp: number;
}

/**
 * Phase 4 Sprint 4: Maximum AST cache size.
 */
const AST_CACHE_MAX_SIZE = 50;

/**
 * Phase 4 Sprint 4: Result cache max size.
 */
const RESULT_CACHE_MAX_SIZE = 100;

/**
 * Phase 4 Sprint 4: Cache TTL in milliseconds (5 minutes).
 */
const BOOLEAN_CACHE_TTL_MS = 5 * 60 * 1000;

/** Pattern matching regex/wildcard characters that disqualify simple word-index lookups. */
const SPECIAL_TERM_CHARS_RE = /[.*+?^${}()|\\[\]]/;

/**
 * Performs boolean search with query parsing and AST evaluation.
 */
export class BooleanSearch {
  readonly name = 'search-boolean';

  /**
   * Phase 4 Sprint 4: AST cache to avoid re-parsing queries.
   * Maps query string -> parsed AST.
   */
  private astCache: Map<string, BooleanQueryNode> = new Map();

  /**
   * Phase 4 Sprint 4: Result cache for boolean search.
   * Maps cache key -> cached results.
   */
  private resultCache: Map<string, BooleanCacheEntry> = new Map();

  constructor(
    private storage: GraphStorage,
    private cachePressure?: CachePressureCoordinator,
  ) {
    this.cachePressure?.register(this);
  }

  /**
   * Phase 4 Sprint 4: Generate cache key for boolean search without mutating
   * caller-provided tag arrays.
   */
  private generateCacheKey(
    query: string,
    tags?: string[],
    minImportance?: number,
    maxImportance?: number,
    offset?: number,
    limit?: number,
    projectId?: string
  ): string {
    return JSON.stringify({
      q: query,
      tags: tags && tags.length > 0 ? [...tags].sort() : [],
      min: minImportance,
      max: maxImportance,
      off: offset,
      lim: limit,
      pid: projectId,
    });
  }

  /**
   * Access the loaded entity list without triggering a full-graph deep-copy
   * and freeze on real storage backends, while falling back to `loadGraph()`
   * for minimal storage doubles.
   */
  private async readEntities(): Promise<{ entities: readonly Entity[]; fromLiveCache: boolean }> {
    const storage = this.storage;
    if (typeof storage.ensureLoaded === 'function') {
      await storage.ensureLoaded();
      const cached = storage.cachedGraph;
      if (cached) {
        return { entities: cached.entities, fromLiveCache: true };
      }
    }
    const graph = await storage.loadGraph();
    return { entities: graph.entities, fromLiveCache: false };
  }

  /**
   * Phase 4 Sprint 4: Clear all caches.
   */
  clearCache(): void {
    this.astCache.clear();
    this.resultCache.clear();
  }

  /** Combined AST + result entry count for cache-pressure coordination. */
  currentEntries(): number {
    return this.astCache.size + this.resultCache.size;
  }

  /** Drop oldest result entries, then oldest parsed ASTs, to reach a target. */
  evictTo(targetEntries: number): void {
    const target = Math.max(0, Math.floor(targetEntries));
    if (this.currentEntries() <= target) return;

    const resultsByAge = [...this.resultCache.entries()]
      .sort((a, b) => a[1].timestamp - b[1].timestamp);
    for (const [key] of resultsByAge) {
      if (this.currentEntries() <= target) return;
      this.resultCache.delete(key);
    }
    while (this.currentEntries() > target) {
      const oldestAst = this.astCache.keys().next().value;
      if (oldestAst === undefined) break;
      this.astCache.delete(oldestAst);
    }
  }

  /**
   * Phase 4 Sprint 4: Cleanup old cache entries.
   */
  private cleanupResultCache(): void {
    cleanupExpiredEntries(
      this.resultCache,
      BOOLEAN_CACHE_TTL_MS,
      RESULT_CACHE_MAX_SIZE,
      entry => entry.timestamp
    );
  }

  /**
   * Phase 4 Sprint 4: Get or parse AST for a query (validating complexity on parse).
   */
  private getOrParseAST(query: string): BooleanQueryNode {
    // Check AST cache
    const cached = this.astCache.get(query);
    if (cached) {
      return cached;
    }

    // Parse and validate complexity once per unique query
    const ast = this.parseBooleanQuery(query);
    this.validateQueryComplexity(ast);

    // Enforce cache size limit
    if (this.astCache.size >= AST_CACHE_MAX_SIZE) {
      // Remove first entry (oldest)
      const firstKey = this.astCache.keys().next().value;
      if (firstKey) this.astCache.delete(firstKey);
    }

    this.astCache.set(query, ast);
    this.cachePressure?.evictIfOverBudget();
    return ast;
  }

  /**
   * Boolean search with support for AND, OR, NOT operators, field-specific queries, and pagination.
   *
   * Phase 4 Sprint 4: Implements AST caching and result caching for repeated queries.
   *
   * Query syntax examples:
   * - "alice AND programming" - Both terms must match
   * - "type:person OR type:organization" - Either type matches
   * - "NOT archived" - Exclude archived items
   * - "name:alice AND (observation:coding OR observation:teaching)"
   *
   * @param query - Boolean query string
   * @param tags - Optional tags filter
   * @param minImportance - Optional minimum importance
   * @param maxImportance - Optional maximum importance
   * @param offset - Number of results to skip (default: 0)
   * @param limit - Maximum number of results (default: 50, max: 200)
   * @param projectId - Optional project scope filter
   * @returns Filtered knowledge graph matching the boolean query with pagination applied
   */
  async booleanSearch(
    query: string,
    tags?: string[],
    minImportance?: number,
    maxImportance?: number,
    offset: number = 0,
    limit: number = SEARCH_LIMITS.DEFAULT,
    projectId?: string
  ): Promise<KnowledgeGraph> {
    // Validate query length
    if (query.length > QUERY_LIMITS.MAX_QUERY_LENGTH) {
      throw new ValidationError(
        'Query too long',
        [`Query length ${query.length} exceeds maximum of ${QUERY_LIMITS.MAX_QUERY_LENGTH} characters`]
      );
    }

    const { entities, fromLiveCache } = await this.readEntities();
    const entityGeneration = getGraphGenerations(this.storage).entity;

    // Phase 4 Sprint 4: Check result cache (O(k) lookup via getEntityByName)
    const cacheKey = this.generateCacheKey(query, tags, minImportance, maxImportance, offset, limit, projectId);
    const cached = this.resultCache.get(cacheKey);

    if (
      cached &&
      cached.entityCount === entities.length &&
      (cached.entityGeneration === undefined || cached.entityGeneration === entityGeneration)
    ) {
      const now = Date.now();
      if (now - cached.timestamp < BOOLEAN_CACHE_TTL_MS) {
        return this.resolveCachedNames(cached.entityNames, entities, fromLiveCache);
      }
    }

    // Phase 4 Sprint 4: Use cached AST or parse new one
    let queryAst: BooleanQueryNode;
    try {
      queryAst = this.getOrParseAST(query);
    } catch (error) {
      if (error instanceof ValidationError) {
        throw error;
      }
      throw new Error(
        `Failed to parse boolean query: ${error instanceof Error ? error.message : String(error)}`
      );
    }

    // Pre-fetch observation word-index sets once per query instead of per entity.
    const obsWordCandidates = this.collectObservationWordSets(queryAst);

    // Single-pass fused filter + boolean evaluation + early-stop pagination.
    const filters: SearchFilters = { tags, minImportance, maxImportance, projectId };
    const pagination = SearchFilterChain.validatePagination(offset, limit);
    const paginatedEntities = SearchFilterChain.filterAndPaginateMatching(
      entities,
      filters,
      pagination,
      (e) => this.evaluateBooleanQuery(queryAst, e, this.storage.getLowercased?.(e.name), obsWordCandidates),
    );

    // Phase 4 Sprint 4: Cache the results
    const matchedNames = new Array<string>(paginatedEntities.length);
    for (let i = 0; i < paginatedEntities.length; i++) {
      matchedNames[i] = paginatedEntities[i].name;
    }
    this.resultCache.set(cacheKey, {
      ast: queryAst,
      entityNames: matchedNames,
      entityCount: entities.length,
      entityGeneration,
      timestamp: Date.now(),
    });
    this.cachePressure?.evictIfOverBudget();

    // Cleanup old cache entries periodically
    if (this.resultCache.size > RESULT_CACHE_MAX_SIZE / 2) {
      this.cleanupResultCache();
    }

    if (paginatedEntities.length === 0) {
      return { entities: [], relations: [] };
    }

    const outputEntities = fromLiveCache
      ? paginatedEntities.map(e => borrowGraphView(e))
      : paginatedEntities;
    return {
      entities: outputEntities,
      relations: collectInducedRelations(this.storage, new Set(matchedNames)),
    };
  }

  /**
   * Resolve cached entity names in O(k) via `getEntityByName` when available,
   * preserving graph order and read-view freeze guarantees.
   */
  private resolveCachedNames(
    entityNames: string[],
    entities: readonly Entity[],
    fromLiveCache: boolean,
  ): KnowledgeGraph {
    if (entityNames.length === 0) {
      return { entities: [], relations: [] };
    }

    if (typeof this.storage.getEntityByName === 'function') {
      const resolved: Entity[] = [];
      const nameSet = new Set<string>();
      for (let i = 0; i < entityNames.length; i++) {
        const name = entityNames[i];
        const entity = this.storage.getEntityByName(name);
        if (entity) {
          resolved.push(fromLiveCache ? borrowGraphView(entity) : entity);
          nameSet.add(name);
        }
      }
      if (resolved.length === 0) {
        return { entities: [], relations: [] };
      }
      return {
        entities: resolved,
        relations: collectInducedRelations(this.storage, nameSet),
      };
    }

    const cachedNameSet = new Set(entityNames);
    const cachedEntities = entities.filter(e => cachedNameSet.has(e.name));
    return inducedSubgraph(this.storage, cachedEntities);
  }

  /**
   * Pre-fetch observation word-index candidate sets for simple `observation:`
   * terms once per query instead of invoking the storage index on every entity.
   */
  private collectObservationWordSets(
    node: BooleanQueryNode,
    out?: Map<string, Set<string>>,
  ): Map<string, Set<string>> | undefined {
    if (typeof this.storage.getEntitiesByObservationWord !== 'function') {
      return out;
    }
    switch (node.type) {
      case 'AND':
      case 'OR':
        for (let i = 0; i < node.children.length; i++) {
          out = this.collectObservationWordSets(node.children[i], out);
        }
        return out;
      case 'NOT':
        return this.collectObservationWordSets(node.child, out);
      case 'TERM':
        if (
          (node.field === 'observation' || node.field === 'observations') &&
          !node.value.includes(' ') &&
          this.isSimpleTerm(node.value)
        ) {
          if (!out) out = new Map<string, Set<string>>();
          if (!out.has(node.value)) {
            out.set(node.value, this.storage.getEntitiesByObservationWord(node.value));
          }
        }
        return out;
    }
  }

  /**
   * Tokenize a boolean query into tokens.
   *
   * Handles quoted strings, parentheses, and operators.
   */
  private tokenizeBooleanQuery(query: string): string[] {
    const tokens: string[] = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < query.length; i++) {
      const char = query[i];

      if (char === '"') {
        if (inQuotes) {
          // End of quoted string
          tokens.push(current);
          current = '';
          inQuotes = false;
        } else {
          // Start of quoted string
          if (current.trim()) {
            tokens.push(current.trim());
            current = '';
          }
          inQuotes = true;
        }
      } else if (!inQuotes && (char === '(' || char === ')')) {
        // Parentheses are separate tokens
        if (current.trim()) {
          tokens.push(current.trim());
          current = '';
        }
        tokens.push(char);
      } else if (!inQuotes && /\s/.test(char)) {
        // Whitespace outside quotes
        if (current.trim()) {
          tokens.push(current.trim());
          current = '';
        }
      } else {
        current += char;
      }
    }

    if (current.trim()) {
      tokens.push(current.trim());
    }

    return tokens;
  }

  /**
   * Parse a boolean search query into an AST.
   *
   * Supports: AND, OR, NOT, parentheses, field-specific queries (field:value)
   */
  private parseBooleanQuery(query: string): BooleanQueryNode {
    const tokens = this.tokenizeBooleanQuery(query);
    let position = 0;
    let depth = 0;

    const peek = (): string | undefined => tokens[position];
    const consume = (): string | undefined => tokens[position++];

    // Parse OR expressions (lowest precedence)
    const parseOr = (): BooleanQueryNode => {
      let left = parseAnd();

      while (peek()?.toUpperCase() === 'OR') {
        consume(); // consume 'OR'
        const right = parseAnd();
        left = { type: 'OR', children: [left, right] };
      }

      return left;
    };

    // Parse AND expressions
    const parseAnd = (): BooleanQueryNode => {
      let left = parseNot();

      while (peek() && peek()?.toUpperCase() !== 'OR' && peek() !== ')') {
        // Implicit AND if next token is not OR or )
        if (peek()?.toUpperCase() === 'AND') {
          consume(); // consume 'AND'
        }
        const right = parseNot();
        left = { type: 'AND', children: [left, right] };
      }

      return left;
    };

    // Parse NOT expressions
    const parseNot = (): BooleanQueryNode => {
      if (peek()?.toUpperCase() === 'NOT') {
        consume(); // consume 'NOT'
        const child = parseNot();
        return { type: 'NOT', child };
      }
      return parsePrimary();
    };

    // Parse primary expressions (terms, field queries, parentheses)
    const parsePrimary = (): BooleanQueryNode => {
      const token = peek();

      if (!token) {
        throw new Error('Unexpected end of query');
      }

      // Parentheses - enforce nesting depth limit to prevent stack overflow
      if (token === '(') {
        depth++;
        if (depth > QUERY_LIMITS.MAX_DEPTH) {
          throw new Error(`Query nesting depth exceeds maximum of ${QUERY_LIMITS.MAX_DEPTH}`);
        }
        consume(); // consume '('
        const node = parseOr();
        if (consume() !== ')') {
          throw new Error('Expected closing parenthesis');
        }
        depth--;
        return node;
      }

      // Field-specific query (field:value)
      if (token.includes(':')) {
        consume();
        const [field, ...valueParts] = token.split(':');
        const value = valueParts.join(':'); // Handle colons in value
        return { type: 'TERM', field: field.toLowerCase(), value: value.toLowerCase() };
      }

      // Regular term
      consume();
      return { type: 'TERM', value: token.toLowerCase() };
    };

    const result = parseOr();

    // Check for unconsumed tokens
    if (position < tokens.length) {
      throw new Error(`Unexpected token: ${tokens[position]}`);
    }

    return result;
  }

  /**
   * Evaluate a boolean query AST against an entity using pre-fetched lowercase
   * data and observation-word sets with zero per-entity closure allocations.
   */
  private evaluateBooleanQuery(
    node: BooleanQueryNode,
    entity: Entity,
    lowercased: LowercaseData | undefined,
    obsWordCandidates: Map<string, Set<string>> | undefined,
  ): boolean {
    switch (node.type) {
      case 'AND': {
        const children = node.children;
        for (let i = 0; i < children.length; i++) {
          if (!this.evaluateBooleanQuery(children[i], entity, lowercased, obsWordCandidates)) {
            return false;
          }
        }
        return true;
      }

      case 'OR': {
        const children = node.children;
        for (let i = 0; i < children.length; i++) {
          if (this.evaluateBooleanQuery(children[i], entity, lowercased, obsWordCandidates)) {
            return true;
          }
        }
        return false;
      }

      case 'NOT':
        return !this.evaluateBooleanQuery(node.child, entity, lowercased, obsWordCandidates);

      case 'TERM': {
        const value = node.value;

        // Field-specific search
        if (node.field) {
          switch (node.field) {
            case 'name':
              return lowercased ? lowercased.name.includes(value) : entity.name.toLowerCase().includes(value);
            case 'type':
            case 'entitytype':
              return lowercased ? lowercased.entityType.includes(value) : entity.entityType.toLowerCase().includes(value);
            case 'observation':
            case 'observations': {
              // O(1) positive check from pre-fetched observation word index.
              const candidates = obsWordCandidates?.get(value);
              if (candidates?.has(entity.name)) {
                return true;
              }
              // Fall through to substring check for partial words / phrases.
              if (lowercased) {
                const obs = lowercased.observations;
                for (let i = 0; i < obs.length; i++) {
                  if (obs[i].includes(value)) return true;
                }
                return false;
              }
              const obs = entity.observations;
              for (let i = 0; i < obs.length; i++) {
                if (obs[i].toLowerCase().includes(value)) return true;
              }
              return false;
            }
            case 'tag':
            case 'tags': {
              if (lowercased) {
                const tags = lowercased.tags;
                for (let i = 0; i < tags.length; i++) {
                  if (tags[i].includes(value)) return true;
                }
                return false;
              }
              const tags = entity.tags;
              if (!tags) return false;
              for (let i = 0; i < tags.length; i++) {
                if (tags[i].toLowerCase().includes(value)) return true;
              }
              return false;
            }
            default:
              // Unknown field, search all text fields
              return this.entityMatchesTerm(entity, value, lowercased);
          }
        }

        // General search across all fields
        return this.entityMatchesTerm(entity, value, lowercased);
      }
    }
  }

  /**
   * Check if a search term is simple (no regex or wildcards).
   * Simple terms can use the O(1) observation index.
   */
  private isSimpleTerm(term: string): boolean {
    return !SPECIAL_TERM_CHARS_RE.test(term);
  }

  /**
   * Check if entity matches a search term in any text field.
   * Uses pre-computed lowercase data when available with zero closure allocations.
   */
  private entityMatchesTerm(entity: Entity, term: string, lowercased?: LowercaseData): boolean {
    if (lowercased) {
      if (lowercased.name.includes(term) || lowercased.entityType.includes(term)) {
        return true;
      }
      const obs = lowercased.observations;
      for (let i = 0; i < obs.length; i++) {
        if (obs[i].includes(term)) return true;
      }
      const tags = lowercased.tags;
      for (let i = 0; i < tags.length; i++) {
        if (tags[i].includes(term)) return true;
      }
      return false;
    }

    // Fallback for entities not in cache
    const termLower = term.toLowerCase();
    if (
      entity.name.toLowerCase().includes(termLower) ||
      entity.entityType.toLowerCase().includes(termLower)
    ) {
      return true;
    }
    const obs = entity.observations;
    for (let i = 0; i < obs.length; i++) {
      if (obs[i].toLowerCase().includes(termLower)) return true;
    }
    const tags = entity.tags;
    if (tags) {
      for (let i = 0; i < tags.length; i++) {
        if (tags[i].toLowerCase().includes(termLower)) return true;
      }
    }
    return false;
  }

  /**
   * Validate query complexity to prevent resource exhaustion.
   * Checks nesting depth, term count, and operator count against configured limits.
   */
  private validateQueryComplexity(node: BooleanQueryNode, depth: number = 0): void {
    // Check nesting depth
    if (depth > QUERY_LIMITS.MAX_DEPTH) {
      throw new ValidationError(
        'Query too complex',
        [`Query nesting depth ${depth} exceeds maximum of ${QUERY_LIMITS.MAX_DEPTH}`]
      );
    }

    // Count terms and operators recursively
    const complexity = this.calculateQueryComplexity(node);

    if (complexity.terms > QUERY_LIMITS.MAX_TERMS) {
      throw new ValidationError(
        'Query too complex',
        [`Query has ${complexity.terms} terms, exceeds maximum of ${QUERY_LIMITS.MAX_TERMS}`]
      );
    }

    if (complexity.operators > QUERY_LIMITS.MAX_OPERATORS) {
      throw new ValidationError(
        'Query too complex',
        [`Query has ${complexity.operators} operators, exceeds maximum of ${QUERY_LIMITS.MAX_OPERATORS}`]
      );
    }
  }

  /**
   * Calculate query complexity metrics.
   */
  private calculateQueryComplexity(
    node: BooleanQueryNode,
    depth: number = 0
  ): { terms: number; operators: number; maxDepth: number } {
    switch (node.type) {
      case 'AND':
      case 'OR': {
        const childResults = node.children.map(child => this.calculateQueryComplexity(child, depth + 1));
        return {
          terms: childResults.reduce((sum, r) => sum + r.terms, 0),
          operators: childResults.reduce((sum, r) => sum + r.operators, 1), // +1 for current operator
          maxDepth: Math.max(depth, ...childResults.map(r => r.maxDepth)),
        };
      }

      case 'NOT': {
        const notResult = this.calculateQueryComplexity(node.child, depth + 1);
        return {
          terms: notResult.terms,
          operators: notResult.operators + 1,
          maxDepth: Math.max(depth, notResult.maxDepth),
        };
      }

      case 'TERM':
        return {
          terms: 1,
          operators: 0,
          maxDepth: depth,
        };
    }
  }
}
