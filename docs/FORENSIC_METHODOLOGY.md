# GHOSTTRACE Forensic Methodology

> **Status:** Baseline methodology guiding parsers, detection rules, and AI grounding checks.

## 1. Evidence Acquisition & Integrity

1. **Preserve originals untouched.** Files uploaded to GHOSTTRACE are validated, assigned a server-generated UUID storage filename, written once into `data/evidence/`, and never modified by parsers or AI services.
2. **Cryptographic baseline.** SHA-256 is computed during acquisition and stored alongside file size, original filename, and import timestamp.
3. **Re-verification.** Investigators can trigger re-hashing at any time to compare current bytes on disk against the acquisition baseline. Every check records an `AuditLog` entry.
4. **Honest chain-of-custody limits.** GHOSTTRACE logs acquisition, verification, parsing, and reporting events in a hash-chained append-only table. Because the application runs locally on a workstation, this provides tamper-evidence rather than absolute immutability.

## 2. Timestamp Normalization & Uncertainty

- All reliably timezone-aware timestamps are converted to **UTC (ISO-8601)**.
- Every `Event` preserves its **original raw timestamp** string verbatim.
- If a source artifact lacks timezone metadata or uses ambiguous local time (for example, certain CSV exports or misconfigured logs), the event sets `timestamp_uncertain = true` and records the assumption/limitation instead of presenting false precision.
- Missing or unparseable timestamps remain `NULL` in `timestamp_utc` and are explicitly surfaced rather than coerced to "now."

## 3. Source Reference Preservation

Every parsed `Event` retains its exact original locator so an investigator can independently verify it outside GHOSTTRACE:
- **Windows EVTX:** Channel name + `EventRecordID` + `EventID`.
- **Chromium SQLite:** Table name (`urls`, `visits`, `downloads`, etc.) + primary key row ID.
- **Network PCAP / PCAPNG:** Packet/frame number + capture timestamp + protocol tuple.
- **CSV / JSON:** Row index or JSON pointer/record index.

## 4. Facts vs. Inferences

GHOSTTRACE separates three evidentiary tiers across its database, API, UI, and reports:

1. **Observed Fact:** Directly extracted record from a verified evidence file (e.g., Event ID 4625 recorded at a given UTC timestamp).
2. **Rule-Based Finding / Correlation:** Transparent, reproducible match against documented detection or correlation logic referencing specific `Event` IDs.
3. **AI-Assisted Hypothesis:** Read-only synthesis produced by a local LLM over retrieved case evidence. Must cite evidence/event IDs, label uncertainty, and explicitly state when evidence is insufficient.

## 5. Limitations Reporting

Every exported investigation report (PDF and JSON) must disclose:
- Evidence integrity status at the time of report generation.
- Any parser errors, skipped records, or unsupported formats.
- Timestamp uncertainty or missing timezones.
- Rules flagged as false positives by the investigator.
- That AI observations are assistive hypotheses, not verified forensic conclusions.
