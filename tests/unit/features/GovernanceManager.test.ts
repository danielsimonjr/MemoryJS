/**
 * GovernanceManager Unit Tests
 *
 * Tests for Feature 8: Dynamic Memory Governance — GovernanceManager class.
 * Covers withTransaction (commit/rollback), policy enforcement, and audit entries.
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { GovernanceManager, GovernanceTransaction } from '../../../src/features/GovernanceManager.js';
import { AuditLog } from '../../../src/features/AuditLog.js';
import { GraphStorage } from '../../../src/core/GraphStorage.js';
import { promises as fs } from 'fs';
import { join } from 'path';
import { tmpdir } from 'os';
import type { KnowledgeGraph } from '../../../src/types/index.js';

describe('GovernanceManager', () => {
  let storage: GraphStorage;
  let auditLog: AuditLog;
  let governance: GovernanceManager;
  let testDir: string;
  let testFilePath: string;
  let auditFilePath: string;

  const emptyGraph: KnowledgeGraph = { entities: [], relations: [] };

  beforeEach(async () => {
    testDir = join(tmpdir(), `governance-test-${Date.now()}-${Math.random()}`);
    await fs.mkdir(testDir, { recursive: true });
    testFilePath = join(testDir, 'test-memory.jsonl');
    auditFilePath = join(testDir, 'test-audit.jsonl');

    storage = new GraphStorage(testFilePath);
    await storage.saveGraph(emptyGraph);

    auditLog = new AuditLog(auditFilePath);
    governance = new GovernanceManager(storage, auditLog);
  });

  afterEach(async () => {
    try {
      await fs.rm(testDir, { recursive: true, force: true });
    } catch {
      // Ignore cleanup errors
    }
  });

  // ==================== withTransaction — commit ====================

  describe('withTransaction - success path', () => {
    it('should commit a create and return the result', async () => {
      const created = await governance.withTransaction(async (tx) => {
        return tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
      });

      expect(created.name).toBe('Alice');
      expect(created.entityType).toBe('person');
      expect(created.createdAt).toBeDefined();
    });

    it('should persist the entity to storage after commit', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
      });

      const graph = await storage.loadGraph();
      expect(graph.entities.some(e => e.name === 'Alice')).toBe(true);
    });

    it('should create audit entries for each operation', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        await tx.createEntity({ name: 'Bob', entityType: 'person', observations: [] });
      });

      const entries = await auditLog.loadAll();
      expect(entries).toHaveLength(2);
      expect(entries.every(e => e.status === 'committed')).toBe(true);
    });

    it('should record agentId in audit entries', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.createEntity(
          { name: 'Alice', entityType: 'person', observations: [] },
          { agentId: 'test-agent' }
        );
      });

      const entries = await auditLog.loadAll();
      expect(entries[0].agentId).toBe('test-agent');
    });

    it('should propagate default agentId to all operations', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        await tx.createEntity({ name: 'Bob', entityType: 'person', observations: [] });
      }, 'default-agent');

      const entries = await auditLog.loadAll();
      expect(entries.every(e => e.agentId === 'default-agent')).toBe(true);
    });

    it('should record before/after snapshots for update', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: ['Old fact'] }],
        relations: [],
      });

      await governance.withTransaction(async (tx) => {
        await tx.updateEntity('Alice', { observations: ['New fact'] });
      });

      const entries = await auditLog.loadAll();
      const update = entries.find(e => e.operation === 'update');
      expect(update).toBeDefined();
      expect((update!.before as { observations: string[] }).observations).toEqual(['Old fact']);
      expect((update!.after as { observations: string[] }).observations).toEqual(['New fact']);
    });

    it('should record before snapshot for delete', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: [] }],
        relations: [],
      });

      await governance.withTransaction(async (tx) => {
        await tx.deleteEntity('Alice');
      });

      const entries = await auditLog.loadAll();
      const del = entries.find(e => e.operation === 'delete');
      expect(del).toBeDefined();
      expect((del!.before as { name: string }).name).toBe('Alice');
      expect(del!.after).toBeUndefined();
    });
  });

  // ==================== withTransaction — rollback on error ====================

  describe('withTransaction - error path', () => {
    it('should re-throw errors from the callback', async () => {
      await expect(
        governance.withTransaction(async (_tx) => {
          throw new Error('Something went wrong');
        })
      ).rejects.toThrow('Something went wrong');
    });

    it('should mark audit entries as rolled_back when callback throws', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        throw new Error('Forced error');
      }).catch(() => {});

      const entries = await auditLog.loadAll();
      // There should be a committed entry and a rolled_back entry
      const committed = entries.filter(e => e.status === 'committed');
      const rolledBack = entries.filter(e => e.status === 'rolled_back');
      expect(committed).toHaveLength(1);
      expect(rolledBack).toHaveLength(1);
    });

    it('should still have entity in storage after create (physical rollback requires explicit rollback())', async () => {
      // withTransaction marks audit entries as rolled_back but doesn't
      // automatically undo physical storage changes — that requires rollback()
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        throw new Error('Forced error');
      }).catch(() => {});

      // Entity was created before the error
      const graph = await storage.loadGraph();
      expect(graph.entities.some(e => e.name === 'Alice')).toBe(true);
    });
  });

  // ==================== rollback ====================

  describe('rollback', () => {
    it('should delete entity when rolling back a create', async () => {
      let createEntryId: string;

      await governance.withTransaction(async (tx) => {
        const created = await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        const entries = tx.getAuditEntries();
        createEntryId = entries[0].id;
        return created;
      });

      // Verify entity exists
      let graph = await storage.loadGraph();
      expect(graph.entities.some(e => e.name === 'Alice')).toBe(true);

      // Rollback the create
      await governance.rollback(createEntryId!);

      // Entity should be gone
      graph = await storage.loadGraph();
      expect(graph.entities.some(e => e.name === 'Alice')).toBe(false);
    });

    it('should recreate entity when rolling back a delete', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: ['Original fact'] }],
        relations: [],
      });

      let deleteEntryId: string;
      await governance.withTransaction(async (tx) => {
        await tx.deleteEntity('Alice');
        const entries = tx.getAuditEntries();
        deleteEntryId = entries[0].id;
      });

      // Verify entity is gone
      let graph = await storage.loadGraph();
      expect(graph.entities.some(e => e.name === 'Alice')).toBe(false);

      // Rollback the delete
      await governance.rollback(deleteEntryId!);

      // Entity should be restored
      graph = await storage.loadGraph();
      const alice = graph.entities.find(e => e.name === 'Alice');
      expect(alice).toBeDefined();
      expect(alice!.observations).toContain('Original fact');
    });

    it('should restore entity to before state when rolling back an update', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: ['Old fact'] }],
        relations: [],
      });

      let updateEntryId: string;
      await governance.withTransaction(async (tx) => {
        await tx.updateEntity('Alice', { observations: ['New fact'] });
        const entries = tx.getAuditEntries();
        updateEntryId = entries[0].id;
      });

      // Rollback
      await governance.rollback(updateEntryId!);

      const graph = await storage.loadGraph();
      const alice = graph.entities.find(e => e.name === 'Alice');
      expect(alice).toBeDefined();
      expect(alice!.observations).toContain('Old fact');
    });

    it('should append a rolled_back audit entry after rollback', async () => {
      let entryId: string;
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        entryId = tx.getAuditEntries()[0].id;
      });

      await governance.rollback(entryId!);

      const entries = await auditLog.loadAll();
      const rolledBack = entries.filter(e => e.status === 'rolled_back');
      expect(rolledBack).toHaveLength(1);
      expect(rolledBack[0].operation).toBe('create');
      expect(rolledBack[0].entityName).toBe('Alice');
    });

    it('should throw when audit entry id is not found', async () => {
      await expect(governance.rollback('non-existent-id')).rejects.toThrow('non-existent-id');
    });
  });

  // ==================== Policy ====================

  describe('setPolicy / policy enforcement', () => {
    it('should allow all operations when no policy is set', async () => {
      await expect(
        governance.withTransaction(async (tx) => {
          await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        })
      ).resolves.not.toThrow();
    });

    it('should block create when canCreate returns false', async () => {
      governance.setPolicy({
        canCreate: (entity) => entity.entityType !== 'restricted',
      });

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.createEntity({ name: 'Secret', entityType: 'restricted', observations: [] });
        })
      ).rejects.toThrow('policy blocked');
    });

    it('should allow create when canCreate returns true', async () => {
      governance.setPolicy({
        canCreate: (entity) => entity.entityType !== 'restricted',
      });

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        })
      ).resolves.not.toThrow();
    });

    it('should block delete when canDelete returns false', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Critical', entityType: 'person', observations: [], importance: 9 }],
        relations: [],
      });

      governance.setPolicy({
        canDelete: (entity) => (entity.importance ?? 0) < 8,
      });

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.deleteEntity('Critical');
        })
      ).rejects.toThrow('policy blocked');
    });

    it('should allow delete when canDelete returns true', async () => {
      await storage.saveGraph({
        entities: [{ name: 'LowPriority', entityType: 'person', observations: [], importance: 2 }],
        relations: [],
      });

      governance.setPolicy({
        canDelete: (entity) => (entity.importance ?? 0) < 8,
      });

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.deleteEntity('LowPriority');
        })
      ).resolves.not.toThrow();
    });

    it('should block update when canUpdate returns false', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Locked', entityType: 'system', observations: [] }],
        relations: [],
      });

      governance.setPolicy({
        canUpdate: (entity) => entity.entityType !== 'system',
      });

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.updateEntity('Locked', { observations: ['New fact'] });
        })
      ).rejects.toThrow('policy blocked');
    });

    it('should use updated policy after setPolicy is called again', async () => {
      governance.setPolicy({
        canCreate: () => false,
      });

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        })
      ).rejects.toThrow('policy blocked');

      // Update policy to allow creates
      governance.setPolicy({});

      await expect(
        governance.withTransaction(async (tx) => {
          await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
        })
      ).resolves.not.toThrow();
    });
  });

  // ==================== Audit entries for each operation ====================

  describe('audit entries created for each operation type', () => {
    it('should create audit entry with operation=create for createEntity', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.createEntity({ name: 'Alice', entityType: 'person', observations: [] });
      });

      const entries = await auditLog.query({ operation: 'create' });
      expect(entries).toHaveLength(1);
      expect(entries[0].entityName).toBe('Alice');
    });

    it('should create audit entry with operation=update for updateEntity', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: [] }],
        relations: [],
      });

      await governance.withTransaction(async (tx) => {
        await tx.updateEntity('Alice', { observations: ['Updated'] });
      });

      const entries = await auditLog.query({ operation: 'update' });
      expect(entries).toHaveLength(1);
    });

    it('should create audit entry with operation=delete for deleteEntity', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: [] }],
        relations: [],
      });

      await governance.withTransaction(async (tx) => {
        await tx.deleteEntity('Alice');
      });

      const entries = await auditLog.query({ operation: 'delete' });
      expect(entries).toHaveLength(1);
    });

    it('should create audit entry with operation=merge for recordMerge', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.recordMerge(
          'Alice',
          { name: 'Alice', entityType: 'person', observations: [] },
          { name: 'Alice', entityType: 'person', observations: ['merged fact'] }
        );
      });

      const entries = await auditLog.query({ operation: 'merge' });
      expect(entries).toHaveLength(1);
    });

    it('should create audit entry with operation=archive for recordArchive', async () => {
      await governance.withTransaction(async (tx) => {
        await tx.recordArchive(
          'Alice',
          { name: 'Alice', entityType: 'person', observations: [] }
        );
      });

      const entries = await auditLog.query({ operation: 'archive' });
      expect(entries).toHaveLength(1);
    });
  });

  // ==================== Sec4: prototype-pollution guard ====================

  describe('prototype-pollution guard (Sec4)', () => {
    it('updateEntity with a JSON-parsed __proto__ payload does not pollute', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: [] }],
        relations: [],
      });

      const malicious = JSON.parse('{"__proto__":{"polluted":true},"observations":["ok"]}');
      await governance.withTransaction(async (tx) => {
        await tx.updateEntity('Alice', malicious);
      });

      // Global prototype untouched…
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      // …and the stored entity's prototype chain untouched (the dangerous
      // key was dropped, the legitimate field applied).
      const graph = await storage.loadGraph();
      const alice = graph.entities.find(e => e.name === 'Alice') as unknown as Record<string, unknown>;
      expect(alice.polluted).toBeUndefined();
      expect(alice.observations).toEqual(['ok']);
    });

    it('updateEntity strips constructor/prototype keys', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: [] }],
        relations: [],
      });

      const malicious = JSON.parse('{"constructor":{"prototype":{"hacked":true}},"importance":5}');
      await governance.withTransaction(async (tx) => {
        await tx.updateEntity('Alice', malicious);
      });

      expect(({} as Record<string, unknown>).hacked).toBeUndefined();
      const graph = await storage.loadGraph();
      const alice = graph.entities.find(e => e.name === 'Alice');
      expect(alice!.importance).toBe(5);
      expect(Object.prototype.hasOwnProperty.call(alice, 'constructor')).toBe(false);
    });

    it('createEntity with a JSON-parsed __proto__ payload does not pollute', async () => {
      const malicious = JSON.parse(
        '{"name":"Bob","entityType":"person","observations":[],"__proto__":{"polluted":true}}'
      );
      await governance.withTransaction(async (tx) => {
        await tx.createEntity(malicious);
      });

      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      const graph = await storage.loadGraph();
      const bob = graph.entities.find(e => e.name === 'Bob') as unknown as Record<string, unknown>;
      expect(bob).toBeDefined();
      expect(bob.polluted).toBeUndefined();
    });

    it('behaves like EntityManager for the same malicious update (parity)', async () => {
      // Same payload through both hardened paths ⇒ same observable outcome:
      // dangerous keys dropped, legitimate fields applied, no pollution.
      const payload = () => JSON.parse('{"__proto__":{"polluted":true},"importance":7}');

      const { ManagerContext } = await import('../../../src/core/ManagerContext.js');
      const emPath = join(testDir, 'parity-em.jsonl');
      const ctx = new ManagerContext(emPath);
      await ctx.entityManager.createEntities([{ name: 'P', entityType: 'person', observations: [] }]);
      await ctx.entityManager.updateEntity('P', payload());
      const viaEntityManager = await ctx.entityManager.getEntity('P') as unknown as Record<string, unknown>;

      await storage.saveGraph({
        entities: [{ name: 'P', entityType: 'person', observations: [] }],
        relations: [],
      });
      await governance.withTransaction(async (tx) => {
        await tx.updateEntity('P', payload());
      });
      const graph = await storage.loadGraph();
      const viaGovernance = graph.entities.find(e => e.name === 'P') as unknown as Record<string, unknown>;

      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
      expect(viaEntityManager!.polluted).toBeUndefined();
      expect(viaGovernance.polluted).toBeUndefined();
      expect(viaEntityManager!.importance).toBe(7);
      expect(viaGovernance.importance).toBe(7);
    });
  });

  // ==================== Sec1-related: rollback snapshot whitelist ====================

  describe('rollback snapshot whitelist (raw-spread fix)', () => {
    it('a doctored delete-audit entry cannot inject extra fields into the restored entity', async () => {
      // Simulate an attacker who can write the (writable) audit sidecar:
      // a delete entry whose before-snapshot smuggles non-whitelisted fields.
      const doctored = await auditLog.append({
        operation: 'delete',
        entityName: 'Victim',
        before: {
          name: 'Victim',
          entityType: 'person',
          observations: ['legit'],
          importance: 3,
          maliciousField: 'pwn',
          isAdmin: true,
          supersededBy: 'attacker-controlled',
        },
        after: undefined,
        status: 'committed',
      });

      await governance.rollback(doctored.id);

      const graph = await storage.loadGraph();
      const restored = graph.entities.find(e => e.name === 'Victim') as unknown as Record<string, unknown>;
      expect(restored).toBeDefined();
      // Whitelisted fields survive…
      expect(restored.entityType).toBe('person');
      expect(restored.observations).toEqual(['legit']);
      expect(restored.importance).toBe(3);
      // …non-whitelisted fields do not reach the graph.
      expect(restored.maliciousField).toBeUndefined();
      expect(restored.isAdmin).toBeUndefined();
      expect(restored.supersededBy).toBeUndefined();
    });

    it('a doctored update-audit entry cannot inject extra fields on rollback', async () => {
      await storage.saveGraph({
        entities: [{ name: 'Alice', entityType: 'person', observations: ['current'] }],
        relations: [],
      });

      const doctored = await auditLog.append({
        operation: 'update',
        entityName: 'Alice',
        before: {
          name: 'Alice',
          entityType: 'person',
          observations: ['original'],
          evilFlag: true,
        },
        after: { name: 'Alice', entityType: 'person', observations: ['current'] },
        status: 'committed',
      });

      await governance.rollback(doctored.id);

      const graph = await storage.loadGraph();
      const alice = graph.entities.find(e => e.name === 'Alice') as unknown as Record<string, unknown>;
      expect(alice.observations).toEqual(['original']);
      expect(alice.evilFlag).toBeUndefined();
    });

    it('rollback of a delete with a minimal snapshot still restores a well-formed entity', async () => {
      const doctored = await auditLog.append({
        operation: 'delete',
        entityName: 'Minimal',
        before: { observations: ['only-observations'] },
        after: undefined,
        status: 'committed',
      });

      await governance.rollback(doctored.id);

      const graph = await storage.loadGraph();
      const restored = graph.entities.find(e => e.name === 'Minimal');
      expect(restored).toBeDefined();
      expect(restored!.entityType).toBe('unknown'); // defensive default
      expect(restored!.observations).toEqual(['only-observations']);
      expect(restored!.lastModified).toBeDefined();
    });

    it('non-string entries in snapshot observations/tags are filtered out', async () => {
      const doctored = await auditLog.append({
        operation: 'delete',
        entityName: 'Mixed',
        before: {
          name: 'Mixed',
          entityType: 'person',
          observations: ['keep', { evil: true }, 42, 'also-keep'],
          tags: ['t1', null, 't2'],
        },
        after: undefined,
        status: 'committed',
      });

      await governance.rollback(doctored.id);

      const graph = await storage.loadGraph();
      const restored = graph.entities.find(e => e.name === 'Mixed');
      expect(restored!.observations).toEqual(['keep', 'also-keep']);
      expect(restored!.tags).toEqual(['t1', 't2']);
    });
  });

  // ==================== R24: audit recorders (pins) ====================

  describe('audit recorders (R24 pins)', () => {
    const alice = (observations: string[]) => ({ name: 'Alice', entityType: 'person', observations });

    it('recordMerge and recordArchive append committed entries with the exact shape', async () => {
      const entries = await governance.withTransaction(async (tx) => {
        await tx.recordMerge('Alice', alice(['before fact']), alice(['after fact']));
        await tx.recordArchive('Alice', alice(['archived fact']));
        return tx.getAuditEntries();
      });

      expect(entries).toStrictEqual([
        {
          id: expect.any(String),
          timestamp: expect.any(String),
          operation: 'merge',
          entityName: 'Alice',
          agentId: undefined,
          before: alice(['before fact']),
          after: alice(['after fact']),
          status: 'committed',
          seq: 0,
          prevHash: expect.any(String),
        },
        {
          id: expect.any(String),
          timestamp: expect.any(String),
          operation: 'archive',
          entityName: 'Alice',
          agentId: undefined,
          before: alice(['archived fact']),
          after: undefined,
          status: 'committed',
          seq: 1,
          prevHash: expect.any(String),
        },
      ]);
    });

    it('a redacted snapshot keeps an own __proto__ key as redacted data', async () => {
      const redacting = new GovernanceManager(storage, auditLog, { redactAuditSnapshots: true });
      const after = JSON.parse('{"name":"Alice","entityType":"person","observations":[],"__proto__":{"note":"plain"}}');
      const entry = await redacting.appendAudit({ operation: 'create', entityName: 'Alice', before: undefined, after });
      const stored = entry.after as Record<string, unknown>;
      expect(Object.getPrototypeOf(stored)).toBe(Object.prototype);
      expect(Object.hasOwn(stored, '__proto__')).toBe(true);
      expect(JSON.stringify(stored)).toContain('"__proto__":{"note":"plain"}');
    });

    it('recordMerge and recordArchive redact before and after when redactAuditSnapshots is on', async () => {
      const redacting = new GovernanceManager(storage, auditLog, { redactAuditSnapshots: true });

      const entries = await redacting.withTransaction(async (tx) => {
        await tx.recordMerge('Alice', alice(['mail alice@example.com']), alice(['mail bob@example.com']));
        await tx.recordArchive('Alice', alice(['mail alice@example.com']));
        return tx.getAuditEntries();
      });

      expect(entries).toStrictEqual([
        expect.objectContaining({
          operation: 'merge',
          before: alice(['mail <EMAIL>']),
          after: alice(['mail <EMAIL>']),
        }),
        expect.objectContaining({
          operation: 'archive',
          before: alice(['mail <EMAIL>']),
          after: undefined,
        }),
      ]);
    });

    it('appendAudit redacts before and after and passes an undefined before through', async () => {
      const redacting = new GovernanceManager(storage, auditLog, { redactAuditSnapshots: true });

      const withBefore = await redacting.appendAudit({
        operation: 'update',
        entityName: 'Alice',
        before: alice(['mail alice@example.com']),
        after: alice(['mail bob@example.com']),
      });
      const withoutBefore = await redacting.appendAudit({
        operation: 'create',
        entityName: 'Alice',
        before: undefined,
        after: alice(['mail bob@example.com']),
      });

      expect(withBefore.before).toStrictEqual(alice(['mail <EMAIL>']));
      expect(withBefore.after).toStrictEqual(alice(['mail <EMAIL>']));
      expect(withoutBefore.before).toBeUndefined();
      expect(withoutBefore).toHaveProperty('before', undefined);
      expect(withoutBefore.after).toStrictEqual(alice(['mail <EMAIL>']));
    });

    it('getAuditEntries grows by one entry for each recorder call', async () => {
      await governance.withTransaction(async (tx) => {
        expect(tx.getAuditEntries()).toHaveLength(0);
        await tx.recordMerge('Alice', alice([]), alice([]));
        expect(tx.getAuditEntries()).toHaveLength(1);
        await tx.recordArchive('Alice', alice([]));
        expect(tx.getAuditEntries()).toHaveLength(2);
      });
    });
  });
});
