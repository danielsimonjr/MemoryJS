[MemoryJS Reference](../../index.md) / [agent](index.md) / ExperienceExtractor

# ExperienceExtractor

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/ExperienceExtractor.ts:146`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L146)

**Usage**

```ts
new ExperienceExtractor(patternDetector, config)
```

Abstracts reusable rules, patterns, decision boundaries and experiences from trajectories.

## Import

```ts
import { ExperienceExtractor } from '@danielsimonjr/memoryjs';
```

## Details

- Pattern abstraction delegates to `PatternDetector`. The other methods compare trajectory tokens directly. The class does not write to storage.

## TypeScript Signatures

```ts
class ExperienceExtractor
new ExperienceExtractor(patternDetector: PatternDetector, config?: ExperienceExtractorConfig): ExperienceExtractor
```

## Public Members

<a id="member-extractfromcontrastivepairs"></a>
- `extractFromContrastivePairs(success: Trajectory[], failure: Trajectory[]): Promise<Rule[]>` — Derive rules from contrastive pairs. Strategy: tokens appearing disproportionately in successes (vs. failures) become condition antecedents; the next action after the distinguishing token becomes the rule's recommended action.  Lightweight — no embeddings or LLMs. Suitable for the "what does the agent do differently when it succeeds" question at scale.
<a id="member-abstractpattern"></a>
- `abstractPattern(trajectories: Trajectory[], similarityThreshold: number): Promise<HeuristicGuideline>` — Abstract a pattern across trajectories' observations. Delegates to `PatternDetector.detectPatterns` and lifts the result onto the spec's `HeuristicGuideline` shape with trajectory provenance.  `similarityThreshold` is currently unused by the underlying `detectPatterns` (it operates on token-template equality, not similarity); kept in the signature for spec compliance and future use when an embedding-based variant lands.
<a id="member-learndecisionboundary"></a>
- `learnDecisionBoundary(trajectories: Trajectory[], outcomeField: string): Promise<DecisionRule>` — Learn the decision boundary for a binary outcome split. Currently supports `outcome` field (success vs. failure); other field names fall back to the `Outcome` lookup. Returns the most-distinguishing tokens per side.
<a id="member-clustertrajectories"></a>
- `clusterTrajectories(trajectories: Trajectory[], method: ClusterMethod): Promise<TrajectoryCluster[]>` — Cluster trajectories by the chosen method. Lightweight: no embeddings — `semantic` and `structural` both use token-Jaccard with different normalization; `outcome` simply groups by the `Outcome` value.  Algorithmic caveat (greedy single-link for semantic/structural): a trajectory is absorbed into the FIRST seed it overlaps with above the configured similarity threshold, regardless of whether a later seed would match more strongly. Results therefore depend on input ordering, and "chain" clusters (A↔B, B↔C, but A↔C far apart) can form under low thresholds. The `cohesion` field on each `TrajectoryCluster` surfaces this — downstream `synthesizeExperience` already passes cohesion through to `Experience.confidence`. For higher-quality clustering, a complete-link or union-find variant would be the natural extension.
<a id="member-synthesizeexperience"></a>
- `synthesizeExperience(cluster: TrajectoryCluster): Promise<Experience>` — Synthesize a transferable `Experience` from a cluster. Picks the `type` heuristically (procedure if cluster is action-heavy; heuristic otherwise) and uses the most-common-pattern across the cluster as the experience content.

## See Also

[`Action`](Action.md) · [`ClusterMethod`](ClusterMethod.md) · [`DecisionRule`](DecisionRule.md) · [`Experience`](Experience.md) · [`ExperienceExtractorConfig`](ExperienceExtractorConfig.md) · [`ExperienceType`](ExperienceType.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/ExperienceExtractor.ts#L146`](https://github.com/danielsimonjr/MemoryJS/blob/4096bc9a18c5973b9f46ce44fc2368bc6a68b27d/src/agent/ExperienceExtractor.ts#L146)

<!-- END GENERATED -->
