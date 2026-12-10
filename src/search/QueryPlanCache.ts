/**
 * Cache for query analysis and plan results with TTL expiry and LRU eviction.
 * @module search/QueryPlanCache
 */

import type { QueryAnalysis, QueryPlan } from '../types/index.js';
import { evictOldest, pruneExpiredEntries } from '../utils/searchCache.js';

/** A cached analysis, with its optional plan and access metadata. */
export interface CachedQueryEntry {
  normalizedQuery: string;
  originalQuery: string;
  analysis: QueryAnalysis;
  plan?: QueryPlan;
  createdAt: number;
  lastAccessed: number;
  hitCount: number;
}

/** Cache statistics for monitoring. */
export interface QueryPlanCacheStats {
  size: number;
  maxSize: number;
  hits: number;
  misses: number;
  hitRate: number;
  evictions: number;
  averageEntryAgeMs: number;
}

/** Options of the query plan cache. */
export interface QueryPlanCacheOptions {
  maxSize?: number;
  ttlMs?: number;
  normalizeQueries?: boolean;
  enableStats?: boolean;
}

const DEFAULT_OPTIONS: Required<QueryPlanCacheOptions> = {
  maxSize: 1000,
  ttlMs: 5 * 60 * 1000,
  normalizeQueries: true,
  enableStats: true,
};

/** Query plan cache; it also satisfies the pressure-aware cache shape of CachePressureCoordinator. */
export class QueryPlanCache {
  readonly name: string = 'queryPlan';

  private readonly cache = new Map<string, CachedQueryEntry>();
  private readonly options: Required<QueryPlanCacheOptions>;
  private hits = 0;
  private misses = 0;
  private evictions = 0;

  constructor(options?: QueryPlanCacheOptions) {
    this.options = { ...DEFAULT_OPTIONS, ...options };
  }

  getAnalysis(query: string): QueryAnalysis | undefined {
    return this.getEntry(query)?.analysis;
  }

  getPlan(query: string): QueryPlan | undefined {
    return this.getEntry(query)?.plan;
  }

  /** Returns the live cached entry of a query and records the hit or miss. */
  getEntry(query: string): CachedQueryEntry | undefined {
    const entry = this.liveEntry(this.normalizeQuery(query));
    if (!entry) {
      this.count('misses');
      return undefined;
    }
    entry.lastAccessed = Date.now();
    entry.hitCount++;
    this.count('hits');
    return entry;
  }

  setAnalysis(query: string, analysis: QueryAnalysis): void {
    this.write(query, analysis, []);
  }

  setPlan(query: string, analysis: QueryAnalysis, plan: QueryPlan): void {
    this.write(query, analysis, [plan]);
  }

  // An empty `plan` tuple means "leave the plan alone", which an undefined plan would not.
  private write(query: string, analysis: QueryAnalysis, plan: [QueryPlan] | []): void {
    const key = this.normalizeQuery(query);
    const now = Date.now();
    const existing = this.cache.get(key);
    if (existing) {
      existing.analysis = analysis;
      if (plan.length === 1) existing.plan = plan[0];
      existing.lastAccessed = now;
      return;
    }
    this.makeRoom();
    this.cache.set(key, {
      normalizedQuery: key,
      originalQuery: query,
      analysis,
      ...(plan.length === 1 ? { plan: plan[0] } : {}),
      createdAt: now,
      lastAccessed: now,
      hitCount: 0,
    });
  }

  /** Returns true when a live entry exists, without touching statistics or access times. */
  has(query: string): boolean {
    return this.liveEntry(this.normalizeQuery(query)) !== undefined;
  }

  invalidate(query: string): boolean {
    return this.cache.delete(this.normalizeQuery(query));
  }

  invalidatePattern(pattern: RegExp): number {
    let count = 0;
    for (const [key, entry] of this.cache) {
      if (pattern.test(entry.originalQuery) || pattern.test(key)) {
        this.cache.delete(key);
        count++;
      }
    }
    return count;
  }

