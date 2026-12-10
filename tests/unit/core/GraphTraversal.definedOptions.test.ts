/**
 * GraphTraversal.getNeighborsWithRelations: options set to undefined fall back to the defaults.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { GraphTraversal } from '../../../src/core/GraphTraversal.js';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';

describe('GraphTraversal undefined options', () => {
  let tempDir: string;
  let storage: GraphStorage;
  let traversal: GraphTraversal;

  beforeEach(async () => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'graph-traversal-defined-'));
    storage = new GraphStorage(path.join(tempDir, 'memory.jsonl'));
    await storage.saveGraph({
      entities: [
        { name: 'A', entityType: 'node', observations: [] },
        { name: 'B', entityType: 'node', observations: [] },
        { name: 'C', entityType: 'node', observations: [] },
      ],
      relations: [
        { from: 'A', to: 'B', relationType: 'knows' },
        { from: 'C', to: 'A', relationType: 'likes' },
      ],
    });
    traversal = new GraphTraversal(storage);
  });

  afterEach(() => {
    storage.clearCache();
    fs.rmSync(tempDir, { recursive: true, force: true });
  });

  it('treats undefined direction and relationTypes as the defaults (both directions, any type)', () => {
    const plain = traversal.getNeighborsWithRelations('A');
    const withUndefined = traversal.getNeighborsWithRelations('A', {
      direction: undefined,
      relationTypes: undefined,
      entityTypes: undefined,
      maxDepth: undefined,
    });
    expect(withUndefined.map((n) => n.neighbor).sort()).toEqual(['B', 'C']);
    expect(withUndefined).toEqual(plain);
  });

  it('applies a defined option next to undefined ones', () => {
    const out = traversal.getNeighborsWithRelations('A', { direction: 'outgoing', relationTypes: undefined });
    expect(out.map((n) => n.neighbor)).toEqual(['B']);
  });
});
