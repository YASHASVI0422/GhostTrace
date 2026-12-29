# GHOSTTRACE Database Schema Design

> **Status:** Planned schema — SQLAlchemy models and Alembic migrations come next in Phase 1.

Engine: **SQLite** (stored locally at `data/db/ghosttrace.db`, gitignored).
Migrations: **Alembic**.
Primary Keys: **UUID** strings.

## Core Entities

1. **`Case`**
   - Represents an investigation container.
   - Key fields: `id` (UUID), `case_number`, `title`, `description`, `status`, `investigator_name`, `is_archived`, `created_at`, `updated_at`.
2. **`Evidence`**
   - One `Case` → many `Evidence` records.
   - Key fields: `id` (UUID), `case_id` (FK), `original_filename`, `stored_filename` (UUID-based), `stored_path`, `file_size_bytes`, `media_type`, `evidence_type` (`evtx`, `sqlite`, `pcap`, `pcapng`, `csv`, `json`), `sha256_hash`, `last_verified_at`, `integrity_status`, `source_description`, `processing_status`, `parser_version`, `imported_at`.
3. **`Event`**
   - One `Evidence` → many `Event` records.
   - Key fields: `id` (UUID), `case_id` (FK), `evidence_id` (FK), `source_type` (`windows`, `browser`, `network`, etc.), `event_type`, `source_reference` (e.g., EVTX `EventRecordID`, SQLite table + row ID, PCAP frame number), `raw_timestamp`, `timestamp_utc` (nullable when unparseable), `timestamp_uncertain` (bool), `summary`, `actor`, `target`, `raw_payload_json`, `parser_version`, `created_at`.
4. **`Finding`**
   - One `Case` → many `Finding` records.
   - Key fields: `id` (UUID), `case_id` (FK), `rule_id`, `title`, `description`, `severity`, `confidence`, `classification` (`observed_rule_match`, `indicator`, etc.), `explanation`, `supporting_event_ids_json`, `is_false_positive`, `false_positive_note`, `created_at`.
5. **`Correlation`**
   - Connects related `Event` records within a single `Case`.
   - Key fields: `id` (UUID), `case_id` (FK), `source_event_id` (FK), `target_event_id` (FK), `rule_id`, `relationship_type`, `explanation`, `confidence`, `is_inferred` (bool — always true for heuristic/rule-inferred links), `created_at`.
6. **`Report`**
   - One `Case` → many `Report` records.
   - Key fields: `id` (UUID), `case_id` (FK), `format` (`pdf`, `json`), `title`, `stored_path`, `sha256_hash`, `generated_at`, `metadata_json`.
7. **`AuditLog`**
   - Append-only log referencing relevant case and entity IDs.
   - Key fields: `id` (UUID), `sequence_num` (monotonic integer), `case_id` (nullable FK/ref), `entity_type`, `entity_id`, `action`, `actor`, `details_json`, `created_at`, `previous_hash`, `entry_hash` (SHA-256).

## Design Rules

- **Never delete original evidence metadata** on routine operations; prefer archiving cases over destructive cascades in normal workflows.
- **Keep raw evidence separate from derived data:** Binary evidence lives in `data/evidence/`; structured parser outputs live in `Event`.
- **Schema changes require Alembic migrations** — never silently drop/recreate databases once Day 07 begins.
