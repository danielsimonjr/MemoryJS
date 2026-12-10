/**
 * mergeConfig: the env sub-config loses its undefined keys, and the user sub-config wins.
 */

import { describe, it, expect } from 'vitest';
import { mergeConfig } from '../../../src/agent/AgentMemoryConfig.js';
import type { AgentMemoryConfig } from '../../../src/agent/AgentMemoryConfig.js';

describe('mergeConfig', () => {
  it('drops undefined keys of an env sub-config when the user has none', () => {
    const env: AgentMemoryConfig = {
      workingMemory: { defaultTTLHours: undefined, maxPerSession: 7 },
    };
    const merged = mergeConfig({}, env);
    expect(merged.workingMemory).toEqual({ maxPerSession: 7 });
    expect(Object.keys(merged.workingMemory ?? {})).toEqual(['maxPerSession']);
  });

  it('lets a user value win and keeps env values the user did not set', () => {
    const env: AgentMemoryConfig = {
      workingMemory: { defaultTTLHours: undefined, maxPerSession: 7, autoPromote: true },
    };
    const user: AgentMemoryConfig = { workingMemory: { maxPerSession: 3 } };
    expect(mergeConfig(user, env).workingMemory).toEqual({ maxPerSession: 3, autoPromote: true });
  });

  it('returns the user sub-config when there is no env sub-config', () => {
    const user: AgentMemoryConfig = { session: { cleanupOnEnd: true } };
    expect(mergeConfig(user, {}).session).toEqual({ cleanupOnEnd: true });
  });

  it('returns undefined when neither side has the sub-config', () => {
    expect(mergeConfig({}, {}).episodic).toBeUndefined();
  });
});
