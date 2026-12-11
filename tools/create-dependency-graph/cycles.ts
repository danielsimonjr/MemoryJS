/**
 * Circular-dependency report of the dependency-graph tool.
 *
 * A cycle report that lists the cycles a depth-first walk happens to meet depends on the file order and on the
 * walk. This module reports the strongly connected components (Tarjan) instead. Each component with more than one
 * file, or with a file that imports itself, is one entry. The count of entries is the count of components, so it
 * changes only when an import edge changes.
 *
 * The report is deterministic: the member list of a component is sorted, the components are sorted by their
 * members, and the representative cycle of each component is the shortest cycle, the first in sorted order on a tie.
 */

/** One strongly connected component of an import graph. */
export interface CycleComponent {
  /** The files of the component, sorted. */
  members: string[];
  /** One shortest cycle through the component, from its first file back to that file. */
  cycle: string[];
}

/** A graph: each file and the files that it imports. */
export type ImportGraph = ReadonlyMap<string, readonly string[]>;

/**
 * Find the strongly connected components of a graph that hold a cycle.
 *
 * @param graph - Each file and the files that it imports. An import of a file outside the graph is ignored.
 * @returns The components, sorted, each with its sorted members and one shortest cycle.
 */
export function findCycleComponents(graph: ImportGraph): CycleComponent[] {
  const nodes = [...graph.keys()].sort();
  const edges = new Map<string, string[]>();
  for (const node of nodes) {
    edges.set(node, [...new Set(graph.get(node) ?? [])].filter(next => graph.has(next)).sort());
  }

  // Tarjan with an explicit stack, so a long import chain cannot overflow the call stack.
  const index = new Map<string, number>();
  const low = new Map<string, number>();
  const onStack = new Set<string>();
  const stack: string[] = [];
  const components: string[][] = [];
  let counter = 0;
  for (const root of nodes) {
    if (index.has(root)) continue;
    const work: Array<{ node: string; next: number }> = [{ node: root, next: 0 }];
    index.set(root, counter);
    low.set(root, counter++);
    stack.push(root);
    onStack.add(root);
    while (work.length > 0) {
      const frame = work[work.length - 1];
      const out = edges.get(frame.node)!;
      if (frame.next < out.length) {
        const next = out[frame.next++];
        if (!index.has(next)) {
          index.set(next, counter);
          low.set(next, counter++);
          stack.push(next);
          onStack.add(next);
          work.push({ node: next, next: 0 });
        } else if (onStack.has(next)) {
          low.set(frame.node, Math.min(low.get(frame.node)!, index.get(next)!));
        }
        continue;
      }
      work.pop();
      if (work.length > 0) {
        const parent = work[work.length - 1].node;
        low.set(parent, Math.min(low.get(parent)!, low.get(frame.node)!));
      }
      if (low.get(frame.node) === index.get(frame.node)) {
        const members: string[] = [];
        let member: string;
        do {
          member = stack.pop()!;
          onStack.delete(member);
          members.push(member);
        } while (member !== frame.node);
        if (members.length > 1 || edges.get(frame.node)!.includes(frame.node)) components.push(members.sort());
      }
    }
  }

  components.sort((a, b) => compareLists(a, b));
  return components.map(members => ({ members, cycle: shortestCycle(edges, new Set(members)) }));
}

/** Compare two sorted string lists, item by item. */
function compareLists(a: readonly string[], b: readonly string[]): number {
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] !== b[i]) return a[i] < b[i] ? -1 : 1;
  }
  return a.length - b.length;
}

/**
 * The shortest cycle inside one component: a breadth-first search from each member, in sorted order, over the edges
 * that stay inside the component. A later start replaces the cycle only when it is shorter.
 */
function shortestCycle(edges: ReadonlyMap<string, readonly string[]>, members: ReadonlySet<string>): string[] {
  let best: string[] | undefined;
  for (const start of [...members].sort()) {
    const parent = new Map<string, string>();
    const queue = [start];
    let found: string | undefined;
    for (let head = 0; head < queue.length && found === undefined; head++) {
      const node = queue[head];
      for (const next of edges.get(node)!) {
        if (!members.has(next)) continue;
        if (next === start) {
          found = node;
          break;
        }
        if (!parent.has(next)) {
          parent.set(next, node);
          queue.push(next);
        }
      }
    }
    if (found === undefined) continue;
    const path = [found];
    while (path[0] !== start) path.unshift(parent.get(path[0])!);
    path.push(start);
    if (!best || path.length < best.length) best = path;
  }
  return best!;
}

/**
 * Split the cycles of an import graph by kind. A runtime component is a strongly connected component of the runtime
 * edges. A type-only component is a component of all edges that holds no runtime cycle: it closes only through a
 * type-only import.
 *
 * @param all - Every import edge.
 * @param runtime - The runtime import edges only.
 * @returns The runtime components and the type-only components, each sorted as `findCycleComponents` sorts.
 */
export function classifyCycleComponents(
  all: ImportGraph,
  runtime: ImportGraph,
): { runtimeComponents: CycleComponent[]; typeOnlyComponents: CycleComponent[] } {
  const runtimeComponents = findCycleComponents(runtime);
  const inRuntimeCycle = new Set(runtimeComponents.flatMap((c) => c.members));
  const typeOnlyComponents = findCycleComponents(all).filter((c) => !c.members.some((m) => inRuntimeCycle.has(m)));
  return { runtimeComponents, typeOnlyComponents };
}
