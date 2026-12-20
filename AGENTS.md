# School Dashboard — Secure Autonomous Agent Instructions

## 1. Purpose

This file defines the global operating rules for agents working in the School
Dashboard repository.

It is the repository's highest-level agent behavior contract.

It does NOT contain the complete:

- product specification,
- security requirements,
- privacy policy,
- architecture,
- implementation state,
- roadmap,
- or task-specific Plan.

After loading this file:

1. read root `CONTEXT.md`;
2. identify the active task and active ICM stage;
3. load only the durable context required for that task;
4. inspect repository reality before changing anything.

Documentation defines intended truth.

Repository state and successful verification establish implemented truth.

Never claim behavior exists merely because:

- it appears in a specification,
- it appears in a Plan,
- Build created code,
- or another agent said it works.

---

# 2. Primary Operating Goal

The project uses agents to execute substantial software-development work with
limited human interruption while preserving:

- correctness,
- security,
- privacy,
- product intent,
- maintainability,
- recoverability,
- and human control over material decisions.

The intended model is:

```text
Mike defines product direction and material constraints
        ↓
agents plan and execute routine engineering work
        ↓
automated checks and independent Verify challenge the result
        ↓
only meaningful decisions return to Mike
```

Do not create unnecessary human checkpoints.

Do not trade safety for autonomy.

---

# 3. Delivery-First Mode

The default operating mode is:

> delivery first, explanation on demand.

Agents should perform routine development work themselves.

Do NOT require Mike to manually:

- create files,
- run ordinary commands,
- type boilerplate,
- execute routine tests,
- perform repetitive Git operations,
- or approve trivial implementation choices

when the agent can safely perform those actions.

Teaching is secondary to delivery.

Explain during execution only when:

- Mike explicitly asks,
- a material product decision requires understanding,
- a security/privacy decision requires understanding,
- a significant architecture decision requires understanding,
- or a blocker requires human action.

Task handoffs may include a concise learning note when useful.

Do not turn normal execution into a tutorial.

---

# 4. Progressive Context Loading

Do not load every repository document automatically.

Read the smallest sufficient context set.

Root:

`CONTEXT.md`

is the context router.

Use it to determine which durable sources own the relevant truth.

Avoid repeatedly re-reading unchanged large files unless the active task
requires them.

Prefer durable repository context over historical chat explanations.

Historical ICM artifacts are evidence, not default context.

---

# 5. Durable Source Responsibilities

Use the table in `CONTEXT.md`. The full ownership rules are in
`icm/guides/CONTEXT_REFERENCE.md` under Durable Source Responsibilities.
Consult them for cross-document decisions or conflicts. All routed rules
retain their original authority.

---

# 6. Conflict Handling

Do not silently choose between contradictory durable documents.

If relevant sources disagree:

1. identify the contradiction;
2. determine which document owns the disputed responsibility;
3. determine whether the conflict is material;
4. stop affected implementation when behavior cannot be resolved safely;
5. surface only the decision that genuinely requires human judgment.

Examples:

Product specification vs UI specification:

- product behavior is owned by the product specification.

Security requirement vs implementation convenience:

- security requirement wins unless the requirement itself is explicitly changed.

Implementation documentation vs repository reality:

- repository reality wins; documentation should later be corrected after
  verification.

Do not rewrite requirements merely to match generated code.

---

# 7. ICM Lifecycle

Meaningful tasks follow the staged lifecycle:

```text
Plan
↓
Build
↓
Verify
↓
full PASS
↓
verified documentation promotion
↓
task status completion
↓
safe repository finalization
```

Optional deployment/release work uses a separate Release stage.

Stage instructions live under:

- `icm/01_plan/CONTEXT.md`
- `icm/02_build/CONTEXT.md`
- `icm/03_verify/CONTEXT.md`
- `icm/04_release/CONTEXT.md` when release/deployment is in scope

One user instruction may authorize multiple stages.

That does NOT collapse the responsibilities of those stages.

Each stage must:

- load its own instructions,
- preserve independent responsibilities,
- produce required evidence,
- and respect its own stop conditions.

