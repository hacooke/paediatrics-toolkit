# Tool Specification: Paediatric Blood Pressure Percentile Tool

## 1. Overview & Theme
* **Purpose:** Evaluates paediatric systolic and diastolic blood pressure against age-, sex-, and height-adjusted normative distributions to screen for hypertension (HTN).
* **Scope:** Focused strictly on **hypertension (HTN)** screening (hypotension thresholds are out of scope).

## 2. Inputs
| Input Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| **Sex** | Categorical (Male / Female) | Yes | Required for normative lookup |
| **Age** | Numeric (years) | Yes | Patient age in years |
| **Height** | Numeric + Unit toggle | Yes | Accepts either absolute height in **$\text{cm}$** (converted internally to height percentile) or direct **height percentile** |
| **Blood Pressure (BP)** | Numeric ($\text{mmHg}$) | Yes | **Systolic BP** and **Diastolic BP** |

## 3. Calculation & Lookup Logic
1. **Height Percentile Resolution:** If height is entered in $\text{cm}$, convert it to the corresponding height percentile for the patient's age and sex.
2. **Normative Lookup:** Query the NHLBI paediatric blood pressure reference tables using `(Sex, Age, Height Percentile)` to obtain the BP percentile distribution ($50\text{th}$, $90\text{th}$, $95\text{th}$, $99\text{th}$ percentiles).
3. **Classification:** Determine the exact BP percentile (and percentile bracket) for both Systolic and Diastolic readings.

## 4. Outputs & Risk Stratification
* **BP Distribution Graph:**
  * Displays the normative BP distribution curve/bands for the given sex, age, and height.
  * Plots a clear marker indicating where the patient's input BP falls.
  * Explicitly labels which percentile bands the reading falls between.
    * Include estimate of exact percentile based on curve (marked as an estimate).
* **Colour-Coded Hypertension Classification:**

| BP Percentile | Colour Code |
| :--- | :--- |
| $\ge 99\text{th}$ percentile | **Red** |
| $\ge 95\text{th}$ percentile ($95\text{th}\text{--}98\text{th}$) | **Dark Amber** |
| $\ge 90\text{th}$ percentile ($90\text{th}\text{--}94\text{th}$) | **Yellow** |
| $< 90\text{th}$ percentile | **Green** |

## 5. References
* [NHLBI: Blood Pressure Levels for Boys and Girls by Age and Height Percentile (PDF)](https://www.nhlbi.nih.gov/files/docs/guidelines/child_tbl.pdf)
