# Architecture

Current V5.4: static, local-first browser application, no external dependencies.

- **Registry:** JSON canonical dataset; generated JS supports offline file-mode operation.
- **Intake/observation ledger:** timestamped user-entered events persisted to localStorage; JSON export/import. The V3 storage format is preserved for compatibility.
- **Avatar mesh:** Canvas-based projection of procedural ring surfaces, depth sorting and shaded organ geometry. Anatomy, exterior, reference pathway, cellular and recent-intake views. Camera eases toward selected tissues; rotation is interactive. This is schematic, not patient-specific or medical-grade anatomy.
- **Mechanism layer:** reference-based organ associations. Imported additions are pending and cannot enable mappings.
- **Reference PK:** one reviewed example, caffeine. Plots normalized fraction of a hypothetical post-peak level using three published population half-life parameters. The formula is 0.5^(elapsed hours / half-life), with no dose, concentration, intake timestamp, organ response, personal forecast or confidence interval. Oral time-to-peak is separately displayed as a literature range, not treated as exact.
- **Evidence:** source types, scope and field-level links. Reviewed registry release required for mapping changes.
- **Scientific boundary:** no validated personal PK/PD or interaction model is enabled.

Future steps should use licensed, segmented medical models with documented provenance, validate rendering and user interpretation, and introduce separately validated pharmacokinetic models when suitable human data exist.

- **Observation history:** raw timestamped entries, numeric scatter points grouped by explicit type, unit and source, with separately marked intake events. Same window and historical cutoff as the avatar clock. No interpolation or causal inference; nonnumeric or unrecognized units remain in the table. Personal records remain local.

- **Workspace UI:** six focused panels with shared selection and local state; timeline controls are expandable. Canvas rendering pauses outside the avatar view.

- **Simulation engine:** allowlisted model catalog, shared Simulator workspace, and distinct educational creatine and caffeine modules. No registry import can activate a model; model selection does not read the intake ledger. Published group means are distinct from hypothetical scenario curves, cumulative arithmetic, and unsupported time periods. No personal data, recommendations or validated model activation. See CREATINE_REFERENCE.md.

- **Model adapter metadata:** each reviewed entry identifies its adapter, outcome metric, unit, time unit and validation status. The interface dispatches to a registered adapter; domain-specific math and evidence remain separate.
- **Daily check-in:** local-only V3-compatible optional daily object; pins, saved label foods, immutable nutrition snapshots per weighed entry, optional user-set macro references. Supplements share the actual intake ledger. Partial food-label DV comparisons are not individual targets. Sleep and notes use the observation ledger. Image preview and supported browser barcode detection are local; no automatic nutrition inference from photos. Typed meals require exact saved foods and weights, then confirmation.
- **Evidence tiers:** primary human research and authoritative regulatory references support quantitative reference data; reviews contextualize evidence; named expert commentary or podcast perspectives may guide research questions but do not set dose recommendations or model parameters. Self-reported journal and wearable observations remain separate from reference mechanisms and validation evidence.
- **V5.4 interface:** Today is the entry workspace with three explicitly selectable logging areas (Compounds, Nutrition, Recovery). Daily counters are factual entry counts, not performance or physiology scores. Original martial-arts-style character illustration is decorative and separate from schematic anatomy. A warm action accent complements teal data/reference cues; all storage, calculations and scientific limits remain unchanged.
