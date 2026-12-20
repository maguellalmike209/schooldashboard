# School Dashboard — Context Router

## 1. Purpose

This file routes agents to the smallest sufficient set of repository context
for the active task.

It answers:

> What information does this task actually need?

It does NOT define:

- global agent behavior,
- detailed Plan procedure,
- detailed Build procedure,
- detailed Verify procedure,
- detailed Release procedure,
- full product requirements,
- full security policy,
- full privacy policy,
- full architecture,
- or current implementation state.

Those responsibilities belong to other documents.

The goal is:

> load enough context to work correctly and securely without loading the entire
> repository for every task.

---

# 2. Core Operating Flow

Agents should normally load context in this order:

```text
AGENTS.md
↓
CONTEXT.md
↓
authorized task
↓
active ICM stage
↓
risk-relevant durable documents
↓
relevant repository implementation
↓
task artifact when needed
```

Use progressive disclosure.

Do not load every document merely because it exists.

Do not load every historical Plan or Verify artifact.

Context should expand with task risk and complexity.

---

# 3. Global Agent Rules

Global behavior is defined by:

`AGENTS.md`

Read it before this router.

It owns cross-project engineering behavior such as:

- autonomy,
- risk classification,
- secure development,
- Git safety,
- task scope,
- human-review boundaries,
- deployment separation,
- recovery,
- efficiency.

Do not duplicate those rules here.

---

# 4. Execution Authorization

For scheduled or unattended cross-invocation execution, load
`icm/automation/CONTEXT.md` for bounded external authority, cross-run recovery,
exclusive execution, and the daily Manager Review. The read-only pilot has no
trusted write gate. The automation contract supplements, but does not replace,
Plan → Build → independent Verify → optional authorized Release.

A manually started, continuous foreground Codex session performing an explicitly
authorized bounded batch follows `AGENTS.md` sections 8–9 and the existing stage
contracts. It does not require an external scheduled-runner grant merely because
the batch contains multiple tasks or is manager-delegated. If a later scheduled
invocation is expected to resume writing, that distinct unattended invocation
must satisfy the externally enforced grant and runtime safety requirements.

Context is not authorization.

A task appearing in:

- `docs/TASKS.md`,
- `docs/PRODUCT_VISION.md`,
- `docs/ARCHITECTURE.md`,
- a future roadmap,
- or an old Plan

does not authorize execution.

For a foreground session, execution authority comes from Mike's current
explicit instruction. For unattended scheduled repository writes, a separate
Mike-controlled, externally validated grant is required; the agent cannot
convert an old prompt, task list, or Manager Review into such a grant.

For an authorized task that raises customer, market, pricing, finance, legal,
tax, IP, accessibility, subscription, real-user pilot, production-operations,
or launch questions, use `icm/guides/PRODUCT_AND_BUSINESS_ASSURANCE.md` as a
conditional Plan research procedure and `docs/PRODUCT_READINESS.md` for
SchoolDashboard-specific evidence. Research does not authorize work or Release.

For founder brainstorming, product steering, approved outcome planning,
delegated task decomposition, or phase transition recommendations, load
`icm/guides/FOUNDER_STEERING_AND_OUTCOME_DELEGATION.md`. It owns the
communication/outcome procedure; `icm/automation/CONTEXT.md` still owns the
distinct **unattended execution authority**. Current runtime requires exact
accepted task IDs and digests. Neither an approved product direction nor an
agent-generated child task creates a scheduled write grant. Use
`icm/guides/PRODUCT_AND_BUSINESS_ASSURANCE.md` only when its lifecycle triggers
are applicable.

For ChatGPT-assisted product strategy, interpretation of a Daily Manager Review,
or preparation of an engineering handoff, load
`icm/guides/PRODUCT_DIRECTOR_COLLABORATION.md`. It guides collaboration and
does not add execution authority or another ICM stage.

An instruction may authorize:

- analysis only,
- planning only,
- one ICM stage,
- one complete task lifecycle,
- one bounded batch,
- release/deployment.

Do not infer broader authority.

---

# 5. Choose the smallest sufficient context

The detailed routing rules still apply. Read the relevant sections of
`icm/guides/CONTEXT_REFERENCE.md` using the section numbers below. Load
only the active stage and sources that own the decision. Historical evidence
is for recovery, regression or audit. Check Git and source for current facts.

| Need | Load | Reference |
| --- | --- | --- |
| Stage | `icm/01_plan/CONTEXT.md`, `icm/02_build/CONTEXT.md`, `icm/03_verify/CONTEXT.md` or separately authorized `icm/04_release/CONTEXT.md` | 5–6, 24 |
| Product or UI | Relevant `docs/` files such as `PRODUCT_VISION.md`, current spec, `UI_SPEC.md`, `MOCK_DATA_SPEC.md` | 7 |
| Architecture, state or sequencing | Relevant `docs/ARCHITECTURE.md`, `docs/IMPLEMENTATION.md`, `docs/TASKS.md`, `docs/DECISIONS.md` | 8–9 |
| Security, privacy or new trust boundary | `icm/guides/ENGINEERING_CONTROLS.md`, relevant `docs/SECURITY_REQUIREMENTS.md`, `docs/DATA_PRIVACY.md`, `docs/THREAT_MODEL.md` and `docs/SECURITY_TESTING.md` | 10–20, 27–29 |
| Git, artifacts, interruption, environment or research | Actual checkout, active evidence and relevant external sources | 21–26 |
| Unclear ownership, conflicting sources, context budget or legacy transitions | Durable Source Responsibilities and routing examples | 30–39 |

For R2+ read the applicable architecture and security requirements. For
R3+ include privacy, threat model, accepted decisions and negative testing.
Escalate risk when the boundary changes. For R4 obtain explicit approval
before high-impact actions. Keep real user data and raw course materials
out of routine context. A missing material policy is a reason to stop the
affected path and surface the decision.

## Optional foreground team

For an explicit `$icm-team` request, use
`.agents/skills/icm-team/SKILL.md` with the current stage contracts. Keep
the manager responsible for scope and evidence. This changes no scheduled
authority, protected Git requirement or Release boundary.
