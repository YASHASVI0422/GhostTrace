# GHOSTTRACE API Specification

> **Status:** Planned specification — endpoints are not implemented yet.

Base URL (local default): `http://127.0.0.1:8000/api/v1`

## Planned Endpoint Groups

### Health (Day 06)
- `GET /health` — Service liveness, app version, and SQLite connectivity check.

### Cases (Day 07)
- `GET /cases` — List cases (with optional status/archive filter).
- `POST /cases` — Create a new investigation case.
- `GET /cases/{case_id}` — Retrieve case metadata and summary counts.
- `PATCH /cases/{case_id}` — Update case details or status.
- `POST /cases/{case_id}/archive` — Archive a case (non-destructive).

### Evidence (Days 09–11)
- `POST /cases/{case_id}/evidence` — Upload and acquire evidence (validates type/size, assigns internal UUID filename, computes SHA-256).
- `GET /cases/{case_id}/evidence` — List evidence records for a case.
- `GET /evidence/{evidence_id}` — Retrieve evidence metadata and processing status.
- `POST /evidence/{evidence_id}/verify` — Recompute SHA-256 on disk and compare against recorded hash; logs result to audit trail.

### Audit History (Day 12)
- `GET /audit` — Paginated audit entries (filterable by `case_id`, `entity_type`, `action`).
- `GET /audit/verify` — Walk and verify the SHA-256 hash chain; reports first broken link if detected.

### Forensic Analysis & Events (Days 13–17)
- `POST /evidence/{evidence_id}/parse` — Run appropriate read-only parser and normalize events.
- `GET /cases/{case_id}/events` — Query normalized events (filter by source, event type, time range, search text; paginated).
- `GET /events/{event_id}` — Retrieve full event record including raw fields and source reference.

### Detection & Findings (Days 18–20)
- `POST /cases/{case_id}/detect` — Execute deterministic detection rules on case events.
- `GET /cases/{case_id}/findings` — List findings (filter by severity, rule ID, status).
- `GET /findings/{finding_id}` — Retrieve finding details and linked supporting event IDs.

### Timeline & Correlations (Days 21–23)
- `GET /cases/{case_id}/timeline` — Chronological UTC timeline with uncertainty flags.
- `POST /cases/{case_id}/correlate` — Run deterministic correlation rules.
- `GET /cases/{case_id}/correlations` — Retrieve correlated event relationships and graph payload.

### AI Investigator (Days 24–27)
- `GET /ai/status` — Check local Ollama reachability and available models.
- `POST /cases/{case_id}/ai/ask` — Read-only, case-scoped RAG query returning cited observations and labeled hypotheses.

### Reports (Day 28)
- `POST /cases/{case_id}/reports` — Generate PDF or JSON report artifact.
- `GET /cases/{case_id}/reports` — List generated reports for a case.
- `GET /reports/{report_id}/download` — Download generated report file safely.

## API Conventions

- JSON responses use consistent field naming (`snake_case` on wire or mapped cleanly in TypeScript client).
- All primary entity identifiers are UUID strings.
- Error responses use standard HTTP status codes with structured `{ "detail": "..." }` payloads.
- Update this document alongside every backend PR/day as endpoints are actually built.
