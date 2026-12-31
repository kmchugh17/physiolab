# PhysioLab — Agent Notes & Review Handoff

**Purpose:** Shared, durable project context for independent agents and human reviewers. Read this with [AGENTS.md](AGENTS.md), [architecture](docs/ARCHITECTURE.md), [roadmap](docs/ROADMAP.md), and [registry protocol](docs/REGISTRY_PROTOCOL.md). This is a project decision log, not a personal health record or a substitute for code inspection.

**Last updated:** 2026-12-31 | **Application version:** V5.4 development | **Status:** V5.3 live; V5.4 UI preview under review

## 1. Product intent (user's brief, distilled)

PhysioLab is intended to evolve from an interactive, video-like schematic human body into a personal physiological emulator/digital twin. The user wants to understand what happens after consuming compounds, where they act, how exposure evolves, how tissue accumulation and saturation differ by dose and time, and what the evidence says. They want both quantitative views and qualitative explanations, not a static supplement list.

Design preferences:
- Clean, focused workspaces rather than one crowded dashboard; a human avatar is a visual entry point, not a clinical display.
- Start with creatine: compare illustrative daily amounts (including 5, 10 and 20 g) and durations, accumulation, diminishing returns, and relevant study observations. Do not interpret the examples as suggested personal protocols.
- Make everyday recording tactile and enjoyable: a clickable compound punchcard, a customizable tracker, and a visible account of actual daily intake.
- Weighed food, calories and macronutrients; a user-owned food/product library by label and barcode. Eventually accept typed meals and label/meal photos with transparent, user-confirmed estimates. Preserve the original entry and provenance.
- Track subjective experience using a journal (sleep, energy, training, recovery, mood, context); later integrate objective wearable/activity and lab data, e.g. WHOOP or Strava, with consent and provenance.
- Support longitudinal comparison of recorded behavior, measurements and model expectations. Do not conflate correlation, biological mechanism, or subjective experience with proof of causation.
- Use insights from Andrew Huberman, Rhonda Patrick, Brigham Buhler, Ben Greenfield and similar sources to discover research questions and perspectives. Link primary studies and authoritative sources for scientific claims; clearly label commentary and uncertainty.
- Scale the number of compounds by reusable model architecture and evidence quality, not by inventing parameters to maximize coverage.

## 2. Repository and deployment

| Item | Location / status |
| --- | --- |
| Repository | https://github.com/kmchugh17/physiolab |
| Active development branch | v5-4-training-ui |
| Last application implementation commit verified | 60f9a2a209a9649026731d75ee95dc1b93859546 (V5.3) |
| Preview | V5.4 deployment linked in new pull request; V5.3 production remains stable |
| V5.3 Vercel build | Success; production page refreshed and visually confirmed V5.3 with Today workspace |
| Production | https://physiolab-iota.vercel.app/ — V5.3, merged main commit b6fbad68745be7a660820ca086eaf22748ee9385 |
| Production review | https://github.com/kmchugh17/physiolab/pull/1 — merged after user approval, successful automated checks and local browser QA |

Start each work session by inspecting the current remote branch head and relevant files. This snapshot can become stale. Do not assume a local checkout reflects the remote development branch; verify before committing, and preserve unrelated changes. Do not force-push or merge the production branch without explicit authorization. Preview deployments are triggered by the development branch.

## 3. Current implementation (verify against source)

