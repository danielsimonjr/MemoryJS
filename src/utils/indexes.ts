/**
 * O(1) lookup indexes for entities, types, relations, and observations.
 * @module utils/indexes
 */

import type { Entity, LowercaseData, Relation } from '../types/index.js';
import { removeIdFromPostings } from './postingIndex.js';

/**
 * Adds `value` to the Set stored under `key`, creating the Set when the key is absent.
 *
 * @param map - Bucket map to change in place
 * @param key - Bucket key
 * @param value - Value to add to the bucket
 */
export function addToSetBucket<K, V>(map: Map<K, Set<V>>, key: K, value: V): void {
  let bucket = map.get(key);
  if (!bucket) {
    bucket = new Set();
    map.set(key, bucket);
  }
  bucket.add(value);
}

/**
 * Removes `value` from the Set stored under `key`. When the Set becomes empty, the key is removed too.
 * A missing key or value does nothing.
 *
 * @param map - Bucket map to change in place
 * @param key - Bucket key
 * @param value - Value to remove from the bucket
 */
export function removeFromSetBucket<K, V>(map: Map<K, Set<V>>, key: K, value: V): void {
  const bucket = map.get(key);
  if (bucket) {
    bucket.delete(value);
    if (bucket.size === 0) {
      map.delete(key);
    }
  }
}

/** O(1) entity lookup by name. */
export class NameIndex {
  private index: Map<string, Entity> = new Map();

  build(entities: Entity[]): void {
    this.index.clear();
    for (const entity of entities) {
      this.index.set(entity.name, entity);
    }
  }

  get(name: string): Entity | undefined {
    return this.index.get(name);
  }

  add(entity: Entity): void {
    this.index.set(entity.name, entity);
  }

  remove(name: string): void {
    this.index.delete(name);
  }

  has(name: string): boolean {
    return this.index.has(name);
  }

  get size(): number {
    return this.index.size;
  }

  clear(): void {
    this.index.clear();
  }
}

/**
 * O(1) lookup of entities by type (case-insensitive).
 *
 * The index holds the type of each name that it contains. A change of type
 * and a removal use this held type, not a type that the caller reads from an
 * entity object. Thus a caller that changes a cached entity in place cannot
 * leave the name in its old type.
 */
export class TypeIndex {
  private index: Map<string, Set<string>> = new Map();
  /** Name to the lowercase type under which the name is indexed. */
  private typeOfName: Map<string, string> = new Map();

  build(entities: Entity[]): void {
    this.clear();
    for (const entity of entities) {
      this.addToIndex(entity.name, entity.entityType);
    }
  }

  /** Get all entity names of a given type. */
  getNames(entityType: string): Set<string> {
    const typeLower = entityType.toLowerCase();
    return this.index.get(typeLower) ?? new Set();
  }

  /** Index an entity. A name that is already indexed moves to the entity's type. */
  add(entity: Entity): void {
    this.addToIndex(entity.name, entity.entityType);
  }

  /**
   * Remove a name. The name leaves the type that the index holds for it.
   * `entityType` applies only to a name that the index does not hold.
   */
  remove(entityName: string, entityType: string): void {
    const typeLower = this.typeOfName.get(entityName) ?? entityType.toLowerCase();
    this.typeOfName.delete(entityName);
    this.removeFromBucket(entityName, typeLower);
  }

  /**
   * Update an entity's type. The name leaves the type that the index holds
   * for it and goes to `newType`. `oldType` applies only to a name that the
   * index does not hold.
   */
  updateType(entityName: string, oldType: string, newType: string): void {
    this.remove(entityName, oldType);
    this.addToIndex(entityName, newType);
  }

  /** Get all unique types. */
  getTypes(): string[] {
    return Array.from(this.index.keys());
  }

  clear(): void {
    this.index.clear();
    this.typeOfName.clear();
  }

