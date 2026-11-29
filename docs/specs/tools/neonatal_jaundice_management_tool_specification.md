# Tool Specification: Neonatal Jaundice Management Tool

## 1. Overview & Theme
* **Purpose:** Calculates postnatal age in hours, plots serum bilirubin levels against NICE treatment thresholds, and provides a clear clinical action plan.
* **Visual Theme:** Yellow colour scheme with a baby theme (e.g., illustrations of babies relaxing with sunglasses on for phototherapy / blue light vibes).

## 2. Inputs
| Input Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| **Date of Birth (DoB)** | Date | Yes | Used to calculate postnatal age |
| **Time of Birth (ToB)** | Time | Yes | Used to calculate exact age in hours |
| **Gestation** | Boolean / Selection | Yes | Specified as $\ge 38\text{ weeks}$ or $< 38\text{ weeks}$ (or exact weeks mapped to this threshold) |
| **Bilirubin Measurement(s)** | Numeric (plus timestamp) | Yes | Must support **multiple measurements** over time to track trends |

## 3. Calculation & Plotting Logic
1. **Postnatal Age:** Compute exact age in hours at the time of each bilirubin measurement using `DoB`, `ToB`, and measurement timestamp.
2. **Threshold Lookup:** Retrieve the two NICE treatment threshold curves (Phototherapy threshold and Exchange Transfusion threshold) corresponding to the infant's gestational age category.
3. **Comparison:** Compare the plotted `(Age in hours, Bilirubin)` point(s) against both threshold lines and calculate the proximity (delta) to each threshold.

## 4. Outputs
* **Interactive / Visual Chart:**
  * **X-axis:** Postnatal age (hours).
  * **Y-axis:** Serum bilirubin level.
  * **Threshold Lines & Shading:**
    * Lower threshold line (**Yellow line**) with **shaded yellow** region above it (Phototherapy zone).
    * Upper threshold line (**Red line**) with **shaded red** region above it (Exchange transfusion zone).
  * **Plotted Data:** Displays all entered bilirubin measurements against the curves.
* **Proximity Indicator:** Explicit text stating how close the latest bilirubin reading is to the phototherapy and exchange transfusion thresholds.
* **Action Plan:** Clear, guideline-derived clinical next steps based on which zone the measurement falls into.

## 5. Data Persistence (Open Requirement)
* Clinicians frequently return the next day to enter follow-up bilirubin values for the same patient.
* **Technical Consideration:** Determine whether to implement local browser storage/cookies or an exportable/importable local data file (ensuring patient confidentiality/no PII stored insecurely).
  * Note: this has been determined not necessary, at least for initial implementation, to ensure compliance with guidelines

## 6. References
* [NICE Guideline CG98: Jaundice in newborn babies under 28 days – Measuring and monitoring bilirubin thresholds before and during phototherapy](https://www.nice.org.uk/guidance/cg98/chapter/Recommendations#measuring-and-monitoring-bilirubin-thresholds-before-and-during-phototherapy)
