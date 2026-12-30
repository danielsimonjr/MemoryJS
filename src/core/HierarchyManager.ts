/**
 * Hierarchy Manager
 *
 * Handles entity hierarchy operations (parent-child relationships).
 * Extracted from EntityManager (Phase 4: Consolidate God Objects).
 *
 * @module core/HierarchyManager
 */

import type { Entity, KnowledgeGraph, ReadonlyKnowledgeGraph, Relation } from '../types/index.js';
import type { GraphStorage } from './GraphStorage.js';
import { EntityNotFoundError, CycleDetectedError } from '../utils/errors.js';
import { deepCopyPlain, frozenCopy, isReadViewGuardEnabled } from '../utils/graphCopy.js';
import { needsLoad } from './storageCapabilities.js';

/**
 * Manages hierarchical relationships between entities.
 */
export class HierarchyManager {
  constructor(private storage: GraphStorage) {}

  /** Ensure storage indexes are populated without copying/freezing the whole graph. */
  private async ensureStorageLoaded(): Promise<void> {
    if (needsLoad(this.storage)) {
      await this.storage.ensureLoaded();
    }
  }

  /** Return a read-only graph view without deep-copying when `cachedGraph` is available. */
  private async loadReadOnlyGraph(): Promise<{ graph: ReadonlyKnowledgeGraph; fromCache: boolean }> {
    await this.ensureStorageLoaded();
    if (this.storage.cachedGraph) {
      return { graph: this.storage.cachedGraph, fromCache: true };
    }
    return { graph: await this.storage.loadGraph(), fromCache: false };
  }

  /**
   * Set the parent of an entity.
   *
   * Validates:
   * - Entity and parent exist
   * - Setting parent won't create a cycle
   *
   * @param entityName - Entity to set parent for
   * @param parentName - Parent entity name (null to remove parent)
   * @returns Updated entity
   * @throws EntityNotFoundError If entity or parent not found
   * @throws CycleDetectedError If setting parent would create a cycle
   */
  async setEntityParent(entityName: string, parentName: string | null): Promise<Entity> {
    // O(1) NameIndex validation without deep-copying the full graph.
    await this.ensureStorageLoaded();
    if (!this.storage.hasEntity(entityName)) {
      throw new EntityNotFoundError(entityName);
    }

    // If setting a parent, validate it exists and doesn't create a cycle
    if (parentName !== null) {
      if (!this.storage.hasEntity(parentName)) {
        throw new EntityNotFoundError(parentName);
      }

      // Check for cycles in O(depth) via NameIndex
      if (this.wouldCreateCycle(entityName, parentName)) {
        throw new CycleDetectedError(entityName, parentName);
      }
    }

    // OPT-7: single-entity delta write instead of deep-copying and rewriting
    // the whole graph. Validation above already ran against the NameIndex.
    const updated = await this.storage.updateEntity(entityName, {
      parentId: parentName || undefined,
    });
    if (!updated) {
      throw new EntityNotFoundError(entityName);
    }
    // Return a mutable copy, matching the previous contract (callers never
    // receive the live cache object).
    const live = this.storage.getEntityByName(entityName)!;
    return deepCopyPlain(live);
  }

  /**
   * Check if setting a parent would create a cycle in the hierarchy.
   * Walks ancestor pointers in O(depth) via the storage NameIndex.
   *
   * @param entityName - Entity to set parent for
   * @param parentName - Proposed parent
   * @returns True if cycle would be created
   */
  private wouldCreateCycle(entityName: string, parentName: string): boolean {
    const visited = new Set<string>();
    let current: string | undefined = parentName;

    while (current) {
      if (visited.has(current)) {
        return true; // Cycle detected in existing hierarchy
      }
      if (current === entityName) {
        return true; // Would create a cycle
      }
      visited.add(current);

      const currentEntity = this.storage.getEntityByName(current);
      current = currentEntity?.parentId;
    }

    return false;
  }

