# Roadmap

Incremental build plan — one focused, tested step at a time.

## Phase 1 — Product Foundation
- [x] **01** Repository structure, Git setup, `.gitignore`, and baseline docs
- [ ] **02** Frontend foundation (React, Vite, TypeScript, Tailwind, design tokens)
- [ ] **03** Public website (navigation, hero, product positioning, footer)
- [ ] **04** Product storytelling (features, workflow, methodology, tech stack, demo preview)
- [ ] **05** Application shell (sidebar, topbar, responsive dashboard layout, empty states)
- [ ] **06** Backend foundation (FastAPI, settings, SQLite, SQLAlchemy base, `/health`)
- [ ] **07** Database & case management (models, Alembic, Case APIs, frontend integration)

## Phase 2 — Evidence Management
- [ ] **08** Evidence upload UI (drag-and-drop, client validation, progress)
- [ ] **09** Backend evidence acquisition (validation, UUID filenames, SHA-256, metadata)
- [ ] **10** Evidence Vault (list, metadata, processing status, detail view)
- [ ] **11** Integrity verification (re-hash, compare baseline, audit record)
- [ ] **12** Audit system (append-only model, SHA-256 hash chain, audit history UI)

## Phase 3 — Forensic Analysis
- [ ] **13** Event normalization (common schema, raw + UTC timestamps, parser version)
- [ ] **14** Windows EVTX parser + tests
- [ ] **15** Chromium browser history & downloads parser + tests
- [ ] **16** Network PCAP/PCAPNG metadata & DNS parser + tests
- [ ] **17** Analysis UI (event table, source filters, search, pagination, detail view)

## Phase 4 — Investigation Intelligence
- [ ] **18** Detection engine base + repeated auth failure rule
- [ ] **19** Process, download, and network destination rules + false-positive handling
- [ ] **20** Findings UI (filters, detail view, supporting event links)
- [ ] **21** Chronological UTC timeline (missing/uncertain timestamp handling)
- [ ] **22** Deterministic event correlation rules
- [ ] **23** Evidence relationship graph (React Flow)

## Phase 5 — AI Investigator
- [ ] **24** Ollama integration and model availability checks
- [ ] **25** Case-scoped evidence chunking, embeddings, and retrieval
- [ ] **26** AI Investigator chat UI with evidence citations
- [ ] **27** Grounding checks, hypothesis labels, and prompt-injection tests

## Phase 6 — Release
- [ ] **28** PDF (ReportLab) and JSON report generation
- [ ] **29** End-to-end integration, malformed input, and security testing
- [ ] **30** Final docs, real screenshots, release notes, and `v1.0.0` tag
