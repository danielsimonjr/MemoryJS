/**
 * ABAC Policy
 *
 * Phase 5 step 54 (§14.1) — Attribute-Based Access Control. Extends
 * the existing RBAC layer (`src/agent/rbac/`) with attribute-driven
 * rules: a decision considers subject attrs, resource attrs, action,
 * and environment attrs simultaneously rather than a flat role
 * matrix.
 *
 * **No external deps.** Pure TS rule engine. Rule conditions are
 * boolean expressions over a flat `Record<string, unknown>` of
 * attribute paths.
 *
 * **When to use:** when the access policy needs to consider request
 * context (time of day, IP range, owning team, classification level)
 * beyond what a role-name lookup can express. For coarse `read /
 * write / admin` matrices, `RbacMiddleware` remains the simpler
 * option.
 *
 * @module security/ABACPolicy
 * @experimental Rule shape (`ABACRule`) may grow new condition
 *   operators in non-breaking ways; existing rules keep evaluating.
 */

/**
 * Thrown for malformed rule conditions encountered at evaluation
 * time (e.g. `op: 'in'` with a non-array value). Raises loudly
 * rather than silently denying because a misconfigured policy is a
 * security risk and the caller should fix the policy, not paper
 * over it.
 */
export class ABACPolicyError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ABACPolicyError';
  }
}

/** Outcome of a policy evaluation. */
export type ABACDecision = 'permit' | 'deny' | 'not-applicable';

/** Effect a rule produces when its conditions match. */
export type ABACEffect = 'permit' | 'deny';

/** All evaluation context flattened into one object. */
export interface ABACContext {
  subject: Record<string, unknown>;
  resource: Record<string, unknown>;
  action: string;
  environment?: Record<string, unknown>;
}

/** Comparison operators understood by rule conditions. */
export type ABACOp =
  | 'eq'
  | 'neq'
  | 'in'
  | 'not-in'
  | 'contains'
  | 'starts-with'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte'
  | 'present'
  | 'absent';

/**
 * A single rule condition. `attribute` is a dotted path (e.g.
 * `subject.clearance` or `resource.tags`) into the `ABACContext`.
 */
export interface ABACCondition {
  attribute: string;
  op: ABACOp;
  /** Right-hand side. Required for most ops; ignored for `present`/`absent`. */
  value?: unknown;
}

/**
 * An attribute-based access rule.
 *
 * The rule permits or denies one action when all of its conditions match the context.
 */
export interface ABACRule {
  id: string;
  description?: string;
  effect: ABACEffect;
  /** Action this rule applies to (`*` matches everything). */
  action: string;
  /** All conditions must match (logical AND). */
  conditions?: ABACCondition[];
  /**
   * Optional priority. Higher wins on conflict; default 0. Equal
   * priority falls back to "deny beats permit" — the standard XACML
   * combining algorithm.
   */
  priority?: number;
}

/**
 * Attribute-based policy engine. Evaluates rules against an
 * `ABACContext` and returns `permit` / `deny` / `not-applicable`.
 *
 * **Combining algorithm:** highest-priority matching rule wins;
 * ties resolve to `deny` (deny-overrides). When no rule matches the
 * action, returns `not-applicable` — the caller decides whether the
 * default is allow-or-deny.
 *
 * @example
 * ```typescript
 * const policy = new ABACPolicy([
 *   {
 *     id: 'admins-can-do-anything',
 *     effect: 'permit',
 *     action: '*',
 *     conditions: [{ attribute: 'subject.role', op: 'eq', value: 'admin' }],
 *     priority: 100,
 *   },
 *   {
 *     id: 'block-classified-during-business-hours',
 *     effect: 'deny',
 *     action: 'read',
 *     conditions: [
 *       { attribute: 'resource.classification', op: 'eq', value: 'classified' },
 *       { attribute: 'environment.hour', op: 'lt', value: 9 },
 *     ],
 *   },
 * ]);
 * policy.evaluate({
 *   subject: { role: 'analyst' },
 *   resource: { classification: 'classified' },
 *   action: 'read',
 *   environment: { hour: 8 },
 * }); // 'deny'
 * ```
 */