  private addToIndex(entityName: string, entityType: string): void {
    const typeLower = entityType.toLowerCase();
    const heldType = this.typeOfName.get(entityName);
    if (heldType !== undefined && heldType !== typeLower) {
      this.removeFromBucket(entityName, heldType);
    }
    this.typeOfName.set(entityName, typeLower);
    addToSetBucket(this.index, typeLower, entityName);
  }

  private removeFromBucket(entityName: string, typeLower: string): void {
    removeFromSetBucket(this.index, typeLower, entityName);
  }
}

/**
 * Creates a new object with lowercase name, type, observations, and tags.
 *
 * @param entity - The source entity that provides the values to lowercase.
 * @returns A new object with lowercased name, type, observations, and tags. A missing tags field gives an empty array.
 */
export function computeLowercase(entity: Entity): LowercaseData {
  const srcObs = entity.observations;
  const obsLen = srcObs.length;
  const observations = new Array<string>(obsLen);
  for (let i = 0; i < obsLen; i++) {
    observations[i] = srcObs[i]!.toLowerCase();
  }
  const srcTags = entity.tags;
  let tags: string[];
  if (srcTags && srcTags.length > 0) {
    const tagLen = srcTags.length;
    tags = new Array<string>(tagLen);
    for (let i = 0; i < tagLen; i++) {
      tags[i] = srcTags[i]!.toLowerCase();
    }
  } else {
    tags = [];
  }
  return {
    name: entity.name.toLowerCase(),
    entityType: entity.entityType.toLowerCase(),
    observations,
    tags,
  };
}

/** Pre-computes lowercase versions of all searchable fields for O(1) lookup. */
export class LowercaseCache {
  private cache: Map<string, LowercaseData> = new Map();

  build(entities: Entity[]): void {
    this.cache.clear();
    for (const entity of entities) {
      this.cache.set(entity.name, computeLowercase(entity));
    }
  }

  get(entityName: string): LowercaseData | undefined {
    return this.cache.get(entityName);
  }

  set(entity: Entity): void {
    this.cache.set(entity.name, computeLowercase(entity));
  }

  remove(entityName: string): void {
    this.cache.delete(entityName);
  }

  has(entityName: string): boolean {
    return this.cache.has(entityName);
  }

  clear(): void {
    this.cache.clear();
  }

  get size(): number {
    return this.cache.size;
  }
}

/** O(1) lookup of relations by entity name (fromIndex + toIndex). */
export class RelationIndex {
  private readonly positions = new WeakMap<Relation, number>();
  private nextPosition = 0;
  private fromIndex: Map<string, Set<Relation>> = new Map();
  private toIndex: Map<string, Set<Relation>> = new Map();

  build(relations: Relation[]): void {
    this.fromIndex.clear();
    this.toIndex.clear();
    for (const relation of relations) {
      this.addToIndexes(relation);
    }
  }

  getRelationsFrom(entityName: string): Relation[] {
    const relations = this.fromIndex.get(entityName);
    return relations ? Array.from(relations) : [];
  }

  getRelationsTo(entityName: string): Relation[] {
    const relations = this.toIndex.get(entityName);
    return relations ? Array.from(relations) : [];
  }

  getRelationsFor(entityName: string, graphOrder = false): Relation[] {
    const fromRelations = this.fromIndex.get(entityName);
    const toRelations = this.toIndex.get(entityName);

    let result: Relation[];
    if (!fromRelations) {
      if (!toRelations) return [];
      result = Array.from(toRelations);
    } else if (!toRelations) {
      result = Array.from(fromRelations);
    } else {
      const combined = new Set<Relation>(fromRelations);
      for (const r of toRelations) {
        combined.add(r);
      }
      result = Array.from(combined);
    }
    return graphOrder ? result.sort((a, b) => this.positions.get(a)! - this.positions.get(b)!) : result;
  }

  add(relation: Relation): void {
    this.addToIndexes(relation);
  }

