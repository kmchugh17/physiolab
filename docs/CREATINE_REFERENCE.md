# Creatine reference simulator (V5.1)

## Scientific status
Educational research comparison only; no clinically or independently validated PK/PD model. No personal health attributes, doses, or observation logs enter this module. The quantitative outcome is change in group-mean muscle total creatine relative to its own baseline, not grams of creatine retained in the body or measured individual saturation.

## Source data
Hultman et al., Muscle creatine loading in men, J Appl Physiol. 1996;81:232–237, DOI 10.1152/jappl.1996.81.1.232 (https://pubmed.ncbi.nlm.nih.gov/8828669/). Thirty-one healthy male participants across four experiments. Groups 1–3 used vastus lateralis biopsies. Table 1 total Cr is free creatine + phosphocreatine means; Table 2 supplies total Cr directly. Units mmol/kg dry muscle.

- Group 1, loading then cessation, n=6, completed days 0/6/20/34: 123.37, 145.12, 139.25, 132.39.
- Group 2, loading then maintenance, n=9, same completed days: 119.45, 143.63, 144.28, 143.07.
- Group 3, 3 g/day, n=9, completed days 0/14/28: 121.76, 136.54, 142.04.
- The 20 g/day baseline and day-six anchor are calculated from the group 1 and group 2 sample-size-weighted means. The reported biopsy dates 7/21/35 correspond to 6/20/34 completed days. No uncertainty interval is reconstructed from the marginal standard errors.

## Illustration
Assume a common arbitrary ceiling C in {22,25,30} percent above starting muscle total creatine. For each endpoint yi at day ti, ki=-ln(1-yi/C)/ti. Interpolate the log rate against log dose between 3 g/day (28-day endpoint) and 20 g/day (six-day endpoint). Calculate y(t)=C*(1-exp(-k*t)). The 14-day study measurement is not fitted; differences illustrate model inadequacy. The 5 and 10 g/day curves are unvalidated, not measured. Dose-day comparisons do not account for divided doses, body size, diet, or formulation beyond the source. Maintenance/cessation use straight-line interpolation between group mean points, not the exponential model.

Limits: 28 days for 3/5/10 g/day comparison, 6 days for continuous 20 g/day, 34 days for loading followed by maintenance or cessation. These are study-scope/illustration limits, NOT safe durations. Scheduled intake is exact arithmetic through day 365; tissue estimate stays missing beyond the limits. Do not infer retained grams, tissue saturation thresholds, organ function, cognitive effects or risks.

## Held-out evidence check (V5.1)
- Same-study holdout: Hultman group 3 day 14, n=9, 136.54/121.76 relative change; not statistically independent of the fitted day-28 endpoint.
- Separate-study holdout: Preen et al., 2003, PMID 12660409, DOI 10.1123/ijsnem.13.1.97 (https://pubmed.ncbi.nlm.nih.gov/12660409/). Eighteen active men, three equal arms. Creatine-only arm (n=6), 20 g/day divided into four 5 g doses for five days, increased mean muscle total creatine by 16% (rounded reported percentage). No refitting.
- Glucose-plus-creatine and exercise-plus-creatine arms increased by 25% and 18%; co-intervention arms are contextual observations, not dose-only comparisons.
- Casey et al., 1996 (https://pubmed.ncbi.nlm.nih.gov/8760078/), n=9 men, 20 g/day for five days: absolute mean increase 23.1 +/- 4.7 mmol/kg dry muscle; excluded from relative comparison because the abstract does not give baseline.
- Report scenario minus observed in percentage points with range across three illustrative ceilings, not a confidence interval. Two group means cannot establish generalization, individual accuracy or clinical validity. No new dose curves or safety thresholds inferred.

## Next validation work
Transcribe independent trial time points with original dose/formulation and participant scope; compare residuals; investigate between-subject variability and mass balance; require independent review before adding any quantitative model to the canonical compound registry. Keep user-facing source versioning and unknowns visible.

Additional context: https://doi.org/10.1016/j.aehs.2024.05.002 ; https://ods.od.nih.gov/factsheets/ExerciseAndAthleticPerformance-HealthProfessional/ .