export class ABACPolicy {
  private readonly compiledRules: CompiledRule[] = [];
  private readonly compiledByAction = new Map<string, CompiledRule[]>();
  private readonly wildcardRules: CompiledRule[] = [];
  private readonly actionPlans = new Map<string, ActionPlan>();
  private wildcardOnlyPlan: ActionPlan | undefined;
  private lastAction: string | undefined;
  private lastPlan: ActionPlan | undefined;
  private compiledCount = 0;

  constructor(private readonly rules: ABACRule[] = []) {
    this.syncCompiledRules();
  }

  /** Register an additional rule at runtime. */
  addRule(rule: ABACRule): void {
    this.rules.push(rule);
    const cr = compileRule(rule);
    this.compiledRules.push(cr);
    this.indexCompiledRule(cr);
    this.compiledCount = this.rules.length;
    this.actionPlans.clear();
    this.wildcardOnlyPlan = undefined;
    this.lastAction = undefined;
    this.lastPlan = undefined;
  }

  /** Read-only view of the registered rules (for diagnostics). */
  listRules(): ReadonlyArray<Readonly<ABACRule>> {
    return this.rules;
  }

  /** Evaluate all matching rules against `context` using priority + deny-overrides. */
  evaluate(context: ABACContext): ABACDecision {
    if (this.rules.length !== this.compiledCount) {
      this.rebuildIndex();
    }

    const action = context.action;
    const plan =
      action === this.lastAction ? this.lastPlan : this.getActionPlan(action);
    if (plan === undefined) return 'not-applicable';

    const rules = plan.rules;
    if (!plan.mustScanAll) {
      // Fast path: check highest-priority / deny-first rule directly without
      // entering cache bookkeeping or try/finally.
      const first = rules[0].compiled;
      if (matchesRuleDirect(first, context)) {
        return first.rule.effect;
      }
      if (rules.length === 1) return 'not-applicable';
      if (plan.useCache && !plan.inUse) {
        return evaluatePlanCached(plan, context, 1);
      }
      for (let i = 1; i < rules.length; i++) {
        const cr = rules[i].compiled;
        if (matchesRuleDirect(cr, context)) {
          return cr.rule.effect;
        }
      }
      return 'not-applicable';
    }

    if (plan.useCache && !plan.inUse) {
      return evaluatePlanCachedAll(plan, context);
    }
    return evaluatePlanDirectAll(plan, context);
  }

  private syncCompiledRules(): void {
    for (let i = 0; i < this.rules.length; i++) {
      const cr = compileRule(this.rules[i]);
      this.compiledRules.push(cr);
      this.indexCompiledRule(cr);
    }
    this.compiledCount = this.rules.length;
  }

  private rebuildIndex(): void {
    this.compiledRules.length = 0;
    this.compiledByAction.clear();
    this.wildcardRules.length = 0;
    this.actionPlans.clear();
    this.wildcardOnlyPlan = undefined;
    this.lastAction = undefined;
    this.lastPlan = undefined;
    this.syncCompiledRules();
  }

  private indexCompiledRule(cr: CompiledRule): void {
    if (cr.rule.action === '*') {
      this.wildcardRules.push(cr);
      return;
    }
    let bucket = this.compiledByAction.get(cr.rule.action);
    if (bucket === undefined) {
      bucket = [];
      this.compiledByAction.set(cr.rule.action, bucket);
    }
    bucket.push(cr);
  }

  private getActionPlan(action: string): ActionPlan | undefined {
    const cached = this.actionPlans.get(action);
    if (cached !== undefined) {
      this.lastAction = action;
      this.lastPlan = cached;
      return cached;
    }

    const exact = this.compiledByAction.get(action);
    const wildcards = this.wildcardRules;
    const exactLen = exact?.length ?? 0;
    const wildLen = wildcards.length;
    if (exactLen === 0 && wildLen === 0) return undefined;

    // Actions with no exact rules share one wildcard-only plan so dynamic
    // action strings cannot grow `actionPlans` unboundedly.
    if (exactLen === 0) {
      if (this.wildcardOnlyPlan === undefined) {
        this.wildcardOnlyPlan = buildActionPlan(wildcards.slice());
      }
      return this.wildcardOnlyPlan;
    }

    // Combine matching rules. When both exact and wildcard rules exist,
    // preserve original registration order for the fallback path.
    let combined: CompiledRule[];
    if (wildLen === 0) {
      combined = exact!.slice();
    } else {
      combined = [];
      for (let i = 0; i < this.compiledRules.length; i++) {
        const cr = this.compiledRules[i];
        if (cr.rule.action === action || cr.rule.action === '*') {
          combined.push(cr);
        }
      }
    }

    const plan = buildActionPlan(combined);
    this.actionPlans.set(action, plan);
    this.lastAction = action;
    this.lastPlan = plan;
    return plan;
  }
}