  remove(relation: Relation): void {
    const fromRelations = this.fromIndex.get(relation.from);
    if (fromRelations) {
      for (const r of fromRelations) {
        if (r.from === relation.from && r.to === relation.to && r.relationType === relation.relationType) {
          fromRelations.delete(r);
          break;
        }
      }
      if (fromRelations.size === 0) {
        this.fromIndex.delete(relation.from);
      }
    }

    // Remove from toIndex
    const toRelations = this.toIndex.get(relation.to);
    if (toRelations) {
      for (const r of toRelations) {
        if (r.from === relation.from && r.to === relation.to && r.relationType === relation.relationType) {
          toRelations.delete(r);
          break;
        }
      }
      if (toRelations.size === 0) {
        this.toIndex.delete(relation.to);
      }
    }
  }

  removeAllForEntity(entityName: string): Relation[] {
    const removed: Relation[] = [];

    // Remove outgoing relations
    const fromRelations = this.fromIndex.get(entityName);
    if (fromRelations) {
      for (const r of fromRelations) {
        removed.push(r);
        // Also remove from toIndex
        const toRels = this.toIndex.get(r.to);
        if (toRels) {
          toRels.delete(r);
          if (toRels.size === 0) {
            this.toIndex.delete(r.to);
          }
        }
      }
      this.fromIndex.delete(entityName);
    }

    // Remove incoming relations
    const toRelations = this.toIndex.get(entityName);
    if (toRelations) {
      for (const r of toRelations) {
        // Skip self-referential relations (already handled above)
        if (r.from === entityName) continue;
        removed.push(r);
        // Also remove from fromIndex
        const fromRels = this.fromIndex.get(r.from);
        if (fromRels) {
          fromRels.delete(r);
          if (fromRels.size === 0) {
            this.fromIndex.delete(r.from);
          }
        }
      }
      this.toIndex.delete(entityName);
    }

    return removed;
  }

  hasRelations(entityName: string): boolean {
    return this.fromIndex.has(entityName) || this.toIndex.has(entityName);
  }

  getOutgoingCount(entityName: string): number {
    return this.fromIndex.get(entityName)?.size ?? 0;
  }

  getIncomingCount(entityName: string): number {
    return this.toIndex.get(entityName)?.size ?? 0;
  }

  get size(): number {
    let count = 0;
    for (const relations of this.fromIndex.values()) {
      count += relations.size;
    }
    return count;
  }

  clear(): void {
    this.fromIndex.clear();
    this.toIndex.clear();
  }

  private addToIndexes(relation: Relation): void {
    this.positions.set(relation, this.nextPosition++);
    let fromSet = this.fromIndex.get(relation.from);
    if (!fromSet) {
      fromSet = new Set();
      this.fromIndex.set(relation.from, fromSet);
    }
    fromSet.add(relation);

    let toSet = this.toIndex.get(relation.to);
    if (!toSet) {
      toSet = new Set();
      this.toIndex.set(relation.to, toSet);
    }
    toSet.add(relation);
  }
}

/**
 * 128-byte ASCII character classification table for ObservationIndex tokenization:
 * 0 = separator, 1 = lowercase/digit (a-z, 0-9), 2 = uppercase (A-Z).
 */
const ASCII_TOKEN_CLASS = (() => {
  const table = new Uint8Array(128);
  for (let c = 48; c <= 57; c++) table[c] = 1; // 0-9
  for (let c = 97; c <= 122; c++) table[c] = 1; // a-z
  for (let c = 65; c <= 90; c++) table[c] = 2; // A-Z
  return table;
})();

/** Inverted index mapping observation keywords to entity names. */
export class ObservationIndex {
  private index: Map<string, Set<string>> = new Map();
  private entityObservations: Map<string, Set<string>> = new Map();

