# Contributing

Quick reference for keeping changes clean, verifiable, and safe.

## Workflow

1. Check `git status` and pick the next milestone from [ROADMAP.md](ROADMAP.md).
2. Keep each change focused on one working feature or fix.
3. Run tests, build, and lint checks before committing.
4. Update `CHANGELOG.md` and `PROJECT_STATUS.md`.
5. Use Conventional Commits (`feat:`, `fix:`, `test:`, `docs:`, `chore:`, `refactor:`).

## Coding Standards

- **Frontend:** strict TypeScript (avoid `any`), shared design tokens, real loading/empty/error states, reduced-motion support. No dead buttons or fake data masquerading as backend results.
- **Backend:** Python 3.12 type hints, Pydantic schemas at API boundaries, parameterized SQLAlchemy queries, safe exception handling around malformed evidence, read-only access to original files.

## Before Committing

Confirm nothing sensitive is staged:
- No `.evtx`, `.pcap`, `.pcapng`, `.sqlite`, or real case artifacts
- No database files (`data/db/*`) or generated reports (`data/reports/*`, `.pdf`)
- No `.env` files, keys, or secrets
