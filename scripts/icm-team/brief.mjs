// Advisory only. The manager retains the original brief and observes who ran each check.
import { createHash } from 'node:crypto';

export function requireThat(ok, reason) {
  if (!ok) throw new Error(reason);
}

export function fields(value, names) {
  requireThat(value && typeof value === 'object' && !Array.isArray(value)
    && Object.keys(value).length === names.length && names.every(k => Object.hasOwn(value, k)),
  'Unexpected or missing fields');
}

export const digest = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');
const identifier = s => typeof s === 'string' && /^[A-Za-z0-9][A-Za-z0-9_-]{0,79}$/.test(s);
const line = s => typeof s === 'string' && s.trim() && s.length <= 480 && !/[\p{Cc}\p{Cf}]/u.test(s);
const unique = list => new Set(list).size === list.length;

// A floor for sensitive paths. Semantic risk still belongs to Plan and independent review.
function floor(path, task) {
  if (path === `icm/01_plan/output/${task}-plan.md`
      || path === `icm/03_verify/output/${task}-verification.md`) return 0;
  if (/^(?:AGENTS\.md|CONTEXT\.md|\.github\/|\.codex\/|\.agents\/|icm\/|scripts\/|supabase\/|docs\/(?:SECURITY|THREAT|DATA_PRIVACY|DECISIONS)|src\/(?:proxy\.|app\/(?:auth|login|signup|academic)\/|lib\/(?:academic\/|supabase\/)))/i.test(path)) return 3;
  if (/^(?:README\.md|docs\/.+\.md)$/.test(path)) return 0;
  if (/^(?:tests\/|src\/components\/|src\/app\/(?:today\/|weekly-plan\/|courses\/|globals\.css$))/.test(path)) return 1;
  return 2;
}

function safePath(path) {
  return typeof path === 'string' && path.length <= 240 && path.split('/').every(part =>
    /^[a-zA-Z0-9_.()[\]-]+$/.test(part) && !/^(?:\.{1,2}|\.git|\.env.*)$/i.test(part)
    && !part.endsWith('.'));
}

export function prepare(brief, base) {
  fields(brief, ['task', 'outcome', 'risk', 'paths', 'criteria']);
  const { task, outcome, risk, paths, criteria } = brief;
  requireThat(identifier(task) && line(outcome), 'Invalid task or outcome');
  requireThat(Array.isArray(paths) && paths.length > 0 && paths.length <= 40
    && paths.every(safePath) && unique(paths.map(p => p.toLowerCase())), 'Unsafe or duplicate paths');
  requireThat(typeof risk === 'string' && /^R[0-3]$/.test(risk)
    && paths.every(p => floor(p, task) <= Number(risk[1])), 'Reassess risk or escalate outside this pilot');
  requireThat(Array.isArray(criteria) && criteria.length >= 2 && criteria.length <= 12, 'Invalid criteria count');
  for (const c of criteria) {
    fields(c, ['id', 'negative', 'test']);
    requireThat(identifier(c.id) && typeof c.negative === 'boolean' && line(c.test), 'Invalid criterion');
  }
  requireThat(unique(criteria.map(c => c.id)) && criteria.some(c => c.negative) && criteria.some(c => !c.negative),
    'Supply unique positive and negative criteria');
  const roles = ['icm_verifier'];
  if (risk === 'R2' || risk === 'R3') roles.push('icm_risk');
  const planId = digest([base, task, outcome, risk, paths, criteria.map(c => [c.id, c.negative, c.test])]);
  return { planId, roles };
}

export function summarize(brief, roles, snapshot, builder, reviews) {
  requireThat(identifier(builder) && Array.isArray(reviews) && reviews.length === roles.length,
    'Missing builder or review');
  const actors = new Set([builder.toLowerCase()]);
  const failures = [];
  let checks = 0;
  for (const role of roles) {
    const review = reviews.find(r => r?.role === role);
    fields(review, ['role', 'actor', 'snapshot', 'results']);
    requireThat(identifier(review.actor) && !actors.has(review.actor.toLowerCase()), 'Separate executions required');
    actors.add(review.actor.toLowerCase());
    requireThat(snapshot === review.snapshot, 'Stale review');
    const required = brief.criteria.filter(c => role === 'icm_verifier' || c.negative);
    requireThat(Array.isArray(review.results) && review.results.length === required.length, 'Missing or extra results');
    for (const c of required) {
      const entry = review.results.find(r => r?.id === c.id);
      fields(entry, ['id', 'result', 'evidence']);
      requireThat(['PASS', 'FAIL', 'BLOCKED'].includes(entry.result) && line(entry.evidence), 'Invalid result or evidence');
      checks++;
      if (entry.result !== 'PASS') failures.push({ role, id: c.id, result: entry.result });
    }
  }
  // Never echo arbitrary model text into another agent's instructions or terminal.
  return { state: failures.length ? 'STOP' : 'EVIDENCE_COLLECTED', checks, failures };
}
