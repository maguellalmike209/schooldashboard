# Managing the foreground ICM team

**Decision to test** — Can a founder describe one result, leave routine engineering to Codex and get credible evidence back with fewer interruptions? Use a trusted project session with the repository's explicit [team skill](../../.agents/skills/icm-team/SKILL.md). There is no background service. The current Plan, Build, Verify and Release contracts still apply.

## Give the manager an outcome

For example, the following is illustrative and grants no work.

> $icm-team Use separate agents for this one foreground task. Make the Today empty state understandable to a student who has no scheduled work. Preserve assignment dates and ordering. Use only synthetic examples. Prove both empty and populated cases. Stop if this needs stored student data, a new dependency, or a product decision. One repair maximum. Bring me the evidence and a recommendation before integration. No deployment.

The manager translates business boundaries into concrete files and testable criteria. If work is tightly coupled or trivial, keep the ordinary ICM path unless explicit delegation was requested. Never dilute independent Verify to hit a token target.

| Who | Owns | Escalates |
| --- | --- | --- |
| Founder | Student problem, acceptable tradeoffs, budget, manual integration for this pilot, separate Release | Changes to direction, risk, spend or privacy |
| Parent manager | Scope, Plan, original acceptance, dispatch, reconciliation, written evidence | Ambiguity or unavailable proof |
| Sole builder | Scoped implementation and local checks | Unplanned work or changed risk |
| Fresh verifier | User outcome, failure cases, regressions on the same staged change | Defects or incomplete proof |
| Additional R2/R3 reviewer | Independent assessment of sensitive boundaries and negative tests | Data, security, rollback or control gaps |

Do not make the founder choose filenames, run test commands or validate model transcripts. Present a short decision such as the following example.

> **Hold integration.** The empty state worked locally. The populated list changed order in one fixture. No deployment occurred. One repair remains within the approved scope. I recommend fixing the ordering and rerunning both cases. No founder action needed yet.

## Operating limits

- Start with one task, one checkout, one writer and up to two independent readers. Never let a reviewer silently repair the diff it is reviewing. Reconcile interrupted work before dispatch. Use the [helper contract](../../.agents/skills/icm-team/references.md) to check the staged change.
- The manager holds the initial brief, checks actual identities and inspects every evidence reference. No local report proves identity, verify execution, CI, approval or integration. Agents inherit parent permissions. A role file cannot isolate a hostile writer. Stop when the task requires a stronger boundary than the actual host provides.
- Keep the common instructions stable. Pass source references, exact acceptance and changed files. Avoid forwarding transcripts, raw test logs and student content. Use ordinary code for bookkeeping. Choose a cheaper model only after it meets the same acceptance and defect thresholds on similar work.
- Before manual integration check the final commit, independent technical review, effective GitHub rules and required hosted checks. A different head needs fresh review. No new standing grant, scheduled writes, automatic merge, production use or delivery promise follows from this pilot.

## Decide whether to scale

Run an initial paired comparison on ten comparable, previously solved tasks in isolated checkouts. Replay the same starting commits and acceptance under the current workflow and the team workflow. Alternate order, hold the model and test environment fixed, and keep the reference solution hidden. Use a fresh evaluator and include failures in the denominator.

Record task and risk, outcome verified, escaped defects, reviewer interventions, human minutes, elapsed time, attempts, total input, cached input, output and measured cost across **all** agents. Missing data stays unknown. Cached input is a subset of input. Track cost per independently accepted outcome, median time, and owner minutes per accepted outcome. If no task passes, report zero accepted and no finite cost per success.

Proposed first gate: zero safety regressions, no reduction in acceptance, no increase in cost per accepted outcome and at least 20% lower median human review time. Ten pairs give a directional signal only. Repeat on a larger mix before increasing concurrency. Start separate tasks in separate workspaces only with explicit batch permission and verified isolation. Continue one writer per checkout. Require real host identity, denial, budget, revocation, crash recovery and publisher evidence before considering any unattended pilot. No throughput multiplier has been established.

## Engineering precedents

- [OpenAI on harness engineering](https://openai.com/index/harness-engineering/) motivates a small entry point, routed sources and automated checks for drift.
- [Codex project instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md) and [subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) explain the discovery budget and the shared permission boundary.
- [Stripe's Minions](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents) and [implementation notes](https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2) combine a human-reviewed result with fixed checks and bounded repair.
- [Anthropic's research workflow](https://www.anthropic.com/research/multi-agent-research-system) illustrates the extra token cost of delegation. Its research workload is a caution when planning a coding benchmark.
