# Changelog

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added — Day 02
- Frontend workspace (`frontend/`) with React 18, TypeScript (strict), Vite 6, Tailwind CSS v4, and approved dependencies (`react-router-dom`, `axios`, `@tanstack/react-query`, `recharts`, `@xyflow/react`, `lucide-react`, `date-fns`).
- Shared CSS and TypeScript design tokens (`src/styles/tokens.css`, `src/lib/tokens.ts`) for the dark palette, typography scale, and `prefers-reduced-motion` support.
- Base `apiClient` (Axios), `queryClient` (TanStack Query), and `ErrorBoundary` component.
- ESLint flat config and Vitest + Testing Library unit/component tests covering design tokens, foundation rendering, and error boundary recovery.
- Updated `.gitignore` to ignore local `samples/*` contents (keeping `samples/.gitkeep`).

### Added — Day 01
- Initial repository layout (`frontend/`, `backend/app/`, `backend/tests/`, `data/`, `samples/`, `docs/`).
- `.gitignore` rules protecting raw evidence files, SQLite databases, reports, secrets, and build outputs.
- Baseline documentation covering architecture, roadmap, security posture, planned API/database specs, and forensic methodology.
