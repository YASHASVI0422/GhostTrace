# Project Status

- **Version:** `v0.1.0-dev`
- **Phase:** Phase 1 — Product Foundation
- **Last Completed:** Repository layout, `.gitignore`, and baseline docs
- **Next Up:** Frontend foundation (`frontend/` with React, Vite, TypeScript, Tailwind CSS, and design tokens)

## Done
- Initialized Git repository on `main` and linked remote.
- Created base directory structure (`frontend/`, `backend/`, `data/`, `samples/`, `docs/`).
- Configured `.gitignore` to keep evidence files, SQLite DBs, reports, and secrets out of Git.
- Wrote initial architecture, roadmap, security, API, database, and forensic methodology docs.

## Pending
- Frontend setup, public site, and app shell
- FastAPI backend, SQLite models, Alembic, Case CRUD
- Evidence acquisition, Vault, SHA-256 verification, and hash-chained AuditLog
- Event normalizer and EVTX / Chromium / PCAP parsers
- Detection rules, Findings UI, Timeline, Correlation, and React Flow graph
- Local AI Investigator (Ollama + retrieval + grounding tests)
- PDF/JSON reporting, end-to-end testing, and `v1.0.0` release

## Local Setup Notes
- Node.js `v20.16.0` and npm `10.8.1` are ready for frontend work.
- Python 3.12 needs to be installed before starting the FastAPI backend.
- Ollama is optional until the local AI phase.