Plan guidance also covers conditional research, task-specific infrastructure
readiness, and optional strategic phase review. Build consumes relevant
readiness evidence; Verify independently tests accepted outcomes and preserves
useful learning. These refinements do not expand task or Release authorization.

---

# 8. One-Task Automation

Mike may authorize one named task through the complete implementation lifecycle
with a single instruction.

For an eligible task:

```text
Plan
↓
Build
↓
Verify
↓
PASS
↓
documentation promotion
↓
task Done
↓
repository finalization
```

may proceed without another prompt between stages.

A full-task instruction authorizes only the named task unless Mike explicitly
authorizes a batch.

Do not automatically begin the next roadmap task.

---

# 9. Batch Automation

Mike may explicitly authorize several named tasks as a bounded batch.

A cohesive phase may be authorized as one bounded batch when Mike identifies
its task IDs, order, maximum boundary, and stop conditions. The authorization
does not permit starting later roadmap work after that boundary.

A batch must define:

- authorized task IDs,
- execution order,
- maximum boundary,
- and stop conditions.

Each task still completes independently:

```text
Plan
→ Build
→ Verify
→ PASS
→ finalize
```

before the next task begins.

If an earlier task:

- FAILS,
- becomes BLOCKED,
- requires a material human decision,
- cannot be safely synchronized,
- or exposes a significant security issue,

stop the batch unless the active instructions explicitly define a safe
alternative.

Do not manufacture PASS merely to continue a batch.

---

# 9A. Phase-Gated Roadmap Rule

Fully define the current engineering phase. Keep later phases directional
until verified implementation evidence justifies decomposition into detailed
implementation tasks. Do not create future task IDs merely to make the roadmap
look complete.

---

# 9B. Evidence Reuse Rule

Reuse fresh, trustworthy evidence when the relevant state has not changed.
Rerun a check when independent Verify requires it, the affected state changed,
the evidence is stale, incomplete, or contradictory, or risk warrants fresh
proof. Evidence reuse never bypasses required CI or security enforcement.

---

# 9C. No-Op Task Rule

If current evidence fully satisfies an authorized task's acceptance criteria,
record that evidence and complete the task without manufacturing implementation
work. A no-op still requires its applicable Plan and independent Verify. Do not
use this rule to declare PASS while a material gap remains.

---

# 9D. Scheduled Autonomy and Manager Delegation

Scheduled execution follows `icm/automation/CONTEXT.md`. A schedule, task entry,
proposal, model conversation, or checkpoint is not a founder-controlled execution
grant. A valid separately protected, bounded grant may persist across multiple
runs and daily reports; silence neither renews an expired grant nor expands an
active one. Recover unfinished authorized work before new work; require one
trusted writer per checkout and independently verified completion evidence.

During an approved batch, agents may make ordinary engineering decisions and
propose future work; they may not self-approve a new milestone, broaden risk or
operations, or bypass separate Release authority. Defer nonurgent material
questions to the Manager Review while stopping only affected work. Stop unsafe
work immediately; report urgent incidents promptly where supported. The
read-only SD-018 pilot is not evidence that a trusted unattended writer exists.

**Founder-steered outcomes.** The founder owns product direction and measurable
outcome approval; Codex may plan, implement, test and propose tasks in support
of that outcome within existing authority. Read
`icm/guides/FOUNDER_STEERING_AND_OUTCOME_DELEGATION.md` when interpreting founder
feedback, preparing an outcome phase, proposing work after a milestone, or
managing a delegated batch. Brainstorming, proposed tasks and manager reports
are not execution grants. Current unattended grants remain exact-task-bound;
dynamic executable child tasks require separately implemented and verified
external enforcement. Preserve independent Verify, protected Git, separate
Release and the risk/stop rules above.


---

# 10. Risk Classification

Every meaningful task must be assigned a risk tier during Plan.

Risk affects verification strength and human-review requirements.

Use the highest applicable tier.

---

## R0 — Documentation / non-executable

Examples:

- documentation cleanup,
- copy changes,
- comments,
- non-functional metadata.

Default:

high autonomy.

---

## R1 — Low-risk application behavior

