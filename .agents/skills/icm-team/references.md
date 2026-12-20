# Foreground handoff

From the checkout root, pass one JSON object on stdin to
`node scripts/icm-team/cli.mjs plan`, then `review`, then `report`.
Use a trusted copy of the helper from the original base outside the writer's
checkout for all three calls if its code could change. The manager passes
data through stdin, never executable text or shell interpolation. Use UTF-8
JSON.stringify output (pretty printing is fine). The reader rejects duplicate
keys and alternate escape encodings. Keep packets under 32 KiB.

Illustrative Plan input for a synthetic task follows.

```json
{
  "brief": {
    "task": "example",
    "outcome": "A reader can find the local checks from the README.",
    "risk": "R0",
    "paths": ["README.md"],
    "criteria": [
      {"id": "find", "negative": false, "test": "Find each command in package.json."},
      {"id": "safe", "negative": true, "test": "No credential or production write is requested."}
    ]
  }
}
```

Use 1–40 exact paths and 2–12 uniquely named checks. For routine artifacts
use the exact paths `icm/01_plan/output/<task>-plan.md` and
`icm/03_verify/output/<task>-verification.md`. Only create new artifacts
for the active task. Never replace prior evidence. Supply concrete
observations, including regressions and security failures. Review uses
the same object with the returned `planId` as a sibling of `brief`.
The staged diff must contain only regular, non-executable files. Unstaged
or untracked work blocks the review. Sparse or hidden index entries and
unfinished merges or rebases stop the pilot. Ignored files are outside its view.
The snapshot covers the branch, base, brief, Git paths, modes and staged
blob IDs. Recompute it immediately before finalization. Inspect the actual
commit and PR head separately.

For report add `builder` (observed session ID) and `reviews` to the
review input. Example additional fields follow.

```json
{
  "builder": "build-1",
  "reviews": [{
    "role": "icm_verifier",
    "actor": "review-2",
    "snapshot": "<snapshot returned by review>",
    "results": [
      {"id": "find", "result": "PASS", "evidence": "Compared README checks to package.json scripts."},
      {"id": "safe", "result": "BLOCKED", "evidence": "Still need to inspect the linked guide."}
    ]
  }]
}
```

For R2/R3 append a distinct `icm_risk` review of every negative criterion.
Each result is PASS, FAIL or BLOCKED. Use a stable, unique local ID mapped
to the observed execution if native IDs contain unsupported characters.
Never invent a review or translate a missing measurement into a pass.
The example stops. Even EVIDENCE_COLLECTED means only that the supplied
records are consistent. IDs can be spoofed. This helper cannot check the
truth of a report, authenticate a principal, lock files, enforce budgets,
observe hosted status or grant permission. The manager owns these checks.
