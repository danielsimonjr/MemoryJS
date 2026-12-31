[MemoryJS Reference](../../index.md) / security

# security

<!-- BEGIN GENERATED (api-docs-gen) -->

21 public exports in category **security**.

| Export | Kind | Description |
| --- | --- | --- |
| [`ABACCondition`](ABACCondition.md) | interface | A single rule condition. `attribute` is a dotted path (e.g. `subject.clearance` or `resource.tags`) into the `ABACContext`. |
| [`ABACContext`](ABACContext.md) | interface | All evaluation context flattened into one object. |
| [`ABACDecision`](ABACDecision.md) | type | Outcome of a policy evaluation. |
| [`ABACEffect`](ABACEffect.md) | type | Effect a rule produces when its conditions match. |
| [`ABACOp`](ABACOp.md) | type | Comparison operators understood by rule conditions. |
| [`ABACPolicy`](ABACPolicy.md) | class | Attribute-based policy engine. Evaluates rules against an `ABACContext` and returns `permit` / `deny` / `not-applicable`. |
| [`ABACRule`](ABACRule.md) | interface | An attribute-based access rule. |
| [`APIKeyStore`](APIKeyStore.md) | class | In-memory API-key store with constant-time validation. Persisting the underlying records is the caller's responsibility — `serialize` / `loa |
| [`APIKeyStoreOptions`](APIKeyStoreOptions.md) | interface | Constructor options for {@link APIKeyStore}. |
| [`APIKeyValidationResult`](APIKeyValidationResult.md) | interface | Result of a `validate()` call. |
| [`DEFAULT_PII_PATTERNS`](DEFAULT_PII_PATTERNS.md) | const | Default pattern bank. ASCII-only, conservative — false positives are preferred over false negatives for PII. Callers exporting to a regulate |
| [`IssueOptions`](IssueOptions.md) | interface | Options for {@link APIKeyStore.issue}. |
| [`IssueResult`](IssueResult.md) | interface | Result of {@link APIKeyStore.issue}. |
| [`KeyRecord`](KeyRecord.md) | interface | Internal representation of a stored key. |
| [`PiiPattern`](PiiPattern.md) | interface | Single redaction rule. |
| [`PiiRedactor`](PiiRedactor.md) | class | Replaces personally identifiable information in text with placeholder tokens. |
| [`PiiRedactorOptions`](PiiRedactorOptions.md) | interface | Options that select the pattern bank for a `PiiRedactor`. |
| [`RedactionResult`](RedactionResult.md) | interface | Result returned by `redactWithStats`. |
| [`RedactionStats`](RedactionStats.md) | interface | Per-call redaction stats. |
| [`RowLevelFilter`](RowLevelFilter.md) | class | Composable row-level filter. Predicates are AND-ed together so stacking `byTenant` + `byClassificationCap` produces the strictest union. |
| [`RowPredicate`](RowPredicate.md) | type | A predicate that decides whether `subject` may see `row`. |

<!-- END GENERATED -->
