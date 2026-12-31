# V4 implementation notes

## Visual changes
- Connected tapered mesh surfaces for torso, head and limbs, with 3D orbit projection.
- Depth-shaded, simplified organ meshes and reference highlights.
- Camera easing to selected tissue; reset to whole-body view.
- These are procedural approximations, not anatomical scans or clinical-grade assets.

## First reference time course
Source: Antonio et al., "Common questions and misconceptions about caffeine supplementation: what does the scientific evidence really show?" https://pmc.ncbi.nlm.nih.gov/articles/PMC10930107/

The review reports a mean plasma elimination half-life of approximately 5 h, a range of 1.5–9.5 h, and oral time to peak of 15–120 min. The UI draws a mathematical illustration from a hypothetical peak of 100%, using exponential half-life decay. No dose, individual characteristics or registered consumption events are inputs. The curves are not observed population percentiles, a confidence interval, or measured concentrations. An imported or pending record cannot activate the chart.

## Tests
- Existing logging/observation/registry tests and V2-to-V3 migration.
- Mesh topology and finite vertex coordinates.
- Reference-model gating, half-life arithmetic, monotonic decay and ordering of scenario curves.
- This is not independent scientific or clinical validation.
