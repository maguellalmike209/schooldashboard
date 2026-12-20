import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const cli = resolve("scripts/icm-team/cli.mjs");
const read = (path: string) => readFileSync(path, "utf8").replaceAll("\r\n", "\n");
const brief = {
  task: "demo", outcome: "Readers can run the checks", risk: "R1", paths: ["README.md"],
  criteria: [
    { id: "find", negative: false, test: "Commands match scripts" },
    { id: "safe", negative: true, test: "No private data is required" },
  ],
};
const results = brief.criteria.map(({ id }) => ({ id, result: "PASS", evidence: "fixture comparison" }));

it("keeps recovery and completion in the auto-loaded budget, even on Windows", () => {
  const root = read("AGENTS.md");
  expect(Buffer.byteLength(root.replaceAll("\n", "\r\n"))).toBeLessThan(32768);
  expect(root).toContain("51. Recovery After Interrupted Execution");
  expect(root).toContain("54. Completion Standard");
  expect(root).toContain("icm/guides/ENGINEERING_CONTROLS.md");
  expect(read("icm/guides/ENGINEERING_CONTROLS.md")).toContain("Multi-User and Tenant Isolation");
  expect(read("CONTEXT.md")).toContain("icm/guides/CONTEXT_REFERENCE.md");
  expect(read("icm/guides/CONTEXT_REFERENCE.md")).toContain("Security Escalation");
});

it("keeps team invocation explicit and the expected role files present", () => {
  const skill = ".agents/skills/icm-team";
  expect(read(skill + "/agents/openai.yaml")).toContain("allow_implicit_invocation: false");
  for (const role of ["icm_builder", "icm_verifier", "icm_risk"]) {
    expect(read(skill + "/SKILL.md")).toContain(role);
    expect(read(".codex/agents/" + role + ".toml")).toContain('name = "' + role + '"');
  }
});

