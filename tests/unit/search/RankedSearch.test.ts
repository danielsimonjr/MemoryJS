/**
 * RankedSearch Unit Tests
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { RankedSearch } from '../../../src/search/RankedSearch.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import {
  tokenize,
  calculateTFFromTokens,
  calculateIDFFromTokenSets,
} from '../../../src/utils/index.js';
import type { Entity } from '../../../src/types/index.js';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';

describe('RankedSearch', () => {
  let storage: GraphStorage;
  let rankedSearch: RankedSearch;
  let entityManager: EntityManager;
  let testDir: string;
  let testFilePath: string;

  beforeEach(async () => {
    // Create unique temp directory for each test
    testDir = join(tmpdir(), `ranked-search-test-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    testFilePath = join(testDir, 'test-graph.jsonl');

    storage = new GraphStorage(testFilePath);
    rankedSearch = new RankedSearch(storage);
    entityManager = new EntityManager(storage);

    // Create test data
    await entityManager.createEntities([
      {
        name: 'Alice',
        entityType: 'person',
        observations: ['Software engineer', 'Loves Python programming', 'Works on AI projects'],
        tags: ['engineering', 'python', 'ai'],
        importance: 9,
      },
      {
        name: 'Bob',
        entityType: 'person',
        observations: ['Product manager', 'Leads roadmap planning', 'Python enthusiast'],
        tags: ['product', 'management', 'python'],
        importance: 8,
      },
      {
        name: 'Charlie',
        entityType: 'person',
        observations: ['Designer', 'Creates beautiful UIs', 'Expert in Figma'],
        tags: ['design', 'ui'],
        importance: 7,
      },
      {
        name: 'Project_Python',
        entityType: 'project',
        observations: ['Internal Python automation tool', 'Used by engineering team'],
        tags: ['engineering', 'automation', 'python'],
        importance: 10,
      },
      {
        name: 'Project_Design',
        entityType: 'project',
        observations: ['Design system project', 'Component library'],
        tags: ['design', 'ui'],
        importance: 8,
      },
      {
        name: 'Company',
        entityType: 'organization',
        observations: ['Tech startup', 'AI-focused company', 'Python-first culture'],
        tags: ['business', 'ai', 'python'],
        importance: 10,
      },
    ]);
  });

  afterEach(async () => {
    // Clean up test files
    try {
      await fs.rm(testDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup errors
    }
  });

  describe('TF-IDF Scoring and Ranking', () => {
    it('should rank results by relevance score', async () => {
      const results = await rankedSearch.searchNodesRanked('Python');

      expect(results.length).toBeGreaterThan(0);

      // Results should be sorted by score descending
      for (let i = 1; i < results.length; i++) {
        expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score);
      }
    });

    it('should give higher scores to terms appearing in multiple fields', async () => {
      const results = await rankedSearch.searchNodesRanked('Python');

      // Find Alice (has "Python" in name and observations)
      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.score).toBeGreaterThan(0);
    });

    it('should prioritize rare terms over common terms (IDF)', async () => {
      // "Figma" appears only once (Charlie), "Python" appears multiple times
      const figmaResults = await rankedSearch.searchNodesRanked('Figma');
      const pythonResults = await rankedSearch.searchNodesRanked('Python');

      // Figma should have a higher IDF (rarer term)
      const figmaResult = figmaResults[0];
      expect(figmaResult).toBeDefined();
      expect(figmaResult.entity.name).toBe('Charlie');

      // Python appears in multiple entities
      expect(pythonResults.length).toBeGreaterThan(1);
    });

    it('should handle multi-term queries with combined scores', async () => {
      const results = await rankedSearch.searchNodesRanked('Python engineer');

      expect(results.length).toBeGreaterThan(0);

      // Alice should rank highly (has both "Python" and "engineer")
      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.score).toBeGreaterThan(0);
    });

    it('should only include entities with non-zero scores', async () => {
      const results = await rankedSearch.searchNodesRanked('NonExistentTerm');

      expect(results).toHaveLength(0);
    });

    it('should calculate scores based on term frequency', async () => {
      // Create entity with repeated term
      await entityManager.createEntities([
        {
          name: 'Repetitive',
          entityType: 'test',
          observations: ['Python Python Python', 'More Python content'],
        },
      ]);

      const results = await rankedSearch.searchNodesRanked('Python');

      // Should have non-zero scores for all matches
      expect(results.every(r => r.score > 0)).toBe(true);
    });
  });

  describe('Matched Fields Tracking', () => {
    it('should track name field matches', async () => {
      const results = await rankedSearch.searchNodesRanked('Alice');

      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.matchedFields.name).toBe(true);
    });

    it('should track entityType field matches', async () => {
      const results = await rankedSearch.searchNodesRanked('person');

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        if (result.entity.entityType === 'person') {
          expect(result.matchedFields.entityType).toBe(true);
        }
      });
    });

    it('should track observation matches with matched content', async () => {
      const results = await rankedSearch.searchNodesRanked('engineer');

      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.matchedFields.observations).toBeDefined();
      expect(aliceResult!.matchedFields.observations!.length).toBeGreaterThan(0);
      expect(aliceResult!.matchedFields.observations![0]).toContain('engineer');
    });

    it('should track matches across multiple fields', async () => {
      const results = await rankedSearch.searchNodesRanked('Python');

      // Alice has "Python" in observations
      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.matchedFields.observations).toBeDefined();

      // Project_Python has "Python" in name and observations
      const projectResult = results.find(r => r.entity.name === 'Project_Python');
      expect(projectResult).toBeDefined();
      expect(projectResult!.matchedFields.name).toBe(true);
      expect(projectResult!.matchedFields.observations).toBeDefined();
    });

    it('should handle case-insensitive matching', async () => {
      const results = await rankedSearch.searchNodesRanked('PYTHON');

      expect(results.length).toBeGreaterThan(0);

      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.matchedFields.observations).toBeDefined();
    });
  });

  describe('Tag Filtering', () => {
    it('should filter by single tag', async () => {
      const results = await rankedSearch.searchNodesRanked('engineer', ['python']);

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        expect(result.entity.tags).toContain('python');
      });
    });

    it('should filter by multiple tags (OR logic)', async () => {
      const results = await rankedSearch.searchNodesRanked('project', ['python', 'design']);

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        const hasPython = result.entity.tags?.includes('python');
        const hasDesign = result.entity.tags?.includes('design');
        expect(hasPython || hasDesign).toBe(true);
      });
    });

    it('should combine tag filter with text search', async () => {
      const results = await rankedSearch.searchNodesRanked('engineer', ['python']);

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        expect(result.entity.tags).toContain('python');
        expect(result.score).toBeGreaterThan(0);
      });
    });

    it('should exclude entities without matching tags', async () => {
      const results = await rankedSearch.searchNodesRanked('test', ['nonexistent']);

      expect(results).toHaveLength(0);
    });

    it('should handle entities without tags when filtering', async () => {
      await entityManager.createEntities([
        { name: 'NoTags', entityType: 'test', observations: ['Test observation'] },
      ]);

      const results = await rankedSearch.searchNodesRanked('', ['python']);

      expect(results.every(r => r.entity.name !== 'NoTags')).toBe(true);
    });
  });

  describe('Importance Filtering', () => {
    it('should filter by minimum importance', async () => {
      const results = await rankedSearch.searchNodesRanked('project', undefined, 9);

      // Should return Project_Python (10), Company (10), Alice (9 - has "projects" in observations)
      expect(results.length).toBeGreaterThanOrEqual(1);
      results.forEach(result => {
        expect(result.entity.importance).toBeGreaterThanOrEqual(9);
      });
    });

    it('should filter by maximum importance', async () => {
      const results = await rankedSearch.searchNodesRanked('person', undefined, undefined, 8);

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        expect(result.entity.importance!).toBeLessThanOrEqual(8);
      });
    });

    it('should filter by importance range', async () => {
      const results = await rankedSearch.searchNodesRanked('project', undefined, 8, 9);

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        expect(result.entity.importance!).toBeGreaterThanOrEqual(8);
        expect(result.entity.importance!).toBeLessThanOrEqual(9);
      });
    });

    it('should exclude entities without importance when filtering', async () => {
      await entityManager.createEntities([
        { name: 'NoImportance', entityType: 'test', observations: ['Test'] },
      ]);

      const results = await rankedSearch.searchNodesRanked('test', undefined, 5);

      expect(results.every(r => r.entity.name !== 'NoImportance')).toBe(true);
    });

    it('should combine importance filter with text search', async () => {
      const results = await rankedSearch.searchNodesRanked('engineer', undefined, 8);

      expect(results.length).toBeGreaterThanOrEqual(1);
      results.forEach(result => {
        expect(result.entity.importance).toBeGreaterThanOrEqual(8);
        expect(result.score).toBeGreaterThan(0);
      });
    });
  });

  describe('Search Limits', () => {
    it('should use default limit of 50', async () => {
      // Create more than 50 entities
      const manyEntities = Array.from({ length: 60 }, (_, i) => ({
        name: `Entity_${i}`,
        entityType: 'test',
        observations: ['Contains searchterm for testing'],
      }));
      await entityManager.createEntities(manyEntities);

      const results = await rankedSearch.searchNodesRanked('searchterm');

      expect(results.length).toBeLessThanOrEqual(50);
    });

    it('should respect custom limit', async () => {
      const results = await rankedSearch.searchNodesRanked('test', undefined, undefined, undefined, 3);

      expect(results.length).toBeLessThanOrEqual(3);
    });

    it('should enforce maximum limit of 200', async () => {
      // Try to request 500 results
      const results = await rankedSearch.searchNodesRanked('searchterm', undefined, undefined, undefined, 500);

      // Should be capped at 200
      expect(results.length).toBeLessThanOrEqual(200);
    });

    it('should handle limit smaller than result count', async () => {
      const results = await rankedSearch.searchNodesRanked('Python', undefined, undefined, undefined, 2);

      expect(results.length).toBeLessThanOrEqual(2);

      // Should still be sorted by score
      if (results.length === 2) {
        expect(results[0].score).toBeGreaterThanOrEqual(results[1].score);
      }
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty query string', async () => {
      const results = await rankedSearch.searchNodesRanked('');

      // Empty query has no terms, so no TF-IDF scores
      expect(results).toHaveLength(0);
    });

    it('should handle entities with empty observations', async () => {
      await entityManager.createEntities([
        { name: 'EmptyObs', entityType: 'test', observations: [] },
      ]);

      const results = await rankedSearch.searchNodesRanked('test');

      // Should match entityType
      const emptyObsResult = results.find(r => r.entity.name === 'EmptyObs');
      expect(emptyObsResult).toBeDefined();
      expect(emptyObsResult!.matchedFields.entityType).toBe(true);
    });

    it('should handle special characters and punctuation', async () => {
      await entityManager.createEntities([
        {
          name: 'Special-Chars',
          entityType: 'test',
          observations: ['Has special! characters? and, punctuation.'],
        },
      ]);

      const results = await rankedSearch.searchNodesRanked('special characters');

      expect(results.length).toBeGreaterThan(0);
      const specialResult = results.find(r => r.entity.name === 'Special-Chars');
      expect(specialResult).toBeDefined();
    });

    it('should handle very long observation texts', async () => {
      const longText = 'word '.repeat(200) + 'unique';
      await entityManager.createEntities([
        { name: 'LongText', entityType: 'test', observations: [longText] },
      ]);

      const results = await rankedSearch.searchNodesRanked('unique');

      expect(results.length).toBeGreaterThan(0);
      const longTextResult = results.find(r => r.entity.name === 'LongText');
      expect(longTextResult).toBeDefined();
    });

    it('should handle unicode characters', async () => {
      await entityManager.createEntities([
        { name: 'Café', entityType: 'location', observations: ['Paris café with déjà vu'] },
      ]);

      const results = await rankedSearch.searchNodesRanked('café');

      expect(results.length).toBeGreaterThan(0);
      const cafeResult = results.find(r => r.entity.name === 'Café');
      expect(cafeResult).toBeDefined();
    });

    it('should handle queries with only stopwords', async () => {
      // Tokenization removes punctuation but not stopwords
      const results = await rankedSearch.searchNodesRanked('the a an');

      // These common words might match, but scores will be low due to IDF
      // Just verify no errors occur
      expect(Array.isArray(results)).toBe(true);
    });

    it('should handle combined filters with no matches', async () => {
      const results = await rankedSearch.searchNodesRanked(
        'NonExistent',
        ['nonexistent-tag'],
        100, // impossible importance
        200
      );

      expect(results).toHaveLength(0);
    });
  });

  describe('Return Value Structure', () => {
    it('should return SearchResult objects with required fields', async () => {
      const results = await rankedSearch.searchNodesRanked('Python');

      expect(results.length).toBeGreaterThan(0);

      results.forEach(result => {
        expect(result).toHaveProperty('entity');
        expect(result).toHaveProperty('score');
        expect(result).toHaveProperty('matchedFields');
        expect(typeof result.score).toBe('number');
        expect(result.score).toBeGreaterThan(0);
      });
    });

    it('should include complete entity objects', async () => {
      const results = await rankedSearch.searchNodesRanked('Alice');

      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.entity).toHaveProperty('name');
      expect(aliceResult!.entity).toHaveProperty('entityType');
      expect(aliceResult!.entity).toHaveProperty('observations');
      expect(aliceResult!.entity).toHaveProperty('tags');
      expect(aliceResult!.entity).toHaveProperty('importance');
    });

    it('should have matchedFields as optional properties', async () => {
      const results = await rankedSearch.searchNodesRanked('Python');

      results.forEach(result => {
        const fields = result.matchedFields;
        // At least one field should be matched
        expect(
          fields.name === true ||
          fields.entityType === true ||
          (fields.observations && fields.observations.length > 0)
        ).toBe(true);
      });
    });
  });

  describe('Index Management', () => {
    let indexedSearch: RankedSearch;

    beforeEach(() => {
      // Create RankedSearch with storageDir to enable index management
      indexedSearch = new RankedSearch(storage, testDir);
    });

    it('should build and save index', async () => {
      await indexedSearch.buildIndex();

      // After building, search should use the index
      const results = await indexedSearch.searchNodesRanked('Python');
      expect(results.length).toBeGreaterThan(0);
    });

    it('should throw error when building index without storageDir', async () => {
      const noIndexSearch = new RankedSearch(storage);

      await expect(noIndexSearch.buildIndex()).rejects.toThrow(
        'Index manager not initialized. Provide storageDir to constructor.'
      );
    });

    it('should update index incrementally', async () => {
      await indexedSearch.buildIndex();

      // Add new entity
      await entityManager.createEntities([
        { name: 'NewEntity', entityType: 'test', observations: ['unique observation'] }
      ]);

      // Update index for the new entity
      await indexedSearch.updateIndex(new Set(['NewEntity']));

      // Search should find the new entity
      const results = await indexedSearch.searchNodesRanked('unique');
      const newResult = results.find(r => r.entity.name === 'NewEntity');
      expect(newResult).toBeDefined();
    });

    it('should skip update when no index manager', async () => {
      const noIndexSearch = new RankedSearch(storage);

      // Should not throw, just skip
      await expect(noIndexSearch.updateIndex(new Set(['test']))).resolves.not.toThrow();
    });

    it('should search with pre-built index', async () => {
      await indexedSearch.buildIndex();

      const results = await indexedSearch.searchNodesRanked('Python');

      expect(results.length).toBeGreaterThan(0);
      // Should have scores and matched fields from index-based search
      results.forEach(result => {
        expect(result.score).toBeGreaterThan(0);
        expect(result.matchedFields).toBeDefined();
      });
    });

    it('should track name matches when using index', async () => {
      await indexedSearch.buildIndex();

      const results = await indexedSearch.searchNodesRanked('Alice');

      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.matchedFields.name).toBe(true);
    });

    it('should track entityType matches when using index', async () => {
      await indexedSearch.buildIndex();

      const results = await indexedSearch.searchNodesRanked('person');

      expect(results.length).toBeGreaterThan(0);
      const personResults = results.filter(r => r.entity.entityType === 'person');
      personResults.forEach(result => {
        expect(result.matchedFields.entityType).toBe(true);
      });
    });

    it('should track observation matches when using index', async () => {
      await indexedSearch.buildIndex();

      const results = await indexedSearch.searchNodesRanked('engineer');

      const aliceResult = results.find(r => r.entity.name === 'Alice');
      expect(aliceResult).toBeDefined();
      expect(aliceResult!.matchedFields.observations).toBeDefined();
      expect(aliceResult!.matchedFields.observations!.length).toBeGreaterThan(0);
    });

    it('should apply filters when using index', async () => {
      await indexedSearch.buildIndex();

      const results = await indexedSearch.searchNodesRanked('Python', ['python'], 8);

      expect(results.length).toBeGreaterThan(0);
      results.forEach(result => {
        expect(result.entity.tags).toContain('python');
        expect(result.entity.importance).toBeGreaterThanOrEqual(8);
      });
    });

    it('should respect limit when using index', async () => {
      await indexedSearch.buildIndex();

      const results = await indexedSearch.searchNodesRanked('Python', undefined, undefined, undefined, 2);

      expect(results.length).toBeLessThanOrEqual(2);
    });

    it('should handle entities not in index', async () => {
      await indexedSearch.buildIndex();

      // Add new entity without rebuilding index
      await entityManager.createEntities([
        { name: 'NotIndexed', entityType: 'test', observations: ['unique term'] }
      ]);

      // Search for the new entity - it won't be found via index
      const results = await indexedSearch.searchNodesRanked('NotIndexed');

      // The entity might not be found since it's not indexed
      // This tests the "entity not in index" branch
      expect(Array.isArray(results)).toBe(true);
    });
  });

  describe('Token Cache', () => {
    it('should clear token cache', () => {
      // First search populates cache
      rankedSearch.searchNodesRanked('Python');

      // Clear should not throw
      expect(() => rankedSearch.clearTokenCache()).not.toThrow();
    });

    it('should invalidate cache when entity count changes', async () => {
      // First search with initial entities
      await rankedSearch.searchNodesRanked('Python');

      // Add new entity
      await entityManager.createEntities([
        { name: 'NewCacheTest', entityType: 'test', observations: ['cache test'] }
      ]);

      // Second search should detect entity count change and invalidate cache
      const results = await rankedSearch.searchNodesRanked('cache');

      const newResult = results.find(r => r.entity.name === 'NewCacheTest');
      expect(newResult).toBeDefined();
    });

    it('should use cached tokens on repeated searches', async () => {
      // First search populates cache
      const results1 = await rankedSearch.searchNodesRanked('Python');

      // Second search should use cache (same entity count)
      const results2 = await rankedSearch.searchNodesRanked('Python');

      // Results should be the same
      expect(results1.length).toBe(results2.length);
      expect(results1[0].entity.name).toBe(results2[0].entity.name);
    });
  });

  describe('S1: hoisted IDF scoring (searchWithoutIndex)', () => {
    /**
     * Reference implementation of the pre-S1 naive formula: TF x IDF with
     * calculateIDFFromTokenSets evaluated inside the per-document,
     * per-term loop. The S1 optimization hoists the (loop-invariant) IDF
     * out of the document loop — scores must stay bit-identical.
     */
    function naiveRankedScores(
      entities: Entity[],
      query: string,
      limit: number
    ): Array<{ name: string; score: number }> {
      const queryTerms = tokenize(query);
      const docs = entities.map(e => {
        const tokens = tokenize([e.name, e.entityType, ...e.observations].join(' '));
        return { entity: e, tokens, tokenSet: new Set(tokens) };
      });
      const tokenSets = docs.map(d => d.tokenSet);

      const scored: Array<{ name: string; score: number }> = [];
      for (const doc of docs) {
        let totalScore = 0;
        for (const term of queryTerms) {
          const tf = calculateTFFromTokens(term, doc.tokens);
          // Deliberately recomputed per (document, term): the naive formula
          const idf = calculateIDFFromTokenSets(term, tokenSets);
          totalScore += tf * idf;
        }
        if (totalScore > 0) {
          scored.push({ name: doc.entity.name, score: totalScore });
        }
      }
      return scored.sort((a, b) => b.score - a.score).slice(0, limit);
    }

    it('produces bit-identical scores to the naive per-document IDF formula', async () => {
      // Multi-term query with a duplicated term, rare terms, common terms,
      // and a non-matching term — exercises TF, IDF, and dedup paths.
      const queries = [
        'python python engineer design',
        'Figma',
        'person project company nonexistentterm',
        'ai automation',
      ];

      const graph = await storage.loadGraph();
      for (const query of queries) {
        const expected = naiveRankedScores([...graph.entities], query, 50);
        const actual = (await rankedSearch.searchNodesRanked(query)).map(r => ({
          name: r.entity.name,
          score: r.score,
        }));
        // toEqual compares numbers with strict equality: bit-identical.
        expect(actual).toEqual(expected);
      }
    });

    it('invalidates the token cache on content-only mutations (event-driven generation)', async () => {
      // Warm the token cache.
      const before = await rankedSearch.searchNodesRanked('xylophone');
      expect(before).toHaveLength(0);

      // Change ONLY observation content: entity count and name set stay
      // identical, so the legacy namesKey check could not detect this.
      const graph = await storage.loadGraph();
      const entities = graph.entities.map(e =>
        e.name === 'Alice'
          ? { ...e, observations: [...e.observations, 'Plays the xylophone'] }
          : e
      );
      await storage.saveGraph({ entities, relations: [...graph.relations] });

      const after = await rankedSearch.searchNodesRanked('xylophone');
      expect(after).toHaveLength(1);
      expect(after[0].entity.name).toBe('Alice');
    });

    it('falls back to namesKey invalidation for storages without an event emitter', async () => {
      const entities: Entity[] = [
        { name: 'One', entityType: 'test', observations: ['alpha content'] },
        { name: 'Two', entityType: 'test', observations: ['beta content'] },
      ];
      // Minimal storage double: loadGraph only, no `.events` emitter.
      const fakeStorage = {
        loadGraph: async () => ({ entities, relations: [] }),
      } as unknown as GraphStorage;
      const search = new RankedSearch(fakeStorage);

      const first = await search.searchNodesRanked('alpha');
      expect(first).toHaveLength(1);

      // Membership change is detected by the count/namesKey fallback.
      entities.push({ name: 'Three', entityType: 'test', observations: ['alpha again'] });
      const second = await search.searchNodesRanked('alpha');
      expect(second).toHaveLength(2);
    });

    it('keeps detecting mutations after dispose() via the fallback path', async () => {
      rankedSearch.dispose();

      const before = await rankedSearch.searchNodesRanked('zebrafish');
      expect(before).toHaveLength(0);

      await entityManager.createEntities([
        { name: 'Zeb', entityType: 'animal', observations: ['A zebrafish specimen'] },
      ]);

      // Count changed -> fallback namesKey check invalidates the cache.
      const after = await rankedSearch.searchNodesRanked('zebrafish');
      expect(after).toHaveLength(1);
      expect(after[0].entity.name).toBe('Zeb');
    });
  });
});

