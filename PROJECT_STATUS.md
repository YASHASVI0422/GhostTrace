# Project Status

- **Version:** `v0.1.0-dev`
- **Phase:** Phase 1 — Product Foundation
- **Last Completed:** Day 02 — Frontend foundation (`frontend/` with React, Vite, TypeScript, Tailwind CSS v4, design tokens, ESLint, Vitest)
- **Next Up:** Day 03 — Public website (responsive navigation, hero section, product positioning, footer)

## Done
- **Day 01:** Initialized Git repository on `main`, linked remote, created base directory layout, `.gitignore`, and baseline docs (`README.md`, `ARCHITECTURE.md`, `ROADMAP.md`, `PROJECT_STATUS.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/`).
- **Day 02:** Scaffolded `frontend/` with React 18, TypeScript (strict), Vite 6, Tailwind CSS v4, approved runtime dependencies, shared CSS/TS design tokens, `prefers-reduced-motion` rules, Axios/TanStack Query clients, `ErrorBoundary`, ESLint, and Vitest (5/5 tests passing, clean build).

## Pending
- Public website, storytelling sections, and app shell
- FastAPI backend, SQLite models, Alembic, Case CRUD
- Evidence acquisition, Vault, SHA-256 verification, and hash-chained AuditLog
- Event normalizer and EVTX / Chromium / PCAP parsers
- Detection rules, Findings UI, Timeline, Correlation, and React Flow graph
- Local AI Investigator (Ollama + retrieval + grounding tests)
- PDF/JSON reporting, end-to-end testing, and `v1.0.0` release

## Local Setup Notes
- Node.js `v20.16.0` and npm `10.8.1` work for dev/build/test; upgrading to Node `20.19+` or `22 LTS` removes the `eslint-visitor-keys` engine warning.
- Python `3.12.10` and Wireshark/TShark `4.4.8` are installed locally (add Python 3.12 to PATH before starting FastAPI).
- Large forensic test datasets belong strictly in gitignored `samples/` — use streaming JSONL parsing when ingesting multi-hundred-MB exports.
- Ollama is optional until the local AI phase.
