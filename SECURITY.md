# Security Notes

GHOSTTRACE parses potentially malformed and untrusted forensic files. Treat all uploaded artifacts and extracted strings as untrusted input.

## Planned Controls

- Validate both file extension and file signature/magic bytes on upload.
- Enforce upload size limits.
- Store uploaded files under server-generated UUID names inside `data/evidence/` (path traversal check on every path operation).
- Compute SHA-256 on import; keep originals untouched and open read-only during parsing.
- Isolate parser exceptions and never execute imported files.
- Bind FastAPI to `127.0.0.1` by default with explicit local CORS origins.
- Keep `AuditLog` append-only with SHA-256 hash chaining.
- Treat retrieved evidence in AI prompts as untrusted data; AI is read-only and uses local Ollama by default.

## Known Limitations

- **Audit log:** SQLite hash chaining provides *tamper-evidence* against casual edits, not absolute immutability against someone with filesystem write access to rewrite the whole chain.
- **Auth:** The MVP targets single-investigator local use and does not include multi-user authentication. Do not expose it directly to a public network.
- **AI output:** LLM responses can still be wrong; always verify cited events directly.

## Data Hygiene

Never commit real evidence, personal browser data, captures, or generated reports to Git. Use synthetic or authorized datasets only.
