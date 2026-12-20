# Foreground team pilot verification

## Manager summary

**Local pilot scope — PASS. Repository integration — BLOCKED.** The team found and repaired a real worktree incompatibility and rejected two unsafe handoffs during review. No user-facing product change, scheduled work, integration or Release is claimed.

Base `f73bda805e5ab29374a4fb8f97e493955ea37fec`, Node 24, Linux. This record covers the local proposed changes. The final fingerprint belongs in the separate review receipt to avoid a self-referential hash.

## Routing and dispatch

- Reconstructed the old sections from the base commit. All 98 top-level sections across the two original files were present in the new roots or their explicitly routed references after whitespace and separator normalization. Root AGENTS is 28,079 bytes with LF and 29,382 with CRLF. The two starting files total 34,401 bytes, down from 62,464.
- Counting each full UTF-8 file separately with the o200k_base tokenizer gave 7,016 + 5,299 before and 5,492 + 1,384 after. This excludes stage guidance, moved controls, agent prompts, evidence and retries. The old root exceeded the default discovery cap. These are document counts, not observed billed usage.
- Codex CLI 0.172.0-alpha.2 returned the enabled project skill through skills/list. TOML and YAML parsed. A separate nested CLI prompt diagnostic could not start the sandbox helper in this container. The pilot used live delegated sessions with scoped instructions. Automatic selection of each custom role on the founder's machine is unverified.
- A temporary merge calculation against #30 at e1b2c6b preserved both sets of edits. The M5 pinned legacy manifest and line inventory in the separate stack must be re-audited before future adoption. The current routing changes do not install the shadow engine.

## Failure and repair

The first independent functional and risk reviews both rejected the initial snapshot. Duplicate JSON keys could conceal a failure, and hidden index flags could make the staged and tested work differ silently. The revised helper checks JSON round trips and rejects hidden index flags. It also blocks unfinished Git operations and changes to existing stage evidence. Exact new task notes no longer inflate the work's risk tier. Regression tests reproduce these conditions. The helper remains advisory and requires an honest manager, a trusted Git environment and externally observed execution identity. Manual review and protected checks still apply.

## Local evidence

- `npm test` passed 27 Vitest cases including 14 team tests and 67 existing automation tests. `npm run lint`, `npm run typecheck`, `npm run build`, audit-policy fixtures, client-bundle scan and staged whitespace checks passed. Four primary-view browser tests passed with temporary Chromium 153 and a local executable-path override. No application dependency or CI setting changed.
- Separate worktree repair in [#53](https://github.com/maguellalmike209/schooldashboard/pull/53) preserved the original HEAD-byte assertion. On #27, 58 shadow and 67 legacy cases passed. On #29, the linked checkout moved from 142/143 to 143/143. The regular clone stayed 143/143. Changing the expected HEAD bytes in a disposable negative control failed the assertion. All 16 #30 governance fixtures passed separately.
- SD-018 still reported no authorized work. No self-issued grant or scheduled task was used. No live database, authenticated browser flow, installed-host isolation, cost improvement, effective branch approval count or final hosted CI result is certified by this record.

## Independent integration blocker

The live `npm run audit:ci` failed. The npm audit summary reported 12 affected packages (3 critical, 1 high and 8 moderate). The package manifest, lockfile and audit policy are identical to the base. This result predates any change to those inputs and cannot be waived by a workflow pilot. No dependencies or exceptions were changed here. Keep this proposal in draft until dependency remediation, review of the final commit and fresh hosted verification succeed. Recheck all candidate changes after the base moves.
