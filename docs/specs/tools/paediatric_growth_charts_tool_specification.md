# Tool Specification: Paediatric Growth Charts Tool

## 1. Overview & Theme
* **Purpose:** Plots single or longitudinal anthropometric measurements (height/length, weight, head circumference) against UK-WHO and Down Syndrome percentile reference curves, accounting for gestational correction.

## 2. Inputs
| Input Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| **Sex** | Categorical (Male / Female) | Yes | Determines sex-specific percentile dataset |
| **Down Syndrome** | Boolean (Yes / No) | Yes | Switches reference dataset to UK-WHO Down Syndrome charts ($0\text{--}18\text{ years}$) |
| **Age / DoB** | Date or Numeric + Unit | Yes | Flexible age input supporting **days, weeks, months, or years**, or calculated from DoB |
| **Gestation at Birth** | Numeric (weeks) | No | Optional; if supplied (for preterm infants), calculate **corrected gestational age** to plot on charts |
| **Height / Length** | Numeric ($\text{cm}$) | Conditional* | *At least 1 of Height, Weight, or Head Circumference must be supplied* |
| **Weight** | Numeric ($\text{kg}$) | Conditional* | *At least 1 of Height, Weight, or Head Circumference must be supplied* |
| **Head Circumference** | Numeric ($\text{cm}$) | Conditional* | *At least 1 of Height, Weight, or Head Circumference must be supplied* |
| **Multiple Timepoints** | Array of entries | No | Support entering measurements across multiple ages to visualize growth trends over time |

## 3. Calculation & Data Logic
1. **Age Normalization & Correction:** Convert input age (days/weeks/months/years) into a standardized age axis. If gestation $< 40\text{ weeks}$ is provided, compute corrected gestational age according to RCPCH guidelines.
2. **Dataset Selection:** Select the appropriate percentile curves based on **Sex**, **Age Range** ($0\text{--}4\text{ years}$ vs. $2\text{--}18\text{ years}$), and **Down Syndrome** status.
3. **Selective Rendering:** Users may provide $1$, $2$, or all $3$ anthropometric parameters. Only render output charts for the parameters that were supplied.

## 4. Outputs
* **Individual Growth Charts:** Separate chart generated for each supplied measurement (**Height vs. Age**, **Weight vs. Age**, **Head Circumference vs. Age**).
* **Chart Elements:**
  * Standard UK-WHO / RCPCH percentile curve lines.
  * Plotted patient data point(s) connected across time if multiple ages are entered.
  * Clear display of the exact numerical values provided and their corresponding centile positions.

## 5. References
* [Geeky Medics: Paediatric Growth Chart Documentation – OSCE Guide](https://geekymedics.com/paediatric-growth-chart-documentation-osce-guide/)
* [RCPCH: UK-WHO Growth Charts – 0–4 Years](https://www.rcpch.ac.uk/resources/uk-who-growth-charts-0-4-years)
* [RCPCH: UK-WHO Growth Charts – 2–18 Years](https://www.rcpch.ac.uk/resources/uk-who-growth-charts-2-18-years)
* [RCPCH: UK-WHO Growth Charts – Down Syndrome (0–18 Years)](https://www.rcpch.ac.uk/resources/uk-who-growth-charts-down-syndrome-0-18-years)