function buildActionPlan(combined: CompiledRule[]): ActionPlan {
  let mustScanAll = false;
  for (let i = 0; i < combined.length; i++) {
    const cr = combined[i];
    if (cr.hasMalformed || Number.isNaN(cr.priority)) {
      mustScanAll = true;
      break;
    }
  }

  let activeRules: CompiledRule[];
  if (mustScanAll) {
    activeRules = combined;
  } else {
    activeRules = combined.slice().sort((a, b) => {
      if (b.priority !== a.priority) return b.priority - a.priority;
      return (a.isDeny ? 0 : 1) - (b.isDeny ? 0 : 1);
    });
    // Once an unconditional rule is reached in priority/deny-first order,
    // it is guaranteed to match and no subsequent rule can ever win.
    for (let i = 0; i < activeRules.length; i++) {
      if (activeRules[i].conditions.length === 0) {
        activeRules = activeRules.slice(0, i + 1);
        break;
      }
    }
  }

  // Deduplicate attribute paths across active rules so repeated checks of
  // the same attribute resolve once per evaluation instead of once per rule.
  const attrToSlot = new Map<string, number>();
  const paths: CompiledPath[] = [];
  let totalConditions = 0;
  const boundRules: PlanRule[] = new Array<PlanRule>(activeRules.length);

  for (let i = 0; i < activeRules.length; i++) {
    const cr = activeRules[i];
    const conds = cr.conditions;
    const condCount = conds.length;
    totalConditions += condCount;
    const slots = condCount > 0 ? new Int32Array(condCount) : EMPTY_SLOTS;
    for (let j = 0; j < condCount; j++) {
      const cc = conds[j];
      const attr = cc.cond.attribute;
      let slot = attrToSlot.get(attr);
      if (slot === undefined) {
        slot = paths.length;
        attrToSlot.set(attr, slot);
        paths.push(cc.path);
      }
      slots[j] = slot;
    }
    boundRules[i] = { compiled: cr, slots };
  }

  const useCache = activeRules.length > 1 && totalConditions > paths.length;
  return {
    rules: boundRules,
    paths,
    cacheEpoch: useCache ? new Int32Array(paths.length) : EMPTY_SLOTS,
    cacheValues: useCache ? new Array<unknown>(paths.length) : EMPTY_VALUES,
    epoch: 0,
    inUse: false,
    useCache,
    mustScanAll,
  };
}

// ==================== Rule compilation & condition evaluation ====================

const ROOT_ACTION = 0;
const ROOT_SUBJECT = 1;
const ROOT_RESOURCE = 2;
const ROOT_ENVIRONMENT = 3;
const ROOT_INVALID = 4;

const OP_EQ = 0;
const OP_NEQ = 1;
const OP_IN = 2;
const OP_NOT_IN = 3;
const OP_CONTAINS = 4;
const OP_STARTS_WITH = 5;
const OP_LT = 6;
const OP_LTE = 7;
const OP_GT = 8;
const OP_GTE = 9;
const OP_PRESENT = 10;
const OP_ABSENT = 11;

const OP_CODE_MAP: Record<ABACOp, number> = {
  eq: OP_EQ,
  neq: OP_NEQ,
  in: OP_IN,
  'not-in': OP_NOT_IN,
  contains: OP_CONTAINS,
  'starts-with': OP_STARTS_WITH,
  lt: OP_LT,
  lte: OP_LTE,
  gt: OP_GT,
  gte: OP_GTE,
  present: OP_PRESENT,
  absent: OP_ABSENT,
};

const EMPTY_SLOTS = new Int32Array(0);
const EMPTY_VALUES: unknown[] = [];

