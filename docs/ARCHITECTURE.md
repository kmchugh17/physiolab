# Architecture

Current V3: a static, local-first browser application.

- **Registry:** JSON is the canonical data layer; generated JS is used for offline file-mode compatibility.
- **Intake/observation ledger:** timestamped user-entered events persisted to localStorage; JSON export/import for portability. No server-side storage.
- **Avatar renderer:** Canvas 2D with schematic projection and selectable tissues; no clinical-grade anatomical model.
- **Mechanism layer:** reference-based organ associations and qualitative descriptions. Mapping status gates visualization; imported additions are pending.
- **PK/PD model boundary:** quantitative fields can store literature values with context. No personal concentration or dose-response inference is enabled.
- **Evidence:** reference type, scope and field-level links. Reviewed registry release required before mapping changes.

Future modularization should separate rendering, data, timeline playback, storage, evidence review, and independently validated PK/PD models into modules with tests; retain a static/offline build until real server behaviour is needed.