  /**
   * Get the immediate children of an entity.
   *
   * @param entityName - Parent entity name
   * @returns Array of child entities
   * @throws EntityNotFoundError If entity not found
   */
  async getChildren(entityName: string): Promise<Entity[]> {
    const { graph, fromCache } = await this.loadReadOnlyGraph();

    if (!this.storage.hasEntity(entityName)) {
      throw new EntityNotFoundError(entityName);
    }

    const wrap = fromCache && isReadViewGuardEnabled();
    const children: Entity[] = [];
    const entities = graph.entities;
    for (let i = 0; i < entities.length; i++) {
      const e = entities[i];
      if (e.parentId === entityName) {
        children.push(wrap ? frozenCopy(e) : e);
      }
    }
    return children;
  }

  /**
   * Get the parent of an entity.
   *
   * @param entityName - Entity name
   * @returns Parent entity or null if no parent
   * @throws EntityNotFoundError If entity not found
   */
  async getParent(entityName: string): Promise<Entity | null> {
    // OPT-6: O(1) NameIndex lookups instead of linear scans.
    await this.ensureStorageLoaded();
    const live = this.storage.getEntityByName(entityName);

    if (!live) {
      throw new EntityNotFoundError(entityName);
    }

    if (!live.parentId) {
      return null;
    }

    const parent = this.storage.getEntityByName(live.parentId);
    if (!parent) return null;
    return isReadViewGuardEnabled() ? frozenCopy(parent) : parent;
  }

  /**
   * Get all ancestors of an entity (parent, grandparent, etc.).
   *
   * @param entityName - Entity name
   * @returns Array of ancestor entities (ordered from immediate parent to root)
   * @throws EntityNotFoundError If entity not found
   */
  async getAncestors(entityName: string): Promise<Entity[]> {
    await this.ensureStorageLoaded();
    let current = this.storage.getEntityByName(entityName);
    if (!current) {
      throw new EntityNotFoundError(entityName);
    }

    const ancestors: Entity[] = [];
    const guard = isReadViewGuardEnabled();
    const visited = new Set<string>();
    while (current.parentId) {
      if (visited.has(current.parentId)) break; // cycle detection
      visited.add(current.parentId);
      const parent = this.storage.getEntityByName(current.parentId);
      if (!parent) break;
      ancestors.push(guard ? frozenCopy(parent) : parent);
      current = parent;
    }

    return ancestors;
  }

  /**
   * Collect all descendants of `entityName` from a loaded graph using BFS.
   * Uses an index-based queue (O(k) instead of O(k²) `Array.shift()`).
   */
  private collectDescendants(
    graph: ReadonlyKnowledgeGraph,
    entityName: string,
    wrap: boolean
  ): Entity[] {
    const childrenByParent = new Map<string, Entity[]>();
    let exists = false;
    const entities = graph.entities;
    for (let i = 0; i < entities.length; i++) {
      const e = entities[i];
      if (e.name === entityName) exists = true;
      if (e.parentId !== undefined) {
        const bucket = childrenByParent.get(e.parentId);
        if (bucket !== undefined) {
          bucket.push(e);
        } else {
          childrenByParent.set(e.parentId, [e]);
        }
      }
    }

    if (!exists) {
      throw new EntityNotFoundError(entityName);
    }

    const descendants: Entity[] = [];
    // The root is seeded, so a parent cycle back to the root is never listed.
    const visited = new Set<string>([entityName]);
    const queue: string[] = [entityName];
    let queueHead = 0;

    while (queueHead < queue.length) {
      const current = queue[queueHead++];
      const children = childrenByParent.get(current);
      if (children === undefined) continue;

      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (visited.has(child.name)) continue;
        visited.add(child.name);
        descendants.push(wrap ? frozenCopy(child) : child);
        queue.push(child.name);
      }
    }