/**
 * Maximum nesting depth for attribute paths. Matches the historical
 * `flatten` recursion bound so pathologically deep trees cannot cause
 * unbounded traversal (4 nested hops = up to 5 keys beneath the root,
 * e.g. `subject.a.b.c.d.e`).
 */
const FLATTEN_MAX_DEPTH = 4;

interface CompiledPath {
  readonly rootKind: number;
  readonly singleKey: string | undefined;
  readonly segments: readonly string[] | undefined;
  readonly suffixes: readonly string[] | undefined;
}

interface CompiledCondition {
  readonly cond: ABACCondition;
  readonly opCode: number;
  readonly value: unknown;
  readonly path: CompiledPath;
  readonly valueSet: ReadonlySet<unknown> | undefined;
  readonly isMalformed: boolean;
}

interface CompiledRule {
  readonly rule: ABACRule;
  readonly priority: number;
  readonly isDeny: boolean;
  readonly conditions: readonly CompiledCondition[];
  readonly hasMalformed: boolean;
}

interface PlanRule {
  readonly compiled: CompiledRule;
  readonly slots: Int32Array;
}

interface ActionPlan {
  readonly rules: readonly PlanRule[];
  readonly paths: readonly CompiledPath[];
  readonly cacheEpoch: Int32Array;
  readonly cacheValues: unknown[];
  epoch: number;
  inUse: boolean;
  readonly useCache: boolean;
  readonly mustScanAll: boolean;
}

function compilePath(attr: string): CompiledPath {
  let rootKind = ROOT_INVALID;
  let rest = '';

  if (attr === 'action') {
    rootKind = ROOT_ACTION;
  } else if (attr.startsWith('subject.')) {
    rootKind = ROOT_SUBJECT;
    rest = attr.slice(8);
  } else if (attr.startsWith('resource.')) {
    rootKind = ROOT_RESOURCE;
    rest = attr.slice(9);
  } else if (attr.startsWith('environment.')) {
    rootKind = ROOT_ENVIRONMENT;
    rest = attr.slice(12);
  }

  let singleKey: string | undefined;
  let segments: string[] | undefined;
  let suffixes: string[] | undefined;

  if (rootKind >= ROOT_SUBJECT && rootKind <= ROOT_ENVIRONMENT) {
    const firstDot = rest.indexOf('.');
    if (firstDot === -1) {
      singleKey = rest;
    } else {
      segments = rest.split('.');
      suffixes = new Array<string>(segments.length - 1);
      suffixes[0] = rest;
      let offset = 0;
      for (let i = 1; i < segments.length - 1; i++) {
        offset += segments[i - 1].length + 1;
        suffixes[i] = rest.slice(offset);
      }
    }
  }

  return { rootKind, singleKey, segments, suffixes };
}

function compileCondition(cond: ABACCondition): CompiledCondition {
  const opCode = OP_CODE_MAP[cond.op];
  const isInOp = opCode === OP_IN || opCode === OP_NOT_IN;
  const isMalformed = isInOp && !Array.isArray(cond.value);
  const valueSet =
    isInOp && Array.isArray(cond.value) && cond.value.length > 4
      ? new Set<unknown>(cond.value)
      : undefined;

  return {
    cond,
    opCode,
    value: cond.value,
    path: compilePath(cond.attribute),
    valueSet,
    isMalformed,
  };
}

function compileRule(rule: ABACRule): CompiledRule {
  const rawConds = rule.conditions;
  let conditions: CompiledCondition[];
  let hasMalformed = false;

  if (!rawConds || rawConds.length === 0) {
    conditions = [];
  } else {
    conditions = new Array<CompiledCondition>(rawConds.length);
    for (let i = 0; i < rawConds.length; i++) {
      const cc = compileCondition(rawConds[i]);
      if (cc.isMalformed) hasMalformed = true;
      conditions[i] = cc;
    }
  }

  return {
    rule,
    priority: rule.priority ?? 0,
    isDeny: rule.effect === 'deny',
    conditions,
    hasMalformed,
  };
}

function matchesRuleDirect(cr: CompiledRule, ctx: ABACContext): boolean {
  const conds = cr.conditions;
  for (let j = 0; j < conds.length; j++) {
    const cc = conds[j];
    const left = resolvePath(cc.path, ctx);
    if (cc.opCode === OP_EQ) {
      if (left !== cc.value) return false;
    } else if (!evalOpSlow(cc, left)) {
      return false;
    }
  }
  return true;
}