| Area | Current scope | Key files |
| --- | --- | --- |
| Registry | 138 entries; 47 qualitative mappings; 91 pending | data/compound_registry.json, scripts/build-registry.cjs |
| Avatar | Procedural schematic body and tissue camera, reference pathways, recent intake map | src/avatar-mesh.js, src/app.js |
| Workspaces | Today, Avatar, Compounds, Simulator, Intake log, Measurements | index.html, src/styles.css, src/app.js |
| Compound models | Explicit allowlist with adapter, outcome, units, time unit, validation metadata | src/model-catalog.js |
| Caffeine | Literature-parameter normalized post-peak reference decay; no personal amount-to-concentration mapping | src/reference-pk.js |
| Creatine | Human group biopsy anchors, bounded illustrative dose-rate interpolation, maintenance/cessation comparison, held-out study residuals | src/creatine-simulator.js, src/simulator-ui.js, docs/CREATINE_REFERENCE.md |
| Daily log | Customizable compound cards share actual intake ledger; partial label DV comparisons for supported nutrients only | src/daily-ledger.js, src/daily-ui.js |
| Food/macro library | Explicit label values per known gram basis; weighed consumption snapshots; saved barcode lookup; exact-name/weight text matching that needs confirmation | src/daily-ledger.js, src/daily-ui.js |
| Photos | Local image preview and browser-dependent barcode detection; no automatic nutrition OCR or meal-image estimates | src/daily-ui.js |
| Observations | Timestamped user records; journal and sleep share ledger; measurement chart groups by type/unit/source | src/observation-history.js, src/app.js |
| Storage | Local-first browser storage, JSON export/import, V3 compatibility including optional daily data | src/app.js, src/daily-ledger.js |

The model modules are educational, not independently validated individual PK/PD models. The creatine model calibrates to historical group endpoints and has a small held-out evidence comparison; that is not validation of a personal or chronic dosing model. See the creatine reference document for precise scope, source data and limitations.

## 4. Decisions and guardrails

- **Observed / estimated / illustrative / unknown are distinct.** Show source, population, formulation, units, evidence window and data type. Use null for missing data; never convert absence of data to safety, zero effect or a health score.
- **Separate quantitative modelling from logging.** No live organ state, tissue amount, personal treatment effect, interaction verdict or individualized dose recommendation can be inferred from logged consumption alone.
- **Daily Value is not a prescribed dose.** Canadian food-label DVs are contextual references, not individualized needs, upper intake limits, targets for supplements, or proof of optimality. Current punchcards include recorded supplement amounts only, not total food micronutrients. Creatine and caffeine have no equivalent label DV. Avoid treating completion as a health score.
- **Macros:** calculate from explicit label data and consumed gram weight. Optional user-input reference values are not prescribed intake targets. Missing foods/label values are unknown. No estimated meal should silently become an actual measurement.
- **Evidence tiers:** primary human studies and authoritative references for claims; reviews for context; expert commentary for hypotheses; user journal for subjective experiences; devices/labs for objective measurements with source and quality caveats. No fabricated studies or model parameters.
- **Privacy:** never place personal logs, profile, food photos, health information, credentials or raw private chat transcripts in the repository. The notes contain only project requirements and generalized decisions.
- **UI:** prioritize progressive disclosure, accessible native interactions, mobile readability, clear units and statuses; prefer one clear purpose per workspace.
- **Compatibility:** preserve stable compound IDs, local storage, backward-compatible backups, import quarantine, generated registry workflow, and existing regression coverage.

## 5. Known gaps and review priorities

These are review hypotheses / open work, not completed features.

1. **Browser visual QA:** desktop release-candidate avatar, daily punchcard, food-label dialog and both simulator charts verified locally; production Today screen verified. Remaining: mobile responsiveness, keyboard navigation, full journal/backup flows and real phone photo scanning. Automated mock-DOM tests are not visual QA.
2. **Daily workflow:** independently inspect date/time handling (historical date-only punches currently use local noon), unit conversion, DV interpretation, journal context, invalid inputs, duplicate records, undo/edit behavior, and that historical nutrition snapshots do not change if label metadata is updated.
3. **Food data:** design label editing, barcode scanner fallback, explicit serving units, source/verification status, nutrient coverage, missing values, and consent/privacy for photo interpretation. Current text parsing only matches exact stored names and explicit grams; unknown meals require manual data entry. No photo inference or external food database yet.
4. **Longitudinal analysis:** daily/weekly/monthly recorded trends, completeness and missingness, comparable units, date boundaries, source provenance and clear distinction between observational association and causal effects. Do not silently infer physiology.
5. **Scientific architecture:** independent review of creatine/caffeine data and assumptions; structured source/evidence records and reusable model interfaces; only add another compound model when scope, data and limitations are documented. No invented ceilings or extrapolation beyond supported windows.
6. **Wearables/labs:** future consent-based import, account permissions, deduplication, timestamp/timezone normalization, units, source labels, and robust security. No integration currently enabled.
7. **Deployment:** V5.3 is the live production baseline. Use a new development branch/PR for future application changes and seek approval before merging production.