  clear(): void {
    this.cache.clear();
    this.hits = 0;
    this.misses = 0;
    this.evictions = 0;
  }

  getStats(): QueryPlanCacheStats {
    const now = Date.now();
    let totalAge = 0;
    for (const entry of this.cache.values()) totalAge += now - entry.createdAt;
    const total = this.hits + this.misses;
    return {
      size: this.cache.size,
      maxSize: this.options.maxSize,
      hits: this.hits,
      misses: this.misses,
      hitRate: total > 0 ? this.hits / total : 0,
      evictions: this.evictions,
      averageEntryAgeMs: this.cache.size > 0 ? totalAge / this.cache.size : 0,
    };
  }

  get size(): number {
    return this.cache.size;
  }

  /** Returns the cache key of a query: lowercase, single spaces, no trailing punctuation, upper-case operators. */
  normalizeQuery(query: string): string {
    if (!this.options.normalizeQueries) return query;
    return query
      .toLowerCase()
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/[.,!?;:]+$/g, '')
      .replace(/\b(AND|OR|NOT)\b/gi, match => match.toUpperCase());
  }

  /** Removes expired entries without counting evictions and returns how many were removed. */
  cleanup(): number {
    return pruneExpiredEntries(this.cache, entry => this.isExpired(entry));
  }

  keys(): string[] {
    return Array.from(this.cache.keys());
  }

  preload(queries: Array<{ query: string; analysis: QueryAnalysis; plan?: QueryPlan }>): void {
    for (const { query, analysis, plan } of queries) {
      if (plan) this.setPlan(query, analysis, plan);
      else this.setAnalysis(query, analysis);
    }
  }

  /** Returns copies of the live entries. */
  export(): CachedQueryEntry[] {
    return [...this.cache.values()].filter(entry => !this.isExpired(entry)).map(entry => ({ ...entry }));
  }

  /** Stores the given entries, restamping them with the current time unless the timestamps are preserved. */
  import(entries: CachedQueryEntry[], preserveTimestamps = false): void {
    const now = Date.now();
    for (const entry of entries) {
      if (!preserveTimestamps) {
        entry.createdAt = now;
        entry.lastAccessed = now;
      }
      if (this.isExpired(entry)) continue;
      this.makeRoom();
      this.cache.set(entry.normalizedQuery, entry);
    }
  }

  currentEntries(): number {
    return this.cache.size;
  }

  /** Drops expired entries, then the least recently accessed ones, until at most `targetEntries` remain. */
  evictTo(targetEntries: number): void {
    const expired = this.cleanup();
    if (this.options.enableStats) this.evictions += expired;
    evictOldest(this.cache, targetEntries, entry => entry.lastAccessed, () => this.count('evictions'));
  }

  private count(stat: 'hits' | 'misses' | 'evictions'): void {
    if (this.options.enableStats) this[stat]++;
  }

  private isExpired(entry: CachedQueryEntry): boolean {
    return Date.now() - entry.createdAt > this.options.ttlMs;
  }

  // Returns the entry of a key; an expired entry is deleted first.
  private liveEntry(key: string): CachedQueryEntry | undefined {
    const entry = this.cache.get(key);
    if (entry && this.isExpired(entry)) {
      this.cache.delete(key);
      return undefined;
    }
    return entry;
  }

  // At capacity, removes expired entries until there is room, else the least recently accessed one.
  private makeRoom(): void {
    const { maxSize } = this.options;
    if (this.cache.size < maxSize) return;
    let lruKey: string | undefined;
    let lruTime = Infinity;
    for (const [key, entry] of this.cache) {
      if (this.isExpired(entry)) {
        this.cache.delete(key);
        this.count('evictions');
        if (this.cache.size < maxSize) return;
      } else if (entry.lastAccessed < lruTime) {
        lruTime = entry.lastAccessed;
        lruKey = key;
      }
    }
    if (lruKey) {
      this.cache.delete(lruKey);
      this.count('evictions');
    }
  }
}