describe("foreground handoff on disposable Git state", () => {
  let cwd: string;
  const git = (...args: string[]) => execFileSync("git", args, { cwd, encoding: "utf8" });
  const call = (mode: string, input: unknown, ok = true) => {
    const run = spawnSync(process.execPath, [cli, mode], { cwd, encoding: "utf8",
      input: typeof input === "string" ? input : JSON.stringify(input) });
    expect(run.status, run.stdout + run.stderr).toBe(ok ? 0 : 1);
    const packet = JSON.parse(run.stdout);
    expect(packet).toMatchObject({ advisory: true, authority: "NONE", integration: "UNVERIFIED", release: "UNAUTHORIZED" });
    if (!ok) expect(packet.state).toBe("STOP");
    return packet;
  };
  function stage(path = "README.md", value = "new\n") {
    writeFileSync(join(cwd, path), value);
    git("add", "--", path);
  }
  function build(risk = "R1") {
    const proposal = { ...brief, risk };
    const { planId } = call("plan", { brief: proposal });
    const planned = { brief: proposal, planId };
    stage();
    const { snapshot } = call("review", planned);
    const verifier = { actor: "reader-1", role: "icm_verifier", snapshot, results };
    const security = { actor: "reader-2", role: "icm_risk", snapshot, results: results.slice(1) };
    return { planned, verifier, security, report: { ...planned, builder: "writer", reviews: [verifier] } };
  }
  beforeEach(() => {
    cwd = mkdtempSync(join(tmpdir(), "icm-team-"));
    git("init", "-q", "-b", "pilot");
    git("config", "core.autocrlf", "false");
    stage("README.md", "old\n");
    git("-c", "user.email=test@example.invalid", "-c", "user.name=Fixture",
      "-c", "commit.gpgsign=false", "commit", "-qm", "base");
  });
  afterEach(() => rmSync(cwd, { recursive: true, force: true }));

  it("collects advisory evidence without changing the index, history or files", () => {
    const { report } = build();
    const state = () => [git("rev-parse", "HEAD"), git("status", "--porcelain"), git("diff", "--cached")];
    const before = state();
    expect(call("report", report)).toMatchObject({ state: "EVIDENCE_COLLECTED", checks: 2 });
    expect(state()).toEqual(before);
  });

  it("requires a second independent reviewer for R2 and R3", () => {
    const { report, security } = build("R3");
    call("report", report, false);
    report.reviews.push(security);
    expect(call("report", report).checks).toBe(3);
    security.actor = "READER-1";
    call("report", report, false);
  });

  it("rejects missing, duplicated, stale or builder-authored evidence", () => {
    const { report, verifier } = build();
    for (const change of [{ actor: "writer" }, { snapshot: "stale" }, { results: [] },
      { results: [results[0], results[0]] }, { results: [results[0], { ...results[1], evidence: " " }] }]) {
      call("report", { ...report, reviews: [{ ...verifier, ...change }] }, false);
    }
  });

  it("blocks a failure or an unknown and never echoes untrusted evidence", () => {
    const { report, verifier } = build("R2");
    const security = { ...verifier, role: "icm_risk", actor: "other", results: results.slice(1) };
    for (const result of ["FAIL", "BLOCKED", "FAKE"]) {
      security.results = [{ id: "safe", result, evidence: "injected-text" }];
      const out = call("report", { ...report, reviews: [verifier, security] }, false);
      expect(JSON.stringify(out)).not.toContain("injected-text");
    }
  });

  it("rejects repeated JSON keys even if escaped or nested", () => {
    const { report } = build();
    const raw = JSON.stringify(report);
    call("report", raw.replace('"actor":', '"actor":"writer","actor":'), false);
    call("report", raw.replace('"result":', '"result":"FAIL","res\\u0075lt":'), false);
    call("report", raw.replace('"result":', '"result":"BLOCKED","result":'), false);
    call("report", JSON.stringify(report, null, 2));
  });

  it.each(["assume-unchanged", "skip-worktree"])("blocks a hidden %s edit", (flag) => {
    const { report, planned } = build();
    git("update-index", "--" + flag, "README.md");
    writeFileSync(join(cwd, "README.md"), "hidden change\n");
    expect(call("review", planned, false).reason).toMatch(/Index flags/);
    expect(call("report", report, false).reason).toMatch(/Index flags/);
  });

  it("allows new task notes without lowering the risk of policy edits or replacing evidence", () => {
    const note = "icm/01_plan/output/demo-plan.md";
    const withNotes = { ...brief, paths: [...brief.paths, note, "icm/03_verify/output/demo-verification.md"] };
    const { planId } = call("plan", { brief: withNotes });
    call("plan", { brief: { ...brief, paths: ["icm/01_plan/output/other-plan.md"] } }, false);
    call("plan", { brief: { ...brief, paths: ["icm/01_plan/CONTEXT.md"] } }, false);
    mkdirSync(join(cwd, "icm/01_plan/output"), { recursive: true });
    stage(note);
    call("review", { brief: withNotes, planId });
    git("-c", "user.email=test@example.invalid", "-c", "user.name=Fixture",
      "-c", "commit.gpgsign=false", "commit", "-qm", "prior evidence");
    const next = call("plan", { brief: withNotes });
    stage(note, "changed\n");
    expect(call("review", { brief: withNotes, planId: next.planId }, false).reason).toMatch(/Preserve/);
  });

  it("stops on an unfinished merge even if the worktree is clean", () => {
    writeFileSync(join(cwd, ".git", "MERGE_HEAD"), git("rev-parse", "HEAD"));
    expect(call("plan", { brief }, false).reason).toMatch(/Unfinished/);
  });

  it("invalidates changed criteria, branch, base or staged contents", () => {
    const { report, planned } = build();
    call("review", { ...planned, brief: { ...brief, outcome: "different" } }, false);
    call("review", { ...planned, brief: { ...brief, criteria: brief.criteria.toReversed() } }, false);
    stage("README.md", "after review\n");
    call("report", report, false);
    git("switch", "-qc", "another");
    call("review", planned, false);
    git("switch", "-q", "pilot");
    git("-c", "user.email=test@example.invalid", "-c", "user.name=Fixture",
      "-c", "commit.gpgsign=false", "commit", "-qm", "changed base");
    stage();
    call("review", planned, false);
  });

  it("stops on untracked, unstaged, out-of-scope and executable changes", () => {
    const { planned } = build();
    git("update-index", "--chmod=+x", "README.md");
    call("review", planned, false);
    git("update-index", "--chmod=-x", "README.md");
    writeFileSync(join(cwd, "README.md"), "different");
    call("review", planned, false);
    stage();
    writeFileSync(join(cwd, "other.md"), "untracked");
    call("review", planned, false);
    stage("other.md");
    call("review", planned, false);
    call("plan", { brief }, false);
  });

  it("rejects malformed input, authority fields, risky paths and missing negative tests", () => {
    for (const paths of [["../secret"], [".env.local"], ["a\\b"], ["AGENTS.md"],
      [".github/workflows/security.yml"], ["src/app/auth/actions.ts"], ["x", "X"]]) {
      call("plan", { brief: { ...brief, paths } }, false);
    }
    call("plan", { brief, grant: "allow" }, false);
    call("plan", { brief: { ...brief, risk: "R4" } }, false);
    call("plan", { brief: { ...brief, criteria: brief.criteria.map(c => ({ ...c, negative: false })) } }, false);
    call("plan", "x".repeat(32769), false);
    expect(call("plan", "private-invalid-json", false).reason).toBe("Invalid JSON");
    git("switch", "-qc", "main");
    call("plan", { brief }, false);
  });
});
