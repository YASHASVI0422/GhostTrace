# GHOSTTRACE

**Every Trace Tells a Story.**

GHOSTTRACE is a local-first digital forensics and incident investigation tool. It ingests Windows event logs (`.evtx`), Chromium browser history/downloads (SQLite), and network packet captures (`.pcap`/`.pcapng`), verifies evidence integrity with SHA-256, runs transparent detection rules, reconstructs a UTC-normalized timeline, and pairs that with a local read-only AI investigator (Ollama).

> Currently in early scaffolding (`v0.1.0-dev`). Application code starts in the next milestone — see [PROJECT_STATUS.md](PROJECT_STATUS.md) and [ROADMAP.md](ROADMAP.md).

## Goals & Principles

- **Integrity before analysis:** hash original files on import, keep them untouched, and parse read-only.
- **Traceable findings:** every alert, correlation, and AI note links back to an evidence ID and original record locator.
- **Facts vs. inference:** keep raw observed records separate from rule matches and inferred/LLM conclusions.
- **Local-first:** runs on a single workstation with SQLite and Ollama — no cloud services required.
- **Maintainable by one developer:** a clean modular monolith instead of microservices, Redis, Neo4j, or K8s.

## Planned Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Axios, TanStack Query, Recharts, React Flow, Lucide React, `date-fns`
- **Backend:** Python 3.12, FastAPI, SQLAlchemy, SQLite, Alembic, Pydantic, Pytest
- **Forensics:** `python-evtx`, `sqlite3`, `dpkt`, `hashlib`
- **Local AI:** Ollama, Sentence Transformers (ChromaDB only if case volume needs it)
- **Reports:** ReportLab (PDF) and JSON export

## Repository Layout

```text
GhostTrace/
├── frontend/          # React + TypeScript + Vite app
├── backend/
│   ├── app/           # FastAPI modular monolith
│   └── tests/         # Pytest suite
├── data/              # Runtime storage (gitignored contents)
│   ├── evidence/      # Original acquired evidence files
│   ├── db/            # SQLite database
│   └── reports/       # Generated PDF/JSON reports
├── samples/           # Synthetic / authorized datasets only
└── docs/              # API, database, and forensic notes
```

## Local Development

### Frontend

```bash
cd frontend
npm install
npm run dev      # http://127.0.0.1:5173
npm run test     # Vitest
npm run lint     # ESLint
npm run build    # Type-check + production bundle
```

Backend setup (FastAPI + SQLite) starts later in Phase 1.

## Documentation

- [ARCHITECTURE.md](ARCHITECTURE.md) — system design and key trade-offs
- [ROADMAP.md](ROADMAP.md) — build plan across 6 phases
- [PROJECT_STATUS.md](PROJECT_STATUS.md) — current progress and local setup notes
- [CHANGELOG.md](CHANGELOG.md) — change history
- [CONTRIBUTING.md](CONTRIBUTING.md) — coding standards and commit style
- [SECURITY.md](SECURITY.md) — evidence handling and local security posture
- [docs/API.md](docs/API.md) — planned REST API outline
- [docs/DATABASE.md](docs/DATABASE.md) — planned SQLite schema
- [docs/FORENSIC_METHODOLOGY.md](docs/FORENSIC_METHODOLOGY.md) — integrity, timestamps, and inference rules

## Data & Security Note

Never commit real evidence files, browser histories, packet captures, databases, or generated reports. Use synthetic or authorized datasets only (see [SECURITY.md](SECURITY.md)).
