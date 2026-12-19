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
