# Architecture

GHOSTTRACE is built as a local-first modular monolith so a single developer can run, debug, and test the full stack without extra infrastructure.

## High-Level Components

- **Frontend (`frontend/`)** — One React/Vite/TypeScript SPA serving both the public landing/docs pages and the `/app/*` investigation console using shared design tokens.
- **Backend (`backend/app/`)** — One FastAPI service covering case management, evidence acquisition, hashing/verification, parsing, rule detection, correlation, local AI retrieval, reporting, and audit logging.
- **Database (`data/db/`)** — Single SQLite database managed with SQLAlchemy and Alembic.
- **Evidence Vault (`data/evidence/`)** — Original uploaded files stored under server-generated UUID filenames, untouched after import.
- **Reports (`data/reports/`)** — Generated PDF and JSON investigation exports.

## Data Flow

```mermaid
flowchart LR
    UI[React UI] --> API[FastAPI API]
    API --> V["Evidence Vault (data/evidence/)"]
    API --> H[Validation & SHA-256]
    H --> DB["SQLite (data/db/)"]
    H --> AUD[Hash-Chained AuditLog]
    V --> P[Read-Only Parsers]
    P --> N[UTC Event Normalizer]
    N --> DB
    DB --> D[Rule Engine]
    DB --> C[Deterministic Correlation]
    D --> DB
    C --> DB
    DB --> AI[Read-Only Local AI / Ollama]
    DB --> R[PDF & JSON Reports]
```

## Planned Backend Modules

Added incrementally as each phase is built (no empty stubs ahead of time):

- `core/` — config, DB session, logging, security helpers
- `models/` & `schemas/` — SQLAlchemy entities and Pydantic contracts
- `api/` — `/api/v1/` routers
- `services/` — cases, evidence acquisition, integrity verification, audit log
- `parsers/` — EVTX, Chromium SQLite, PCAP/PCAPNG, common normalizer
- `detection/` — transparent rule interface and detection rules
- `correlation/` — deterministic event correlation
- `ai/` — Ollama client, case-scoped retrieval, grounding & prompt-injection guards
- `reporting/` — ReportLab PDF and JSON export

## Key Trade-offs

- **One SPA instead of two apps:** keeps design tokens, routing, and build config in one place.
- **ChromaDB deferred until needed:** for MVP case sizes, storing embeddings per case in SQLite and running cosine similarity in Python avoids extra native Windows build friction. Switch to ChromaDB only if scale demands it.
- **Audit hash-chain honesty:** append-only rows + SHA-256 chaining provide *tamper-evidence* against casual modification, not absolute immutability against someone with full write access to the SQLite file.
- **Raw + UTC timestamps:** every event keeps its verbatim source timestamp and flags `timestamp_uncertain` when timezone info is missing.
- **Read-only AI:** retrieved evidence is passed as untrusted data; the model has no write tools and stays local via Ollama by default.

## Design System Direction

Dark editorial cybersecurity palette shared across public site and app:

- Backgrounds: `#090D14`, `#101722`, `#141E2B`
- Accents: `#55D6E8`, `#477BFF`
- Text: `#F2F5FA` (primary), `#98A6B8` (secondary)
- Borders: `#253244`
- Typography: Inter / Geist, accessible contrast, `prefers-reduced-motion` support