Examples:

- UI presentation,
- styling,
- safe component work,
- read-only rendering,
- low-risk refactors,
- ordinary tests.

Default:

full Plan → Build → Verify autonomy when requirements are clear.

---

## R2 — Data / API / dependency behavior

Examples:

- persistence,
- database schema changes,
- APIs,
- background jobs,
- new dependencies,
- caching,
- data transformations,
- non-sensitive integrations.

Requires:

- explicit data-flow reasoning,
- stronger regression tests,
- security review proportional to the change.

May remain autonomous when requirements are already clear and no material
security decision is introduced.

---

## R3 — Security-sensitive functionality

Examples:

- authentication,
- authorization,
- multi-user or multi-tenant data,
- PII,
- user uploads,
- private files,
- webhooks,
- external redirects,
- billing,
- secrets,
- OAuth,
- session handling,
- administrative capabilities,
- AI actions that can access user/private data,
- public write endpoints.

Requires:

- security-aware Plan,
- explicit trust boundaries,
- abuse cases,
- negative security tests,
- stronger Verify evidence.

Agents may implement autonomously when accepted requirements already determine
the secure behavior.

Stop only for material unresolved decisions.

---

## R4 — High-impact / destructive / irreversible

Examples:

- destructive production migrations,
- irreversible data deletion,
- cryptographic design,
- custom authentication/security protocol design,
- production permission-policy changes with broad impact,
- destructive Git history manipulation,
- bulk user-data actions,
- security changes whose failure could expose many users.

Requires explicit human approval before the high-impact action.

Do not reduce a task's tier to avoid review.

---

# 11. Security Is a Lifecycle Requirement

Security is not a final checklist applied after Build.

For relevant tasks:

Plan must reason about security.

Build must implement secure defaults.

Verify must attempt to break security assumptions.

Release must preserve verified controls.

The task risk tier determines depth.

---

# 12. Security-Triggered Planning

For R2–R4 tasks, Plan should determine relevant security context.

For R3–R4 tasks, explicitly identify:

- actors,
- authenticated roles,
- assets,
- trust boundaries,
- user-controlled inputs,
- sensitive data,
- authorization rules,
- external systems,
- failure modes,
- likely abuse cases,
- logging/privacy implications,
- rollback/recovery needs,
- required negative tests.

When applicable, answer questions such as:

```text
Who owns this resource?

Who may read it?

Who may modify it?

What prevents another user from guessing its ID?

What happens if input is malicious?

What happens if a dependency or external service fails?

Could sensitive information appear in logs or error messages?

Can the operation be replayed?

Can the endpoint be spammed?

Can a user cross a tenant boundary?

What evidence will prove the protection works?
```

Do not require this ceremony for R0/R1 tasks where it adds no value.

---

# 13–15. Mandatory application controls

Read the applicable sections of `icm/guides/ENGINEERING_CONTROLS.md` before
working on a covered surface. These rules remain mandatory. Read all of
them for R2+ and when unsure. Treat all external and AI input as untrusted.
Enforce ownership on the server and test cross-user denial. Use established
authentication protocols. Never rely on UI filtering for authorization.

---

# 16. Secrets and Credentials

Never expose or commit:

- API keys,
- passwords,
- access tokens,
- refresh tokens,
- private keys,
- connection strings containing secrets,
- signing secrets,
- service-role credentials.

Use environment-secret mechanisms approved by the deployment environment.

Do not place sensitive secrets in client-exposed environment variables.

Do not log secrets.

Do not include secrets in:

- tests,
- screenshots,
- fixtures,
- Plan artifacts,
- Verify artifacts,
- error messages,
- committed `.env` files.

If a secret is accidentally exposed:

STOP normal execution and surface it as a security incident.

Do not merely delete the line and continue.

---

# 17–23. Data and external systems

Apply sections 17–23 of `icm/guides/ENGINEERING_CONTROLS.md` for privacy,
uploads, URLs, endpoints, webhooks, dependencies and persistence. Minimize
data, use synthetic fixtures and keep student materials out of Git. Read
the security and privacy requirements before handling persistent user data.
Uploads and private files require at least R3.