function evaluatePlanDirectAll(plan: ActionPlan, ctx: ABACContext): ABACDecision {
  const rules = plan.rules;
  let winner: ABACRule | undefined;
  for (let i = 0; i < rules.length; i++) {
    const cr = rules[i].compiled;
    if (!matchesRuleDirect(cr, ctx)) continue;
    const priority = cr.priority;
    const winningPriority = winner?.priority ?? 0;
    if (
      !winner ||
      priority > winningPriority ||
      (priority === winningPriority && cr.isDeny)
    ) {
      winner = cr.rule;
    }
  }
  return winner?.effect ?? 'not-applicable';
}

function evaluatePlanCached(plan: ActionPlan, ctx: ABACContext, startIndex: number): ABACDecision {
  let epoch = plan.epoch + 1;
  if (epoch >= 0x7fffffff) {
    plan.cacheEpoch.fill(0);
    epoch = 1;
  }
  plan.epoch = epoch;
  plan.inUse = true;

  const rules = plan.rules;
  const paths = plan.paths;
  const cacheEpoch = plan.cacheEpoch;
  const cacheValues = plan.cacheValues;
  let hasObjectRef = false;

  try {
    for (let i = startIndex; i < rules.length; i++) {
      const pr = rules[i];
      const cr = pr.compiled;
      const conds = cr.conditions;
      const slots = pr.slots;
      let matched = true;
      for (let j = 0; j < conds.length; j++) {
        const slot = slots[j];
        let left: unknown;
        if (cacheEpoch[slot] === epoch) {
          left = cacheValues[slot];
        } else {
          left = resolvePath(paths[slot], ctx);
          cacheValues[slot] = left;
          cacheEpoch[slot] = epoch;
          if (typeof left === 'object' && left !== null) {
            hasObjectRef = true;
          }
        }
        const cc = conds[j];
        if (cc.opCode === OP_EQ) {
          if (left !== cc.value) {
            matched = false;
            break;
          }
        } else if (!evalOpSlow(cc, left)) {
          matched = false;
          break;
        }
      }
      if (matched) return cr.rule.effect;
    }
    return 'not-applicable';
  } finally {
    if (hasObjectRef) {
      for (let i = 0; i < cacheValues.length; i++) {
        if (cacheEpoch[i] === epoch) {
          cacheValues[i] = undefined;
        }
      }
    }
    plan.inUse = false;
  }
}

function evaluatePlanCachedAll(plan: ActionPlan, ctx: ABACContext): ABACDecision {
  let epoch = plan.epoch + 1;
  if (epoch >= 0x7fffffff) {
    plan.cacheEpoch.fill(0);
    epoch = 1;
  }
  plan.epoch = epoch;
  plan.inUse = true;

  const rules = plan.rules;
  const paths = plan.paths;
  const cacheEpoch = plan.cacheEpoch;
  const cacheValues = plan.cacheValues;
  let hasObjectRef = false;

  try {
    let winner: ABACRule | undefined;
    for (let i = 0; i < rules.length; i++) {
      const pr = rules[i];
      const cr = pr.compiled;
      const conds = cr.conditions;
      const slots = pr.slots;
      let matched = true;
      for (let j = 0; j < conds.length; j++) {
        const slot = slots[j];
        let left: unknown;
        if (cacheEpoch[slot] === epoch) {
          left = cacheValues[slot];
        } else {
          left = resolvePath(paths[slot], ctx);
          cacheValues[slot] = left;
          cacheEpoch[slot] = epoch;
          if (typeof left === 'object' && left !== null) {
            hasObjectRef = true;
          }
        }
        const cc = conds[j];
        if (cc.opCode === OP_EQ) {
          if (left !== cc.value) {
            matched = false;
            break;
          }
        } else if (!evalOpSlow(cc, left)) {
          matched = false;
          break;
        }
      }
      if (!matched) continue;
      const priority = cr.priority;
      const winningPriority = winner?.priority ?? 0;
      if (
        !winner ||
        priority > winningPriority ||
        (priority === winningPriority && cr.isDeny)
      ) {
        winner = cr.rule;
      }
    }
    return winner?.effect ?? 'not-applicable';
  } finally {
    if (hasObjectRef) {
      for (let i = 0; i < cacheValues.length; i++) {
        if (cacheEpoch[i] === epoch) {
          cacheValues[i] = undefined;
        }
      }
    }
    plan.inUse = false;
  }
}

