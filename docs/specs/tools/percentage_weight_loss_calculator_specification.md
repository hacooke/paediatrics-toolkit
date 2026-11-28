# Tool Specification: Percentage Weight Loss Calculator

## 1. Overview & Theme
* **Purpose:** Calculates neonatal percentage weight loss relative to birth weight to assess feeding adequacy and hydration status.
* **Visual Theme:** Baby theme. *(TBD: Specific accent colour scheme to be confirmed with client).*

## 2. Inputs
| Input Field | Variable | Type | Required | Notes |
| :--- | :--- | :--- | :--- | :--- |
| **Birth Weight** | $BW$ | Numeric | Yes | Consistent weight unit (e.g., $\text{g}$ or $\text{kg}$) |
| **Current Weight** | $CW$ | Numeric | Yes | Must match unit of Birth Weight |

## 3. Calculation Logic
The percentage weight loss ($\%WL$) is calculated using the formula:

$$\%WL = \frac{BW - CW}{BW} \times 100$$

## 4. Outputs & Thresholds
The UI should remain minimal and display the calculated $\%WL$ prominently inside a status indicator box whose colour reflects clinical severity:

| Percentage Weight Loss ($\%WL$) | Status Colour |
| :--- | :--- |
| $< 10\%$ | **Green** |
| $[10\%, 12.5\%)$ *(i.e., $\ge 10\%$ and $< 12.5\%$)* | **Amber** |
| $\ge 12.5\%$ | **Red** |

## 5. UI Layout Notes
* **Full UI Simple:** Keep the layout clean and single-screen—input boxes (`BW`, `CW`) alongside a prominent, colour-coded output card displaying `% WL`.

## 6. References
* *No specific URL provided in initial notes; ensure local/NICE neonatal weight loss guideline reference is added to the screen footer.*