  add(entityName: string, observations: string[]): void {
    const entityWords = new Set<string>();
    const index = this.index;

    for (let o = 0; o < observations.length; o++) {
      const text = observations[o]!;
      const len = text.length;
      let wordStart = -1;
      let hasUpper = false;
      let needsUnicodeFold = false;

      for (let i = 0; i < len; i++) {
        const c = text.charCodeAt(i);
        const cls = c < 128 ? ASCII_TOKEN_CLASS[c]! : 0;
        if (cls !== 0) {
          if (wordStart === -1) {
            wordStart = i;
            hasUpper = cls === 2;
          } else if (cls === 2) {
            hasUpper = true;
          }
        } else if (c === 0x0130 || c === 0x017f || c === 0x212a) {
          // Rare Unicode code points whose toLowerCase() maps to ASCII a-z
          // (İ, ſ, K): fall back to full toLowerCase() scan for exact parity.
          needsUnicodeFold = true;
          break;
        } else if (wordStart !== -1) {
          if (i - wordStart >= 2) {
            const raw = text.slice(wordStart, i);
            const word = hasUpper ? raw.toLowerCase() : raw;
            const prevSize = entityWords.size;
            entityWords.add(word);
            if (entityWords.size !== prevSize) {
              let posting = index.get(word);
              if (posting === undefined) {
                posting = new Set();
                index.set(word, posting);
              }
              posting.add(entityName);
            }
          }
          wordStart = -1;
          hasUpper = false;
        }
      }

      if (needsUnicodeFold) {
        const words = this.tokenize(text);
        for (let w = 0; w < words.length; w++) {
          const word = words[w]!;
          const prevSize = entityWords.size;
          entityWords.add(word);
          if (entityWords.size !== prevSize) {
            let posting = index.get(word);
            if (posting === undefined) {
              posting = new Set();
              index.set(word, posting);
            }
            posting.add(entityName);
          }
        }
      } else if (wordStart !== -1 && len - wordStart >= 2) {
        const raw = text.slice(wordStart, len);
        const word = hasUpper ? raw.toLowerCase() : raw;
        const prevSize = entityWords.size;
        entityWords.add(word);
        if (entityWords.size !== prevSize) {
          let posting = index.get(word);
          if (posting === undefined) {
            posting = new Set();
            index.set(word, posting);
          }
          posting.add(entityName);
        }
      }
    }

    this.entityObservations.set(entityName, entityWords);
  }

  remove(entityName: string): void {
    const words = this.entityObservations.get(entityName);
    if (!words) return;

    removeIdFromPostings(this.index, words, entityName);
    this.entityObservations.delete(entityName);
  }

  getEntitiesWithWord(word: string): Set<string> {
    return this.index.get(word.toLowerCase()) ?? new Set();
  }

  getEntitiesWithAnyWord(words: string[]): Set<string> {
    const result = new Set<string>();
    for (let i = 0; i < words.length; i++) {
      const entities = this.index.get(words[i]!.toLowerCase());
      if (entities) {
        for (const entity of entities) {
          result.add(entity);
        }
      }
    }
    return result;
  }

  getEntitiesWithAllWords(words: string[]): Set<string> {
    if (words.length === 0) return new Set();

    // Gather one posting set per word; any empty/missing set => empty intersection.
    const postingSets: Set<string>[] = [];
    for (let i = 0; i < words.length; i++) {
      const entities = this.index.get(words[i]!.toLowerCase());
      if (!entities || entities.size === 0) return new Set();
      postingSets.push(entities);
    }

    // Iterate the smallest set, probing the larger ones with O(1) .has().
    postingSets.sort((a, b) => a.size - b.size);

    const result = new Set<string>();
    outer: for (const entity of postingSets[0]!) {
      for (let i = 1; i < postingSets.length; i++) {
        if (!postingSets[i]!.has(entity)) continue outer;
      }
      result.add(entity);
    }

    return result;
  }

  clear(): void {
    this.index.clear();
    this.entityObservations.clear();
  }

  getStats(): { wordCount: number; entityCount: number } {
    return {
      wordCount: this.index.size,
      entityCount: this.entityObservations.size,
    };
  }

  private tokenize(text: string): string[] {
    return text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(word => word.length >= 2);
  }
}