Suggested order: browser QA and daily-workflow audit -> model/evidence adapter cleanup and longitudinal analysis -> richer food/meal capture -> additional reviewed models -> wearable/lab integration. The user can reprioritize.

## 6. Verification baseline

At V5.3, the developer ran the dependency-free `npm test` suite successfully (registry generation, syntax, model allowlisting, creatine calculations, caffeine reference calculations, mesh topology, observation grouping, navigation, actual punchcard/food/journal mock-DOM workflows, backup restoration and legacy migration). Vercel reported a successful build for the application commit listed above. Local browser QA confirmed the avatar, punchcard logging, label dialog, weighed-food math, and both simulator charts; no console errors observed during the tested flow. Vercel preview required login, but production V5.3 was refreshed and Today workspace visually verified after merge. Phone camera and mobile viewport QA are not yet verified. Re-run tests after changes; report what was actually verified.

Commands:
- `npm run build` — regenerate browser registry from canonical data.
- `npm test` — build and run all current checks.
- Open `index.html` or serve statically for real browser QA.

## 7. Chat decisions and development log

| Date | Entry | Decision / result |
| --- | --- | --- |
| 2026-12-18 | V1–V3 | Original schematic/avatar concept, personal intake ledger, independent registry and review gates. |
| 2026-12-19 onward | V4–V4.2 | Procedural avatar, caffeine reference example, measurement history and focused workspaces; production static-build config resolved. |
| 2026-12-31 | V5.0–V5.1 | Creatine dose/time scenarios and biopsy data; comparison of held-out group observations without refitting to them. |
| 2026-12-31 | V5.2 | Unify quantitative reference modules into the Simulator; consolidate navigation and put scientific detail behind disclosure. |
| 2026-12-31 | V5.3 | Add daily punchcard, personal food label/barcode library, weighed macros, exact text matching, optional personal macro references, sleep and subjective journal; add model adapter metadata. |
| 2026-12-31 | Collaboration | User requests shared notes so multiple agents can independently check work; create this file and link it from AGENTS.md. |
| 2026-12-31 | Production release | User approved #1: merge V5.3 before V5.4 longitudinal analysis. All tests passed; local real-browser checks passed; merged PR #1, Vercel production build successful and live Today workspace confirmed. No test records written to production. |
| 2026-12-31 | V5.4 UX direction | User requested a more intuitive, fun anime-inspired interface. Original martial-arts art and daily-first three-lane navigation; no existing franchise character, fabricated power, health score, or dose-goal gamification. Production remains V5.3 while the UI preview is reviewed. |

## 8. Independent agent review template (append entries below)

Review the actual code and relevant study sources rather than treating this file as proof. If assigned a review, start in read-only mode; don't modify files or deploy without the user's direction. Separate findings from suggestions and uncertainties. Avoid duplicate entries; reference previous reviews, and do not overwrite another agent's conclusions.

### Review: YYYY-MM-DD | Agent / reviewer | Topic

- **Reviewed version / commit:**
- **Scope:**
- **Files / evidence inspected:**
- **Finding(s):** severity (critical / high / medium / low), specific issue, evidence or reproduction, impact.
- **Recommendation(s):** actionable change; include trade-offs and dependencies.
- **Evidence status:** verified / assumption / uncertain / needs external verification.
- **Tests / visual checks actually run:**
- **Open questions for the user:**
- **Disposition:** open / accepted / rejected / resolved (link commit or rationale).

---

## 9. Handoff maintenance

At the end of each material implementation or decision, append a concise dated note (what changed, why, source/commit, what was verified, remaining blockers). Update current status and known gaps when facts change. Keep AGENTS.md for binding project conventions, this file for accumulated chat decisions and cross-agent review history, and the architecture/roadmap for detailed design. If an agent disagrees with a previous decision, record the reason and supporting evidence rather than silently deleting it.
