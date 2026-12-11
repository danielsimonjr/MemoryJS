import { describe, it, expect } from 'vitest';
import { classifyCycleComponents, findCycleComponents } from '../../../tools/create-dependency-graph/cycles.ts';

// A fixture import graph: two cycles that share b (one component), a separate two-file cycle, a self-import and
// a chain with no cycle.
const EDGES: Array<[string, string[]]> = [
  ['a', ['b']],
  ['b', ['c', 'd']],
  ['c', ['a']],
  ['d', ['b', 'e']],
  ['e', []],
  ['x', ['y']],
  ['y', ['x', 'outside']],
  ['self', ['self']],
  ['chain1', ['chain2']],
  ['chain2', ['a']],
];

/** A seeded shuffle, so every run tests the same orders. */
function shuffled<T>(items: readonly T[], seed: number): T[] {
  const out = [...items];
  let state = seed;
  for (let i = out.length - 1; i > 0; i--) {
    state = (state * 1103515245 + 12345) % 2147483648;
    const j = state % (i + 1);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

describe('dependency-graph cycle report', () => {
  it('reports each strongly connected component once, sorted, with one shortest cycle', () => {
    expect(findCycleComponents(new Map(EDGES))).toEqual([
      { members: ['a', 'b', 'c', 'd'], cycle: ['b', 'd', 'b'] },
      { members: ['self'], cycle: ['self', 'self'] },
      { members: ['x', 'y'], cycle: ['x', 'y', 'x'] },
    ]);
  });

  it('gives the same report for every file order and edge order', () => {
    const expected = findCycleComponents(new Map(EDGES));
    for (let seed = 1; seed <= 50; seed++) {
      const graph = new Map(shuffled(EDGES, seed).map(([file, deps]) => [file, shuffled(deps, seed + 100)] as [string, string[]]));
      expect(findCycleComponents(graph)).toEqual(expected);
    }
  });

  it('a component that holds a runtime cycle is runtime; one that closes only through a type edge is type-only', () => {
    // a <-> b at runtime and b -> c -> a through type edges: one component of all edges that holds a runtime cycle.
    // p -> q at runtime and q -> p through a type edge: cyclic only with the type edge.
    const all = new Map<string, string[]>([['a', ['b']], ['b', ['a', 'c']], ['c', ['a']], ['p', ['q']], ['q', ['p']], ['s', ['s']]]);
    const runtime = new Map<string, string[]>([['a', ['b']], ['b', ['a']], ['c', []], ['p', ['q']], ['q', []], ['s', []]]);
    const { runtimeComponents, typeOnlyComponents } = classifyCycleComponents(all, runtime);
    expect(runtimeComponents.map((c) => c.members)).toEqual([['a', 'b']]);
    expect(typeOnlyComponents.map((c) => c.members)).toEqual([['p', 'q'], ['s']]);
  });

  it('reports no component for an acyclic graph', () => {
    expect(findCycleComponents(new Map([['a', ['b']], ['b', []]]))).toEqual([]);
  });
});
