# PhysioLab Avatar

An experimental educational application for exploring compound-related biological pathways, recording personal intake history, and inspecting a schematic physiological avatar. V5.4 is a static browser app without dependencies or external services.

## Run

Open `index.html` in your browser, or serve the repository with a static web server. The example timeline is synthetic; choose **Use my log** to record your own data. No account or wearable connection is configured.

## Development

- `index.html`: application interface.
- `src/app.js`: avatar renderer, UI, intake/observation ledger, and catalogue import.
- `src/styles.css`: responsive UI styles.
- `src/observation-history.js`: display-only measurement parsing and series grouping; units and sources are kept distinct.
- `data/compound_registry.json`: canonical scientific dataset (138 entries; 47 qualitative mappings, 91 pending review).
- `src/registry.js`: generated browser payload; regenerate using `node scripts/build-registry.cjs`.
- `prototypes/`: archived self-contained V1, V2 and V3 prototypes.
- `docs/`: registry protocol, architecture and roadmap.
- `tests/`: dependency-free smoke test.

Run `npm test` (Node.js required, no packages to install).

## Privacy and scientific limitations

Personal intake logs and observations live in browser storage; neither data nor backups should be committed. The application does not infer safety, diagnose conditions, recommend dosage, or predict individual physiological state. Tissue mappings are educational references, not measured response or simultaneous effects. Pending entries are log-only. Population PK observations are distinct from individually validated models; none is currently enabled.

The Simulator workspace offers two allowlisted reference modules: caffeine elimination and hypothetical creatine protocols using biopsy anchors, explicitly unvalidated mathematical scenarios, and a limited held-out study comparison. See docs/CREATINE_REFERENCE.md.

## Agent handoff and independent review

Read [AGENTS.md](AGENTS.md) for project conventions and [AGENT_NOTES.md](AGENT_NOTES.md) for project context, decisions, review templates, verified deployment state, and next steps. Update the handoff after material changes.
