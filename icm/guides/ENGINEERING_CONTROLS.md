# Engineering controls

These are binding sections of the root agent instructions. The root retains
sections 16 (secrets), 24 (logging) and 25 (model integration).

# 13. Multi-User and Tenant Isolation

When the project introduces multiple users or organizations:

> UI filtering is never authorization.

Authorization must be enforced at the server/data-access boundary.

Never trust:

- a route parameter,
- a client-supplied user ID,
- a hidden UI control,
- a client-side role,
- a guessed resource ID

as proof of ownership.

For private resources, access should conceptually require:

```text
authenticated actor
+
allowed action
+
resource ownership / tenant membership
```

Verify must include cross-user negative tests.

Example:

```text
User A → User A Course
allowed

User A → User B Course
denied

anonymous → private Course
denied
```

A feature is not security-complete until unauthorized access is tested.

---

# 14. Input and Output Safety

Treat external input as untrusted.

This includes:

- form values,
- URL parameters,
- query parameters,
- headers,
- uploaded files,
- API payloads,
- webhook payloads,
- AI-generated data,
- third-party API responses,
- database values originating from users.

Validate input at trust boundaries.

Use:

- structured schemas where appropriate,
- allowlists when feasible,
- bounded lengths/sizes,
- safe parsing,
- explicit error handling.

Do not rely solely on client-side validation.

Encode or render untrusted output through safe framework mechanisms.

Avoid unsafe HTML execution unless explicitly justified and sanitized.

---

# 15. Authentication and Authorization

Do not invent custom authentication or cryptographic protocols when established
solutions are available.

When authentication is introduced:

- session handling must be server-trusted,
- secrets remain server-side,
- protected routes/actions require server-side checks,
- logout/session invalidation behavior must be deliberate,
- authorization must be checked independently from authentication.

Authentication answers:

> Who is this?

Authorization answers:

> May this actor perform this action on this resource?

Do not conflate them.

---

# 17. Sensitive Data and Privacy

When user data becomes persistent, read:

- `docs/DATA_PRIVACY.md`
- `docs/SECURITY_REQUIREMENTS.md`

before implementing affected features.

Collect only data required for accepted product behavior.

Avoid unnecessary duplication.

Do not log sensitive data unless explicitly justified.

Do not place real private user data in test fixtures.

Deletion, retention, export, and storage behavior must follow accepted
requirements.

---

# 18. File Uploads and Private Files

File uploads automatically trigger at least R3 review.

Plan should address:

- ownership,
- allowed file types,
- file size limits,
- storage location,
- access control,
- metadata,
- deletion,
- content handling,
- safe file names,
- processing isolation,
- malware/content risk where applicable,
- signed/private download access,
- retention.

Never assume an extension proves file type.

Never expose private storage merely because the UI route is hidden.

Raw user Course materials must not be committed into the Git repository.

---

# 19. External URLs and Redirects

User-configured or externally supplied URLs are untrusted input.

When redirects are involved:

- validate allowed destinations,
- use accepted URL rules,
- prevent unsafe schemes,
- avoid open redirects,
- preserve intended user consent/handoff behavior.

This is especially important for products such as ReviewTap that intentionally
redirect users to third-party destinations.

---

# 20. APIs and Public Endpoints

Public endpoints should be designed for abuse, not only expected usage.

Consider:

- authentication where required,
- authorization,
- input validation,
- rate limiting,
- replay behavior,
- idempotency,
- enumeration,
- spam,
- resource exhaustion,
- response-data minimization,
- error leakage.

A public identifier must not automatically grant private access.

---

# 21. Webhooks

Webhook features trigger R3 review.

Require:

- provider signature verification when available,
- replay considerations,
- timestamp/freshness checks when appropriate,
- idempotent processing,
- safe parsing,
- limited logging,
- failure recovery.

Do not trust webhook source based only on endpoint secrecy.

---

# 22. Dependencies and Supply Chain

Do not add a dependency merely because it makes implementation easier.

Before a meaningful new dependency, determine:

- why existing platform capabilities are insufficient,
- maintenance activity,
- security implications,
- transitive dependency impact,
- whether the package is actually required.

Use lockfiles.

Do not disable dependency/security warnings merely to obtain PASS.

For R2+ dependency changes, Verify should include available dependency/security
checks.

---

# 23. Database and Persistence Safety

When persistence is introduced:

- validate data at application boundaries,
- enforce authorization for every private resource access,
- use parameterized/query-builder operations rather than unsafe string
  construction,
- use least-privilege database credentials,
- treat migrations as controlled changes,
- preserve rollback/recovery thinking,
- protect tenant isolation.

Do not assume database IDs are secret.

Do not use client-controlled owner IDs to decide ownership.

---

# 26. Secure Defaults

Prefer defaults that deny or restrict access until permission is explicit.

Examples:

- private data private by default,
- uploads non-public by default,
- authorization required by default,
- destructive actions confirmed/controlled,
- external actions minimized,
- least-privilege credentials.

Do not choose insecure defaults merely because they reduce implementation time.

---

# 27. Testing Strategy

Testing depth should scale with task risk.

## R0

Documentation validation where useful.

## R1

Use appropriate:

- lint,
- typecheck,
- build,
- component behavior,
- browser checks.

## R2

Add:

- unit/invariant tests,
- integration tests,
- failure cases,
- regression tests.

## R3+

Add relevant:

- authorization negative tests,
- cross-user isolation tests,
- malformed-input tests,
- abuse-case tests,
- security regression tests,
- file/upload tests,
- webhook forgery tests,
- rate-limit tests,
- sensitive-data leakage checks.

Do not rely on manual happy-path inspection for security-sensitive behavior.

---

# 28. Adversarial Verification

Verify must attempt to falsify important assumptions.

For security-sensitive work, use:

`docs/SECURITY_TESTING.md`

when relevant.

The goal is:

> try to prove the implementation unsafe or incorrect.

Examples:

- modify object identifiers,
- remove authentication,
- use another user's identifier,
- submit malformed input,
- use oversized input,
- repeat requests,
- attempt unauthorized state changes,
- inspect error responses,
- inspect logs where available,
- attempt unsafe redirect destinations,
- attempt invalid file types.

Only test:

- systems owned by this project,
- local environments,
- approved preview/staging environments,
- or systems with explicit authorization.

Do not use project security testing instructions against unrelated services.
