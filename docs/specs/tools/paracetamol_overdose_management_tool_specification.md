# Tool Specification: Paracetamol Overdose Management Tool

## 1. Overview & Theme
* **Purpose:** Assists clinicians in assessing acute paracetamol ingestion in children based on TOXBASE guidelines, determining whether to initiate N-acetylcysteine (NAC) and timing blood tests.
* **Development Note:** Requires iterative refinement with the client directly alongside the official TOXBASE guideline decision tree.

## 2. Inputs
| Input Field | Type | Required | Notes |
| :--- | :--- | :--- | :--- |
| **Time / Date of Overdose** | DateTime + Boolean | Yes | Includes an explicit **Yes / No** toggle/indicator for *"Are we within $4\text{ hours}$ of ingestion?"* |
| **Material Facts / Risk Factors** | Boolean (Yes / No) | Yes | Prompt to gather/confirm presence of relevant clinical risk factors ("material facts") |
| **Weight** | Numeric ($\text{kg}$) | Yes | Patient weight in kilograms |
| **Amount of Paracetamol Ingested** | Numeric ($\text{mg}$) | Yes | Total ingested dose in milligrams (used to calculate $\text{mg/kg}$ dose) |

## 3. Calculation Logic *(Preliminary — Subject to TOXBASE Iteration)*
1. Calculate ingested dose per kilogram:

$$\text{Dose per kg} = \frac{\text{Amount of Paracetamol (mg)}}{\text{Weight (kg)}}$$

2. Evaluate time elapsed since ingestion ($\le 4\text{ hours}$ vs. $> 4\text{ hours}$), ingested $\text{mg/kg}$ threshold, and presence of material risk factors against the TOXBASE acute paracetamol overdose protocol.

## 4. Outputs
* **Start NAC:** Clear **Boolean (`Yes` / `No`)** recommendation on whether to initiate N-acetylcysteine (NAC) immediately.
* **Blood Sampling Timing:** Clear instruction on **when to send bloods** (e.g., paracetamol levels, LFTs, INR, U&Es at the $4\text{-hour}$ post-ingestion mark or immediately if $> 4\text{ hours}$).

## 5. References
* **TOXBASE** – Paediatric Paracetamol Overdose Guidelines *(ensure direct TOXBASE reference/citation is displayed on screen; requires clinician/institutional login)*.