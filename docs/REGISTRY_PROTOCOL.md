# PhysioLab V3 — Registry development protocol

## Current release
- 138 ingredient/compound entries; 47 qualitative reference mappings and 91 pending review.
- No validated personal pharmacokinetic (PK), pharmacodynamic (PD), or interaction model.
- Caffeine is a proof-of-structure population PK record with a cited range and context; those quantities do not drive the avatar.
- The term "compound" in the interface includes some preparations, mixtures, nutrients, and microorganisms. They must not be treated as single molecules.

## Independent layers
1. **Registry:** immutable stable ID for each compound or identifiable preparation; identities, forms, aliases, references, mappings, and quantitative study data.
2. **Intake event:** compound ID, actual amount, unit, actual time, formulation and optional notes. No recommended dose or safety inference.
3. **Observation:** timestamp, instrument or manual source, value and unit; distinguish measured, reported and derived data.
4. **Model:** separately versioned, tested model with applicability limits and explicit assumptions. Do not activate a model simply because a reference number exists.
5. **Avatar:** reads only approved qualitative mappings or appropriately validated model outputs. Unknown remains unknown.

## Registry fields

| Field | Meaning |
|---|---|
| id | Stable unique key; never reuse for a different chemical/formulation. |
| name, aliases, category, record_type | Searchable identity; distinguish mixtures and preparations from single compounds. |
| formulation, route | Explicitly specify the relevant form/administration; null where not established. |
| review_status | mapped_reference or pending_review. Mapping does not mean efficacy validated. |
| organs | Anatomical highlight keys; empty for pending, not proof of no effect. |
| role, action, mechanism.target, mechanism.summary | Qualitative description and molecular target/pathway where known. |
| adme.absorption, distribution, metabolism_elimination | Reference descriptions only; null if not populated. |
| adme.half_life, tmax, bioavailability | Context-specific source-linked values, not individual predictions; null rather than guessed. |
| biomarkers | Relevant observational variables, not predicted changes. |
| evidence | Source, evidence type and scope. |
| field_evidence | Source links supporting specific populated fields. |
| interactions, interaction_status | Unknown/not assessed until specific pairs, formulations, route, evidence and outcome have been reviewed. Empty does not mean safe. |
| pk_model | Null until independently tested. |
| custom | Compatibility flag: true means log-only/pending, false means qualitative mapping enabled. |

## Adding 100, 1,000 or more entries

1. Create canonical identifiers and synonyms; use external IDs (e.g., PubChem CID, ChEBI ID, or label identifier) only after resolving the exact chemical/form.
2. Capture original research, authoritative reviews, and authoritative monographs; preserve each source's population, preparation, administration route, measurement method, and uncertainty.
3. Add the ingredient as pending_review first. Do not use the existence of a catalogue entry as evidence of a mechanism.
4. Populate specific fields only when the source supports them; use null when not established. Candidate records may include notes, but cannot activate tissue highlights.
5. Review ingredient/form identity, mechanism vs observed endpoint, applicability, data quality, organ mapping, and possible interactions. Explicitly distinguish in-vitro findings, animal studies, human clinical studies, and human PK measurements.
6. Promote manually to mapped_reference only in a reviewed registry release. Separately validate models before permitting individual projections. Preserve version history.
7. Merge new catalogue names through the Registry import interface; imported additions are deliberately log-only and cannot overwrite curated mappings. A reviewed update of an existing mapping requires a new curated release, not a user import.
8. Preserve logs by stable identifier. Use Export data to back up personal information and Export complete registry JSON for the separate scientific catalogue.

## Suggested next release
- Expand reviewed mechanisms first for compounds the user actually logs, rather than pursuing arbitrary catalogue size.
- Build normalized tables for substances, formulations, evidence, pharmacokinetic observations, mechanistic edges, interactions, biomarkers, and model versions.
- Add an evidence-review queue and automated duplicate, schema, URL, unit, and applicability checks.
- Introduce reference-only time curves with uncertainty bands for compounds having appropriate human PK studies; validate them separately from personal biomarker observations.
- Add measured wearable data or lab observations only with consent and provenance. Keep extrapolations visibly distinct from observations.

This is an educational research and logging system. It does not check contraindications, identify safe doses, determine physiology from consumption, or make treatment recommendations.
