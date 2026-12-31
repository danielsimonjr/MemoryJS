[MemoryJS Reference](../../index.md) / [agent](index.md) / PlanManager

# PlanManager

<!-- BEGIN GENERATED (api-docs-gen) -->

**Package:** [`@danielsimonjr/memoryjs`](https://www.npmjs.com/package/@danielsimonjr/memoryjs)

**Kind:** class · **Entry:** `.` · **Source:** [`src/agent/PlanManager.ts:93`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/PlanManager.ts#L93)

**Usage**

```ts
new PlanManager(storage, config?)
```

Manages plan / goal-stack records.

## Import

```ts
import { PlanManager } from '@danielsimonjr/memoryjs';
```

## Details

### TypeScript signatures

```ts
class PlanManager
new PlanManager(storage: IGraphStorage, config?: PlanManagerConfig): PlanManager
```

## Public Members

<a id="member-createplan"></a>
- `createPlan(rootDescription: string, options?: CreatePlanOptions): Promise<PlanRecord>` — Create a new plan with a single-node tree at the root.
<a id="member-pushsubgoal"></a>
- `pushSubGoal(planId: PlanId | string, parentNodeId: GoalNodeId | string, description: string, options?: PushSubGoalOptions): Promise<GoalNode>` — Append a child goal under the named parent node. Returns the created child.
<a id="member-transitionnode"></a>
- `transitionNode(planId: PlanId | string, nodeId: GoalNodeId | string, transition: GoalNodeTransition): Promise<void>` — Transition a node through the `GoalNodeLifecycle` state machine. The unified entry point — per type-design review, one method per transition would force TypeScript to re-prove the same invariants four times.
<a id="member-markplancomplete"></a>
- `markPlanComplete(planId: PlanId | string, note?: string): Promise<MarkResolvedResult>` — *Unverified: no doc comment*
<a id="member-abandonplan"></a>
- `abandonPlan(planId: PlanId | string, reason?: string): Promise<MarkResolvedResult>` — *Unverified: no doc comment*
<a id="member-findplan"></a>
- `findPlan(planId: PlanId | string): Promise<Readonly<PlanRecord> | null>` — Find a plan by id. Returns a deep-readonly view.
<a id="member-findnode"></a>
- `findNode(planId: PlanId | string, nodeId: GoalNodeId | string): Promise<Readonly<GoalNode> | null>` — Find a node within a plan. Returns a readonly view.
<a id="member-findnodeowners"></a>
- `findNodeOwners(nodeId: string): Promise<string[]>` — Plan ids whose goal tree contains `nodeId`. Empty when none do. Two plans can both contain one id; the caller decides what that means.
<a id="member-getcurrentpath"></a>
- `getCurrentPath(planId: PlanId | string): Promise<Readonly<GoalNode>[]>` — Return the root → currentNode path.
<a id="member-getactiveplan"></a>
- `getActivePlan(sessionId: string): Promise<Readonly<PlanRecord> | null>` — Most-recent active plan for a session, or null. "Most recent" is by `lastModified` descending.
<a id="member-listplans"></a>
- `listPlans(options?: ListPlansOptions): Promise<Readonly<PlanRecord>[]>` — List plans with optional filters.

## Examples

**In[1]:=**
```ts
const pm = ctx.plan;
const plan = await pm.createPlan('Ship the auth feature', { sessionId: 's' });
const setup = await pm.pushSubGoal(plan.id, plan.rootGoal.id, 'Set up password hashing');
const integ = await pm.pushSubGoal(plan.id, plan.rootGoal.id, 'Integrate with login flow');

await pm.transitionNode(plan.id, setup.id, { to: 'active' });
// ...work happens...
await pm.transitionNode(plan.id, setup.id, { to: 'complete', note: 'argon2id, salt rounds=10' });

const path = await pm.getCurrentPath(plan.id);
console.log(path.map((n) => n.description).join(' → '));
```
*Not executed during generation.*

## See Also

[`CreatePlanOptions`](CreatePlanOptions.md) · [`ListPlansOptions`](ListPlansOptions.md) · [`PlanManagerConfig`](PlanManagerConfig.md) · [`PushSubGoalOptions`](PushSubGoalOptions.md)

## Reference

- [Public API index](../../../API.md)
- [agent category index](index.md)
- [`@danielsimonjr/memoryjs` on npm](https://www.npmjs.com/package/@danielsimonjr/memoryjs)
- Source [`src/agent/PlanManager.ts#L93`](https://github.com/danielsimonjr/memoryjs/blob/21d231d21d753c38a65e83fce792069add5cdfd0/src/agent/PlanManager.ts#L93)

<!-- END GENERATED -->