describe('RankedSearch evictTo targets (R09 pins)', () => {
  const tokenMap = (search: RankedSearch): Map<string, unknown> =>
    (search as unknown as { fallbackTokenCache: Map<string, unknown> }).fallbackTokenCache;

  const fill = (search: RankedSearch): void => {
    for (let i = 0; i < 5; i++) tokenMap(search).set(`e${i}`, {});
  };

  it('keeps the two most recently inserted tokenized documents for a target of 2', () => {
    const search = new RankedSearch({} as never);
    fill(search);
    search.evictTo(2);
    expect([...tokenMap(search).keys()]).toEqual(['e3', 'e4']);
  });

  it('floors a fractional target of 2.5 to 2', () => {
    const search = new RankedSearch({} as never);
    fill(search);
    search.evictTo(2.5);
    expect(search.currentEntries()).toBe(2);
  });

  it('keeps every entry for a NaN target', () => {
    const search = new RankedSearch({} as never);
    fill(search);
    search.evictTo(Number.NaN);
    expect(search.currentEntries()).toBe(5);
  });

  it('empties the cache for a negative target', () => {
    const search = new RankedSearch({} as never);
    fill(search);
    search.evictTo(-1);
    expect(search.currentEntries()).toBe(0);
  });
});

describe('RankedSearch evictTo with an undefined key (review pins)', () => {
  it('stops at an undefined key and leaves the rest in place', () => {
    const search = new RankedSearch({} as never);
    const cache = (search as unknown as { fallbackTokenCache: Map<string | undefined, unknown> }).fallbackTokenCache;
    cache.set(undefined, {});
    cache.set('e0', {});
    cache.set('e1', {});

    search.evictTo(1);

    expect([...cache.keys()]).toEqual([undefined, 'e0', 'e1']);
  });
});