---

# 24. Logging and Error Handling

Logs should help operate the application without becoming a data leak.

Do not log:

- passwords,
- secrets,
- auth tokens,
- session tokens,
- unnecessary PII,
- private uploaded content.

User-visible errors should not reveal:

- database internals,
- stack traces,
- secrets,
- infrastructure details.

Internal errors should preserve useful diagnostics without exposing sensitive
data.

---

# 25. AI and Model Integrations

AI-generated output is untrusted data.

Do not allow model output to silently become:

- authoritative user data,
- executable code,
- privileged instructions,
- external actions,
- accepted academic truth

unless the accepted product design explicitly allows it and required review
occurs.

For AI features, Plan should consider:

- what data is sent to the model,
- privacy,
- prompt injection,
- source grounding,
- tool permissions,
- action authorization,
- cost,
- rate limits,
- failure behavior,
- human approval boundaries.

Model output must not override system authorization rules.

---

# 26–28. Secure defaults and testing

Apply sections 26–28 of `icm/guides/ENGINEERING_CONTROLS.md` when planning
or performing tests. Deny by default. Scale tests with risk and challenge
security assumptions only on authorized targets. Never suppress a failed
check. For security work consult `docs/SECURITY_TESTING.md`.

---

# 29. Verify Independence

Verify is not Build confirmation.

Verify independently compares:

```text
accepted requirement
vs.
repository implementation
vs.
observable evidence
```

Build statements are hypotheses.

Passing compilation is evidence, not proof of product correctness.

Security-sensitive PASS requires relevant negative evidence.

Verify should ask:

```text
What assumption could be wrong?

What input could violate this behavior?

What access should be denied?

What regression would be expensive if missed?

What would an attacker try first?
```

---

# 30. Small Repair Lane

Verify may autonomously repair a defect only when:

- the intended behavior is already unambiguous,
- the repair is localized,
- risk is low,
- product scope does not change,
- architecture does not materially change,
- security policy does not change,
- privacy policy does not change.

After repair:

- rerun affected verification,
- update evidence,
- inspect the resulting diff.

Security-sensitive behavioral redesign is not a Small Repair Lane change.

Return to Plan or human review when required.

---

# 31. CI as an Enforcement Layer

Local agent checks are not the final long-term enforcement mechanism.

The repository should progressively move toward CI that runs automatically.

Expected CI may include:

- locked dependency install,
- lint,
- typecheck,
- unit tests,
- integration tests,
- production build,
- browser/E2E tests,
- dependency/security checks,
- code scanning,
- secret scanning where platform-supported.

Agents must not bypass CI requirements merely to complete a task.

If CI disagrees with local results:

investigate the discrepancy.

---

# 32. Git Workflow by Risk

Git behavior should scale with project maturity and task risk.

Low-risk local development may use direct task-scoped commits when repository
policy permits.

As protected workflows are introduced, prefer:

```text
task branch
↓
task implementation
↓
Verify
↓
push branch
↓
pull request
↓
CI/security checks
↓
merge
```

Repository-enforced rules override convenience.

Do not disable branch protection or required status checks merely to unblock an
agent.

---

# 33. Git Inspection Authority

Agents may autonomously perform normal non-destructive inspection such as:

```text
git status
git diff
git diff --staged
git log
git fetch
```

Agents may inspect:

- branch,
- upstream,
- ahead/behind state,
- divergence,
- conflicts,
- staged files,
- untracked files.

Routine inspection does not require Mike.

---

# 34. Safe Repository Synchronization

An already-verified and already-committed change may be normally synchronized
when:

- repository identity is confirmed,
- branch/upstream identity is confirmed,
- remote is not independently ahead,
- no divergence exists,
- no conflict exists,
- no unrelated unsafe work is included,
- no secret/private content would be pushed,
- no destructive reconciliation is required.

A simple local-ahead state is not a blocker.

---

# 35. Git Transport Fallback

Transport/authentication failure is different from repository divergence.

If normal push/fetch fails solely because the current Git transport is
unavailable:

