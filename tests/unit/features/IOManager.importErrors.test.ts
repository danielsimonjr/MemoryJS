/**
 * IOManager import: the exact text of the error for an entity or relation that fails the schema.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import { IOManager } from '../../../src/features/IOManager.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';

describe('IOManager import error text', () => {
  let testDir: string;
  let manager: IOManager;

  beforeEach(async () => {
    testDir = join(tmpdir(), `io-import-errors-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    manager = new IOManager(new GraphStorage(join(testDir, 'memory.jsonl')));
  });

  afterEach(async () => {
    try {
      await fs.rm(testDir, { recursive: true, force: true });
    } catch {
      /* best-effort cleanup */
    }
  });

  it('CSV entity', async () => {
    const csv = `# ENTITIES
name,entityType,observations,createdAt,lastModified,tags,importance
${'x'.repeat(501)},person,observation,,,,Infinity

# RELATIONS
from,to,relationType,createdAt,lastModified`;
    const result = await manager.importGraph('csv', csv);
    expect(result.errors[0]).toBe('Failed to parse csv data: Invalid CSV entity 1: name: Entity name cannot exceed 500 characters; importance: Invalid input: expected number, received Infinity');
  });

  it('CSV relation', async () => {
    const csv = `# ENTITIES
name,entityType,observations,createdAt,lastModified,tags,importance
Alice,person,observation,,,,
Bob,person,observation,,,,

# RELATIONS
from,to,relationType,createdAt,lastModified
Alice,Bob,${'r'.repeat(101)},,`;
    const result = await manager.importGraph('csv', csv);
    expect(result.errors[0]).toBe('Failed to parse csv data: Invalid CSV relation 1: relationType: Relation type cannot exceed 100 characters');
  });

  it('GraphML entity', async () => {
    const graphml = `<?xml version="1.0" encoding="UTF-8"?>
<graphml xmlns="http://graphml.graphdrawing.org/xmlns">
  <graph id="G" edgedefault="directed">
    <node id="Alice">
      <data key="d0">person</data>
      <data key="d2">not-a-timestamp</data>
    </node>
  </graph>
</graphml>`;
    const result = await manager.importGraph('graphml', graphml);
    expect(result.errors[0]).toBe('Failed to parse graphml data: Invalid GraphML entity 1: createdAt: Must be a valid ISO 8601 date string');
  });

  it('GraphML relation', async () => {
    const graphml = `<?xml version="1.0" encoding="UTF-8"?>
<graphml xmlns="http://graphml.graphdrawing.org/xmlns">
  <graph id="G" edgedefault="directed">
    <node id="Alice"><data key="d0">person</data></node>
    <node id="Bob"><data key="d0">person</data></node>
    <edge id="e1" source="Alice" target="Bob">
      <data key="e0">${'x'.repeat(101)}</data>
    </edge>
  </graph>
</graphml>`;
    const result = await manager.importGraph('graphml', graphml);
    expect(result.errors[0]).toBe('Failed to parse graphml data: Invalid GraphML relation 1: relationType: Relation type cannot exceed 100 characters');
  });
});