    return descendants;
  }

  /**
   * Get all descendants of an entity (children, grandchildren, etc.).
   *
   * Uses breadth-first traversal.
   *
   * @param entityName - Entity name
   * @returns Array of descendant entities
   * @throws EntityNotFoundError If entity not found
   */
  async getDescendants(entityName: string): Promise<Entity[]> {
    const { graph, fromCache } = await this.loadReadOnlyGraph();
    const wrap = fromCache && isReadViewGuardEnabled();
    return this.collectDescendants(graph, entityName, wrap);
  }

  /**
   * Get the entire subtree rooted at an entity (entity + all descendants).
   *
   * Includes relations between entities in the subtree.
   *
   * @param entityName - Root entity name
   * @returns Knowledge graph containing subtree
   * @throws EntityNotFoundError If entity not found
   */
  async getSubtree(entityName: string): Promise<KnowledgeGraph> {
    const { graph, fromCache } = await this.loadReadOnlyGraph();
    const live = this.storage.getEntityByName(entityName);

    if (!live) {
      throw new EntityNotFoundError(entityName);
    }
    const guard = isReadViewGuardEnabled();
    const wrap = fromCache && guard;
    const entity = guard ? frozenCopy(live) : live;

    const descendants = this.collectDescendants(graph, entityName, wrap);
    const subtreeEntities = [entity, ...descendants];
    const subtreeEntityNames = new Set<string>();
    for (let i = 0; i < subtreeEntities.length; i++) {
      subtreeEntityNames.add(subtreeEntities[i].name);
    }

    // Include relations between entities in the subtree using the adjacency
    // index when available (avoids scanning unrelated graph relations).
    const subtreeRelations: Relation[] = [];
    if (typeof this.storage.getRelationsFrom === 'function') {
      for (let i = 0; i < subtreeEntities.length; i++) {
        const outgoing = this.storage.getRelationsFrom(subtreeEntities[i].name);
        for (let j = 0; j < outgoing.length; j++) {
          const r = outgoing[j];
          if (subtreeEntityNames.has(r.to)) {
            subtreeRelations.push(wrap ? frozenCopy(r) : r);
          }
        }
      }
    } else {
      const relations = graph.relations;
      for (let i = 0; i < relations.length; i++) {
        const r = relations[i];
        if (subtreeEntityNames.has(r.from) && subtreeEntityNames.has(r.to)) {
          subtreeRelations.push(wrap ? frozenCopy(r) : r);
        }
      }
    }

    return {
      entities: subtreeEntities,
      relations: subtreeRelations,
    };
  }

  /**
   * Get root entities (entities with no parent).
   *
   * @returns Array of root entities
   */
  async getRootEntities(): Promise<Entity[]> {
    const { graph, fromCache } = await this.loadReadOnlyGraph();
    const wrap = fromCache && isReadViewGuardEnabled();
    const roots: Entity[] = [];
    const entities = graph.entities;
    for (let i = 0; i < entities.length; i++) {
      const e = entities[i];
      if (!e.parentId) {
        roots.push(wrap ? frozenCopy(e) : e);
      }
    }
    return roots;
  }

  /**
   * Get the depth of an entity in the hierarchy.
   *
   * Root entities have depth 0, their children depth 1, etc.
   *
   * @param entityName - Entity name
   * @returns Depth (number of ancestors)
   * @throws EntityNotFoundError If entity not found
   */
  async getEntityDepth(entityName: string): Promise<number> {
    await this.ensureStorageLoaded();
    let current = this.storage.getEntityByName(entityName);
    if (!current) {
      throw new EntityNotFoundError(entityName);
    }

    let depth = 0;
    const visited = new Set<string>();
    while (current.parentId) {
      if (visited.has(current.parentId)) break;
      visited.add(current.parentId);
      const parent = this.storage.getEntityByName(current.parentId);
      if (!parent) break;
      depth++;
      current = parent;
    }
    return depth;
  }

  /**
   * Move an entity to a new parent (maintaining its descendants).
   *
   * Alias for setEntityParent.
   *
   * @param entityName - Entity to move
   * @param newParentName - New parent name (null to make root)
   * @returns Updated entity
   */
  async moveEntity(entityName: string, newParentName: string | null): Promise<Entity> {
    return await this.setEntityParent(entityName, newParentName);
  }
}