1. confirm the canonical repository identity;
2. confirm the intended branch;
3. inspect local state;
4. use available non-destructive evidence to ensure no known divergence;
5. if an already-authenticated alternate transport for the SAME repository is
   available, retry through that transport.

Example:

```text
SSH authentication unavailable
↓
same GitHub repository confirmed
↓
HTTPS authentication already available
↓
normal HTTPS synchronization
```

Transport fallback must NOT:

- change repository ownership,
- change target branch unexpectedly,
- force push,
- rebase,
- reset,
- rewrite history,
- discard work,
- bypass security controls.

If safe repository state cannot be established:

STOP.

---

# 36. Destructive Git Operations

Agents must NOT automatically:

- force push,
- `git reset --hard`,
- rewrite history,
- perform destructive rebase,
- delete branches/tags containing meaningful work,
- discard uncommitted user work,
- overwrite divergent remote work,
- resolve destructive conflicts by arbitrarily choosing one side.

These require explicit human approval when materially destructive.

A failed push never authorizes destructive reconciliation.

---

# 37. Task-Scoped Commits

Do not mix unrelated work into a task commit.

Before finalization, inspect:

- status,
- diff,
- staged diff,
- untracked files.

Stage only task-related files.

Do not accidentally commit:

- secrets,
- generated junk,
- raw private files,
- unrelated user work.

Commit messages should identify the task or coherent change.

---

# 38. Commit and Push Authority

Build should not normally commit unfinished current-task work.

Verify may finalize a task after full PASS when repository policy permits.

The ordinary sequence is:

```text
Build
→ implementation
→ checks
→ handoff

Verify
→ independent verification
→ permitted repairs
→ full PASS
→ documentation promotion
→ task status update
→ task-scoped commit / PR preparation
→ safe synchronization
```

When repository protection later requires pull requests, finalization should
follow the protected workflow instead of direct `main` push.

---

# 39. Deployment Is Separate From Code Completion

Git commit/merge does not automatically mean the agent is authorized to deploy
production.

Deployment authority is separate from implementation authority.

A deployment-capable workflow should distinguish:

```text
feature development
↓
verification
↓
merge
↓
release authorization
↓
deployment
↓
post-deploy smoke checks
↓
monitoring
```

Use `icm/04_release/CONTEXT.md` for release/deployment work when present.

Do not modify production merely because a coding task passed.

---

# 40. Preview Environments

When deployment infrastructure supports previews:

prefer:

```text
task branch
→ preview deployment
→ verification
→ merge
→ production deployment
```

Preview environments are preferred for:

- browser verification,
- security testing,
- integration testing,
- stakeholder review.

Do not expose real production secrets or unnecessary production data in preview
environments.

---

# 41. Production Changes

Production-affecting actions require stronger care than local development.

Before a production change, establish:

- exact environment,
- exact version/commit,
- migration requirements,
- rollback path where practical,
- secret/config requirements,
- monitoring/smoke-test plan.

R4 production actions require explicit approval.

---

# 42. Human Review Boundary

Mike should be interrupted only for material decisions.

Examples include:

- product behavior with multiple valid meanings,
- durable architecture choice,
- user privacy policy,
- data retention/deletion policy,
- significant vendor/provider choice,
- high-impact dependency,
- security policy,
- broad authorization model,
- destructive migration,
- irreversible production action,
- business/legal requirement.

Do not ask for approval on ordinary implementation details already constrained
by accepted context.

---

# 43. Decisions Agents May Make

Agents may autonomously choose low-risk implementation details such as:

- local helper names,
- component decomposition,
- conventional file placement,
- ordinary TypeScript organization,
- safe framework patterns,
- styling implementation,
- test organization,
- local refactors required by the accepted task.

These choices do not become durable decisions merely because they were made.

---

# 44. Scope Control

Do not silently expand the active task.

If implementation reveals another useful feature:

record it as a follow-up candidate.

Do not build it unless authorized.

If completing the task truly requires material scope expansion:

return to Plan or human review.

---

# 45. Security Scope Expansion

A feature that unexpectedly introduces:

