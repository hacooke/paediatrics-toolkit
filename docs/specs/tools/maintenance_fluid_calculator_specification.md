# Tool Specification: Maintenance Fluid Calculator (Holliday-Segar)

## 1. Overview & Theme
* **Purpose:** Calculates daily maintenance fluid volume and hourly infusion rates for paediatric patients using the Holliday-Segar formula.
* **Visual Theme:** Blue colour scheme.

## 2. Inputs
| Input Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| **Weight** | Numeric ($\text{kg}$) | Yes | Patient body weight in kilograms |
| **Maintenance Percentage** | Preset Radio + Numeric ($\%$) | Yes | Quick-select presets for **Full ($100\%$)** or **Half ($50\%$)**, plus an **Other** option allowing custom percentage entry (not required to be less than 100%) |

## 3. Calculation Logic
First, calculate the $100\%$ daily maintenance fluid volume ($V_{100}$) using the **Holliday-Segar formula**:
* **$100\text{ mL/kg/day}$** for the first $10\text{ kg}$ of body weight
* **$50\text{ mL/kg/day}$** for the second $10\text{ kg}$ of body weight ($10\text{ kg}$ to $20\text{ kg}$)
* **$20\text{ mL/kg/day}$** for any remaining weight above $20\text{ kg}$

$$V_{100} = \begin{cases} 100 \times W & \text{if } W \le 10 \\ 1000 + 50 \times (W - 10) & \text{if } 10 < W \le 20 \\ 1500 + 20 \times (W - 20) & \text{if } W > 20 \end{cases}$$

Next, apply the selected maintenance percentage ($P$):

$$\text{Total Volume per Day} = V_{100} \times \frac{P}{100}$$

$$\text{Hourly Rate} = \frac{\text{Total Volume per Day}}{24}$$

## 4. Outputs
* **Total Volume / Day:** Displayed in $\text{mL/day}$.
* **Infusion Rate / Hour:** Displayed in $\text{mL/hr}$.

## 5. References
* Standard Holliday-Segar Paediatric Maintenance Fluid Guidelines *(ensure official guideline link is displayed on screen)*.
* [NICE guideline](https://www.nice.org.uk/guidance/ng29/chapter/recommendations)
