# Agent instructions

## Objective
Build a scientifically defensible personal physiological avatar that separates reference mechanisms, logged exposures, measured observations, and validated models.

## Project conventions
- Canonical registry: data/compound_registry.json. Regenerate src/registry.js with npm run build; never manually edit generated registry payload.
- Main app: index.html, src/app.js and src/styles.css. Keep archived prototypes unchanged.
- Use stable compound IDs and preserve backwards compatibility with exported personal records. Test migration and imports.
- Do not commit personal health data, intake backups, API keys, tokens, or credentials.
- Review primary studies and authoritative references; document compound/formulation, population, route, measurement method, limitations, and field-specific evidence. Do not generalize results across formulations or populations.
- Pending or externally imported compounds can be logged only. Never activate an unreviewed pathway, PK/PD prediction, interaction verdict, health score, dose recommendation, or clinical claim.
- Do not manufacture missing quantitative data. Use null/empty for unknown; empty interaction data does not mean safe.
- Keep source-backed qualitative tissue mapping visually distinct from measured data and future calibrated models.
- Run npm test before committing; record browser QA limitations honestly.
- See docs/REGISTRY_PROTOCOL.md and docs/ROADMAP.md for review and development priorities.

## Cross-agent handoff
- Read [AGENT_NOTES.md](AGENT_NOTES.md) at the start of each session for user goals, current status, decisions, known gaps and reviewer entries. Confirm current Git branch and commit independently.
- After material changes or project decisions, update the status and append a concise dated handoff note with rationale, verification and next steps. For independent reviews, use the template in AGENT_NOTES.md and keep findings evidence-backed.
- Never include private personal information, raw chat transcripts, tokens or personal health logs in agent notes. Keep notes distinct from binding project instructions and primary evidence.