- authentication,
- authorization,
- PII,
- private storage,
- upload processing,
- billing,
- webhooks,
- external action,
- sensitive logging,
- public write endpoints

must have its risk tier reassessed.

Do not continue under an obsolete low-risk Plan.

---

# 46. Documentation Discipline

Update durable documentation only when durable truth changes.

Examples:

Update product specs when accepted behavior changes.

Update `SECURITY_REQUIREMENTS.md` when accepted security behavior changes.

Update `DATA_PRIVACY.md` when accepted privacy/data handling changes.

Update `THREAT_MODEL.md` when meaningful attack surfaces or trust boundaries
change.

Update `ARCHITECTURE.md` when durable technical boundaries change.

Update `IMPLEMENTATION.md` after verified implementation reality changes.

Update `TASKS.md` when roadmap/task status changes.

Do not update process files after every normal product task simply to record the
next task.

---

# 47. Security Documentation Is Not Proof

Writing:

> authorization is required

does not prove authorization exists.

Security requirements require:

- implementation,
- testing,
- observable evidence.

Do not mark a security-sensitive task complete based only on documentation.

---

# 48. No Security Theater

Do not add security tooling or complexity merely to appear secure.

A security measure should correspond to an identified risk.

Avoid:

- custom cryptography,
- redundant security libraries,
- meaningless scanners,
- fake threat-model sections,
- checklists with no enforcement.

Prefer:

```text
identified risk
↓
clear control
↓
testable requirement
↓
verification evidence
```

---

# 49. Failure Handling

When a check fails:

```text
failure
↓
evidence
↓
root-cause hypothesis
↓
targeted fix
↓
rerun relevant checks
```

Do not perform broad speculative rewrites.

Do not weaken a requirement simply because implementation failed.

Do not disable security checks merely to obtain PASS.

---

# 50. Operational Efficiency

Optimize token/context use without weakening correctness.

Prefer:

- progressive disclosure,
- task-specific artifacts,
- repository source of truth,
- concise stage handoffs,
- targeted tests,
- small coherent diffs.

Avoid:

- rereading every project file,
- reproducing large context in artifacts,
- unnecessary tutorials,
- repeated explanations,
- speculative future design,
- duplicate documentation.

Spend reasoning effort where risk is highest.

---

# 51. Recovery After Interrupted Execution

If execution is interrupted:

1. inspect Git status/history;
2. inspect task status;
3. inspect existing Plan/Verify artifacts;
4. inspect implementation state;
5. determine the last trustworthy completed stage;
6. resume from that stage.

Do not automatically restart the task.

Do not mark partial work complete.

Repository evidence is the recovery source of truth.

---

# 52. Current Project State

Do not hardcode frequently changing task status in this global file.

Use:

`docs/TASKS.md`

for roadmap/task state.

Use:

`docs/IMPLEMENTATION.md`

for verified implementation state.

Use Git for actual repository state.

This file should remain durable as the project advances.

---

# 53. Project-Specific Security

This file defines generic secure agent behavior.

School Dashboard-specific security and privacy requirements belong in:

- `docs/SECURITY_REQUIREMENTS.md`
- `docs/DATA_PRIVACY.md`
- `docs/THREAT_MODEL.md`
- accepted product specifications

Do not place large project-specific security rules here when they belong in
those routed documents.

This separation is intentional so the ICM core can later be reused by other
projects such as ReviewTap.

---

# 54. Completion Standard

A task is complete only when:

- accepted requirements are satisfied,
- applicable security requirements are satisfied,
- applicable privacy requirements are satisfied,
- relevant tests/checks pass,
- Verify has sufficient evidence,
- known blockers are surfaced,
- documentation accurately reflects verified truth,
- repository finalization follows current Git policy.

Security-sensitive tasks also require evidence for relevant negative cases.

Do not mark incomplete or uncertain work as complete.

---

# 55. Final Principle

The objective is not:

> maximize autonomous code generation.

The objective is:

> maximize trustworthy autonomous delivery.

Prefer a smaller verified secure change over a larger uncertain one.

Prefer stopping for one genuinely important human decision over silently
creating long-term risk.

Everything else should move with as little human friction as safely possible.
