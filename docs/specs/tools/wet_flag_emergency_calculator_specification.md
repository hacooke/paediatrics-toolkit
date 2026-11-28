# Tool Specification: WETFLAG Paediatric Emergency Calculator

## 1. Overview & Theme
* **Purpose:** Rapidly computes estimated weight, defibrillation energy, endotracheal tube size, fluid bolus, and emergency drug doses for paediatric resuscitation.
* **Target Population:** Valid strictly for children aged **$1$ to $10\text{ years}$**.

## 2. Inputs
| Input Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| **Age** | Numeric (years) | Yes | Valid range: $1$ to $10\text{ years}$ (enforce validation/warning outside this range) |
| **Weight** | Numeric ($\text{kg}$) | No | Optional; if supplied, overrides estimated weight for all downstream calculations |

## 3. Calculation Logic
* **Weight Selection Rule:** Use the user-supplied **actual weight** if provided; otherwise, fall back to the age-based estimated weight ($W_{\text{est}}$).

| Parameter | Formula | Notes / Units |
| :--- | :--- | :--- |
| **W**eight (if not supplied) | $W_{\text{est}} = (\text{Age}_{\text{yr}} + 4) \times 2$ | Displayed in $\text{kg}$ |
| **E**nergy (Defibrillation) | $\text{Energy} = 4 \times W$ | $4\text{ J/kg}$ (Joules) |
| **T**ube Size (Endotracheal) | $\text{Tube Size} = \frac{\text{Age}_{\text{yr}}}{4} + 4$ | Uncuffed internal diameter ($\text{mm}$) |
| **F**luid (Bolus) | $\text{Fluid} = 10 \times W$ | $10\text{ mL/kg}$ |
| **L**orazepam | $\text{Lorazepam} = 0.1 \times W$ | $0.1\text{ mg/kg}$ |
| **A**drenaline ($1:10,000$) | $\text{Dose} = 10 \times W$ **OR** $\text{Vol} = 0.1 \times W$ | $10\text{ }\mu\text{g/kg}$ or $0.1\text{ mL/kg}$ *(See critical display rule below)* |
| **G**lucose ($10\%$) | $\text{Glucose} = 2 \times W$ | $2\text{ mL/kg}$ |

## 4. Critical Display Requirement
* **Adrenaline Unit Convention:** The microgram unit for Adrenaline **must ALWAYS be displayed as `mcg`** rather than $\mu\text{g}$ (per clinical convention for medics to prevent dosing errors).

## 5. References
* Resuscitation Council UK (RCUK) Paediatric Advanced Life Support / WETFLAG Guidelines *(ensure official guideline reference is displayed on screen)*.