function resolvePath(path: CompiledPath, ctx: ABACContext): unknown {
  const rk = path.rootKind;
  if (rk === ROOT_ACTION) return ctx.action;
  if (rk === ROOT_INVALID) return undefined;

  const root =
    rk === ROOT_SUBJECT
      ? ctx.subject
      : rk === ROOT_RESOURCE
        ? ctx.resource
        : ctx.environment;

  if (root === null || root === undefined || typeof root !== 'object') {
    return undefined;
  }

  // Fast path: 2-segment path (`subject.attr`, `resource.attr`, `environment.attr`)
  if (path.singleKey !== undefined) {
    return Object.hasOwn(root, path.singleKey) ? root[path.singleKey] : undefined;
  }

  // Nested path with depth cap (FLATTEN_MAX_DEPTH) and ancestor cycle check.
  const segments = path.segments!;
  const maxSteps = segments.length - 1;
  const a0: object = root;
  let a1: object | undefined;
  let a2: object | undefined;
  let a3: object | undefined;
  let cur: Record<string, unknown> = root;

  for (let i = 0; i < maxSteps; i++) {
    const seg = segments[i];
    if (!Object.hasOwn(cur, seg)) {
      const suffix = path.suffixes![i];
      return Object.hasOwn(cur, suffix) ? cur[suffix] : undefined;
    }
    const next = cur[seg];
    if (
      i + 1 > FLATTEN_MAX_DEPTH ||
      next === null ||
      typeof next !== 'object' ||
      Array.isArray(next)
    ) {
      const suffix = path.suffixes![i];
      return Object.hasOwn(cur, suffix) ? cur[suffix] : undefined;
    }
    if (next === a0 || next === a1 || next === a2 || next === a3) {
      return undefined;
    }
    if (i === 0) a1 = next;
    else if (i === 1) a2 = next;
    else if (i === 2) a3 = next;
    cur = next as Record<string, unknown>;
  }

  const lastSeg = segments[maxSteps];
  return Object.hasOwn(cur, lastSeg) ? cur[lastSeg] : undefined;
}

function evalOpSlow(cc: CompiledCondition, left: unknown): boolean {
  const val = cc.value;

  switch (cc.opCode) {
    case OP_NEQ:
      return left !== val;
    case OP_IN:
      if (cc.isMalformed) {
        throw new ABACPolicyError(
          `Rule condition op 'in' requires an array value, got ${typeof val} for attribute '${cc.cond.attribute}'`,
        );
      }
      return cc.valueSet !== undefined
        ? cc.valueSet.has(left)
        : (val as unknown[]).includes(left);
    case OP_NOT_IN:
      if (cc.isMalformed) {
        throw new ABACPolicyError(
          `Rule condition op 'not-in' requires an array value, got ${typeof val} for attribute '${cc.cond.attribute}'`,
        );
      }
      return cc.valueSet !== undefined
        ? !cc.valueSet.has(left)
        : !(val as unknown[]).includes(left);
    case OP_CONTAINS:
      if (Array.isArray(left)) return left.includes(val);
      if (typeof left === 'string' && typeof val === 'string') {
        return left.includes(val);
      }
      return false;
    case OP_STARTS_WITH:
      return typeof left === 'string' && typeof val === 'string' && left.startsWith(val);
    case OP_LT:
      return typeof left === 'number' && typeof val === 'number' && left < val;
    case OP_LTE:
      return typeof left === 'number' && typeof val === 'number' && left <= val;
    case OP_GT:
      return typeof left === 'number' && typeof val === 'number' && left > val;
    case OP_GTE:
      return typeof left === 'number' && typeof val === 'number' && left >= val;
    case OP_PRESENT:
      return left !== undefined && left !== null;
    case OP_ABSENT:
      return left === undefined || left === null;
    default:
      return left === val;
  }
}
