// Read-only, foreground handoff checks. No commands, paths to read, or grants from model output.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { digest, fields, prepare, requireThat, summarize } from './brief.mjs';

function readPacket(bytes) {
  // Require a JSON.stringify round trip so duplicate keys cannot hide a FAIL.
  // Whitespace outside strings is insignificant. Do not normalize string contents.
  const source = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  const value = JSON.parse(source);
  const compact = source.replace(/"(?:[^"\\]|\\.)*"|\s+/gu, part => part.startsWith('"') ? part : '');
  requireThat(JSON.stringify(value) === compact, 'Duplicate keys or noncanonical JSON. Use JSON.stringify.');
  return value;
}

function git(...args) {
  try {
    return execFileSync('git', ['--no-optional-locks', '-c', 'core.fsmonitor=false', ...args],
      { encoding: 'utf8', maxBuffer: 128 * 1024, timeout: 10_000, stdio: ['ignore', 'pipe', 'pipe'] });
  } catch {
    throw new Error('Git observation failed. Inspect checkout and staged diff.');
  }
}

function observe(mode, input) {
  const keys = { plan: ['brief'], review: ['brief', 'planId'], report: ['brief', 'planId', 'builder', 'reviews'] };
  requireThat(Object.hasOwn(keys, mode), 'Use plan, review or report');
  fields(input, keys[mode]);
  const { brief, builder, reviews } = input;
  requireThat(git('rev-parse', '--show-prefix').trim() === '', 'Run at checkout root');
  const head = git('rev-parse', '--verify', 'HEAD').trim();
  const branch = git('symbolic-ref', '--quiet', 'HEAD').trim();
  requireThat(branch.startsWith('refs/heads/') && !/^refs\/heads\/(main|master)$/i.test(branch),
    'Use a task branch');
  const flags = git('ls-files', '-v', '-z').split('\0');
  requireThat(!flags.some(entry => /^[a-zS] /.test(entry)), 'Index flags hide tracked files. Inspect checkout.');
  const gitDir = git('rev-parse', '--absolute-git-dir').trimEnd();
  for (const name of ['MERGE_HEAD', 'CHERRY_PICK_HEAD', 'REVERT_HEAD', 'rebase-merge', 'rebase-apply', 'sequencer']) {
    requireThat(!existsSync(join(gitDir, name)), 'Unfinished Git operation');
  }
  const { planId, roles } = prepare(brief, [branch, head]);
  const status = git('status', '--porcelain=v1', '--no-renames', '--untracked-files=all', '--ignore-submodules=none', '-z');
  if (mode === 'plan') {
    requireThat(!status, 'Recover existing work first');
    return { state: 'BRIEF_RECORDED', head, planId, builderRole: 'icm_builder', reviewRoles: roles };
  }
  requireThat(input.planId === planId, 'Task, checkout or acceptance changed');
  const changes = status.split('\0').filter(Boolean);
  requireThat(changes.length && changes.every(s => /^[AMD] /.test(s) && brief.paths.includes(s.slice(3))),
    'Need only staged, in-scope changes. Inspect dirty or untracked files.');
  git('diff', '--cached', '--check', '--no-ext-diff', head, '--');
  const raw = git('diff', '--cached', '--raw', '--no-abbrev', '--no-renames', '--no-ext-diff', '-z', head, '--');
  const records = raw.split('\0');
  requireThat(records.pop() === '' && records.length === changes.length * 2, 'Incomplete diff');
  for (let i = 0; i < records.length; i += 2) {
    requireThat(/^:(?:100644|000000) (?:100644|000000) /.test(records[i])
      && brief.paths.includes(records[i + 1]), 'Unsupported mode or path');
    if (/^icm\/(?:01_plan|03_verify)\/output\//i.test(records[i + 1])) {
      requireThat(records[i].endsWith(' A'), 'Preserve existing task evidence');
    }
  }
  const snapshot = digest([planId, raw]);
  if (mode === 'review') return { state: 'REVIEW_REQUIRED', head, planId, snapshot, reviewRoles: roles };
  return { ...summarize(brief, roles, snapshot, builder, reviews), head, planId, snapshot };
}

const boundary = { advisory: true, authority: 'NONE', integration: 'UNVERIFIED', release: 'UNAUTHORIZED' };
try {
  requireThat(process.argv.length === 3, 'Expected one mode and JSON on stdin');
  const chunks = [];
  let bytes = 0;
  for await (const chunk of process.stdin) {
    bytes += chunk.length;
    requireThat(bytes <= 32 * 1024, 'Input exceeds 32 KiB');
    chunks.push(chunk);
  }
  const result = observe(process.argv[2], readPacket(Buffer.concat(chunks)));
  console.log(JSON.stringify({ ...boundary, ...result }));
  if (result.state === 'STOP') process.exitCode = 1;
} catch (error) {
  console.log(JSON.stringify({ ...boundary, state: 'STOP',
    reason: error instanceof SyntaxError ? 'Invalid JSON' : error.message }));
  process.exitCode = 1;
}