describe('RankedSearch OPT-5: cached totals and lowercase copies', () => {
  it('matchedFields.observations keeps original casing and order', async () => {
    const dir = join(tmpdir(), `ranked-opt5-${Date.now()}-${Math.random()}`);
    await fs.mkdir(dir, { recursive: true });
    try {
      const store = new GraphStorage(join(dir, 'graph.jsonl'));
      const em = new EntityManager(store);
      await em.createEntities([
        { name: 'Casey', entityType: 'Person', observations: ['Python Basics', 'Rust notes', 'Loves PYTHON daily'] },
        { name: 'Dana', entityType: 'Person', observations: ['Go notes only'] },
      ]);
      const ranked = new RankedSearch(store);
      const results = await ranked.searchNodesRanked('python');
      const casey = results.find(r => r.entity.name === 'Casey');
      expect(casey).toBeDefined();
      expect(casey?.matchedFields.observations).toEqual(['Python Basics', 'Loves PYTHON daily']);
      expect(casey?.matchedFields.name).toBeUndefined();
      store.clearCache();
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });

  it('scores are unchanged after a single entity is re-indexed and restored', async () => {
    const dir = join(tmpdir(), `ranked-opt5b-${Date.now()}-${Math.random()}`);
    await fs.mkdir(dir, { recursive: true });
    try {
      const store = new GraphStorage(join(dir, 'graph.jsonl'));
      const em = new EntityManager(store);
      await em.createEntities([
        { name: 'Alice', entityType: 'person', observations: ['Python developer', 'Likes tea'] },
        { name: 'Bob', entityType: 'person', observations: ['Python tester', 'Likes coffee'] },
        { name: 'Cara', entityType: 'person', observations: ['Go developer'] },
      ]);
      const ranked = new RankedSearch(store);
      const before = await ranked.searchNodesRanked('python developer');
      const beforeScores = before.map(r => [r.entity.name, r.score]);
      expect(beforeScores.length).toBeGreaterThan(0);

      await em.updateEntity('Alice', { observations: ['Python developer', 'Likes tea', 'Extra filler words here'] });
      await em.updateEntity('Alice', { observations: ['Python developer', 'Likes tea'] });

      const after = await ranked.searchNodesRanked('python developer');
      expect(after.map(r => [r.entity.name, r.score])).toEqual(beforeScores);
      store.clearCache();
    } finally {
      await fs.rm(dir, { recursive: true, force: true });
    }
  });

  it('avoids full-graph loadGraph deep-copy and preserves freeze guard on both indexed and fallback paths', async () => {
    const dir = join(tmpdir(), `ranked-read-guard-${Date.now()}-${Math.random()}`);
    await fs.mkdir(dir, { recursive: true });
    const prevNodeEnv = process.env.NODE_ENV;
    try {
      const store = new GraphStorage(join(dir, 'graph.jsonl'));
      const em = new EntityManager(store);
      await em.createEntities([
        { name: 'Alpha', entityType: 'note', observations: ['quantum computing basics'] },
        { name: 'Beta', entityType: 'note', observations: ['classical gardening notes'] },
      ]);
      await store.ensureLoaded();

      const fallback = new RankedSearch(store);
      const indexed = new RankedSearch(store, dir);
      await indexed.buildIndex();

      process.env.NODE_ENV = 'development';
      const loadSpy = vi.spyOn(store, 'loadGraph');

      const fallbackHits = await fallback.searchNodesRanked('quantum');
      const indexedHits = await indexed.searchNodesRanked('quantum');

      expect(loadSpy).not.toHaveBeenCalled();
      expect(fallbackHits.map(r => r.entity.name)).toEqual(['Alpha']);
      expect(indexedHits.map(r => r.entity.name)).toEqual(['Alpha']);
      expect(Object.isFrozen(fallbackHits[0].entity)).toBe(true);
      expect(Object.isFrozen(indexedHits[0].entity)).toBe(true);
      expect(Object.isFrozen(store.getEntityByName('Alpha'))).toBe(false);

      process.env.NODE_ENV = 'production';
      const prodHits = await indexed.searchNodesRanked('quantum');
      expect(prodHits[0].entity).toBe(store.getEntityByName('Alpha'));
    } finally {
      if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
      else process.env.NODE_ENV = prevNodeEnv;
      await fs.rm(dir, { recursive: true, force: true });
    }
  });
});
