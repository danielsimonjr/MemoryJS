/**
 * GraphStorage Smart Compaction & EntityManager Warm-Batch Create Tests
 *
 * Verifies:
 * - Pure unique appends across compaction thresholds skip redundant full-file
 *   rewrites while still resetting pendingAppends and maintaining durability.
 * - Duplicate appends, updates, and files loaded with stale/malformed lines
 *   still compact on disk cleanly without rebuilding already-consistent indexes.
 * - EntityManager.createEntities avoids repeated loadGraph() calls once the
 *   storage cache is warm.
 */

import { describe, it, expect, afterEach, vi } from 'vitest';
import { promises as fs } from 'node:fs';
import { join } from 'node:path';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { EntityManager } from '../../../src/core/EntityManager.js';
import { cleanupTempDirs, makeTempDir } from '../../helpers/tempStorage.js';

afterEach(() => {
  vi.restoreAllMocks();
  cleanupTempDirs();
});

describe('GraphStorage stale-line compaction tracking', () => {
  it('skips redundant full-file rewrites during pure unique appendEntities batches', async () => {
    const dir = makeTempDir('memoryjs-compact-pure-');
    const file = join(dir, 'memory.jsonl');
    const storage = new GraphStorage(file);
    const em = new EntityManager(storage);

    const writeFileSpy = vi.spyOn(
      storage as unknown as { writeGraphFile: (g: unknown) => Promise<void> },
      'writeGraphFile',
    );
    const buildIndexSpy = vi.spyOn(
      storage as unknown as { buildEntityIndexes: (e: unknown) => void },
      'buildEntityIndexes',
    );

    // 3 batches of 100 unique entities exceed the default compactionThreshold (100)
    // three times, yet produce zero duplicate/stale lines on disk.
    for (let b = 0; b < 3; b++) {
      const batch = Array.from({ length: 100 }, (_, i) => ({
        name: `e-${b * 100 + i}`,
        entityType: 'note',
        observations: [`obs-${b}-${i}`],
      }));
      await em.createEntities(batch);
    }

    expect(writeFileSpy).not.toHaveBeenCalled();
    expect(buildIndexSpy).not.toHaveBeenCalled();
    expect(storage.getPendingAppends()).toBe(0);

    // Verify file on disk has exact 300 unique lines and reloads cleanly.
    const rawLines = (await fs.readFile(file, 'utf8')).split('\n').filter((l) => l.trim().length > 0);
    expect(rawLines).toHaveLength(300);

    storage.clearCache();
    const reloaded = await storage.loadGraph();
    expect(reloaded.entities).toHaveLength(300);
    await storage.close();
  });

  it('compacts duplicate/updated lines on disk without rebuilding already-consistent indexes', async () => {
    const dir = makeTempDir('memoryjs-compact-stale-');
    const file = join(dir, 'memory.jsonl');
    const storage = new GraphStorage(file);

    await storage.appendEntities([
      { name: 'Alice', entityType: 'person', observations: ['v1'] },
      { name: 'Bob', entityType: 'person', observations: ['v1'] },
    ]);
    await storage.updateEntity('Alice', { observations: ['v2'] });
    await storage.appendEntity({ name: 'Alice', entityType: 'person', observations: ['v3'] });

    const linesBefore = (await fs.readFile(file, 'utf8')).split('\n').filter((l) => l.trim().length > 0);
    expect(linesBefore).toHaveLength(4);

    const writeFileSpy = vi.spyOn(
      storage as unknown as { writeGraphFile: (g: unknown) => Promise<void> },
      'writeGraphFile',
    );
    const buildIndexSpy = vi.spyOn(
      storage as unknown as { buildEntityIndexes: (e: unknown) => void },
      'buildEntityIndexes',
    );

    await storage.compact();

    expect(writeFileSpy).toHaveBeenCalledTimes(1);
    expect(buildIndexSpy).not.toHaveBeenCalled();
    expect(storage.getPendingAppends()).toBe(0);

    const linesAfter = (await fs.readFile(file, 'utf8')).split('\n').filter((l) => l.trim().length > 0);
    expect(linesAfter).toHaveLength(2);

    storage.clearCache();
    const reloaded = await storage.loadGraph();
    expect(reloaded.entities).toHaveLength(2);
    expect(reloaded.entities.find((e) => e.name === 'Alice')?.observations).toEqual(['v3']);
    await storage.close();
  });

  it('detects stale and malformed lines present on disk at load time and compacts them', async () => {
    const dir = makeTempDir('memoryjs-compact-loaded-');
    const file = join(dir, 'memory.jsonl');
    await fs.writeFile(
      file,
      [
        JSON.stringify({ type: 'entity', name: 'Alice', entityType: 'person', observations: ['old'] }),
        'not valid json {',
        JSON.stringify({ type: 'entity', name: 'Alice', entityType: 'person', observations: ['new'] }),
      ].join('\n'),
      'utf8',
    );

    const storage = new GraphStorage(file);
    await storage.loadGraph();
    await storage.compact();

    const linesAfter = (await fs.readFile(file, 'utf8')).split('\n').filter((l) => l.trim().length > 0);
    expect(linesAfter).toHaveLength(1);
    expect(JSON.parse(linesAfter[0]!).observations).toEqual(['new']);
    await storage.close();
  });

  it('EntityManager.createEntities uses cachedGraph after initial load instead of calling loadGraph per batch', async () => {
    const dir = makeTempDir('memoryjs-em-cached-');
    const file = join(dir, 'memory.jsonl');
    const storage = new GraphStorage(file);
    const em = new EntityManager(storage);

    const loadSpy = vi.spyOn(storage, 'loadGraph');

    for (let b = 0; b < 5; b++) {
      await em.createEntities([
        { name: `item-${b}`, entityType: 'note', observations: [`obs-${b}`] },
      ]);
    }

    // Only the very first cold batch calls loadGraph(); batches 2..5 use cachedGraph directly.
    expect(loadSpy).toHaveBeenCalledTimes(1);
    expect((await storage.loadGraph()).entities).toHaveLength(5);
    await storage.close();
  });

  it('strips prototype-pollution keys on loadGraph while keeping clean records intact', async () => {
    const dir = makeTempDir('memoryjs-load-sanitize-');
    const file = join(dir, 'memory.jsonl');
    const pollutedLine =
      '{"type":"entity","name":"Polluted","entityType":"note","observations":["ok"],"__proto__":{"polluted":true},"constructor":"bad","metadata":{"prototype":{"x":1},"safe":"yes"}}';
    const cleanLine = JSON.stringify({
      type: 'entity',
      name: 'Clean',
      entityType: 'note',
      observations: ['hello'],
    });
    await fs.writeFile(file, `${pollutedLine}\n${cleanLine}\n`, 'utf8');

    const storage = new GraphStorage(file);
    const graph = await storage.loadGraph();
    expect(graph.entities.map((e) => e.name)).toEqual(['Polluted', 'Clean']);
    const polluted = graph.entities[0] as unknown as Record<string, unknown>;
    expect(Object.prototype.hasOwnProperty.call(polluted, '__proto__')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(polluted, 'constructor')).toBe(false);
    const meta = polluted.metadata as Record<string, unknown>;
    expect(Object.prototype.hasOwnProperty.call(meta, 'prototype')).toBe(false);
    expect(meta.safe).toBe('yes');
    expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    await storage.close();
  });
});
