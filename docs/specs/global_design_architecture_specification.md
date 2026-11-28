# Global Design & Architecture Specification: Paediatrics Toolkit

## 1. Overview
The **Paediatrics Toolkit** is a web application comprising a collection of independent clinical calculation tools. Each tool takes numerical and categorical inputs and provides clear, guideline-backed clinical outputs.

## 2. Visual Theme & UI Principles
* **Individual Tool Identity:** Each calculation tool must have its own distinct colour scheme to visually differentiate modules (e.g., Blue for Fluids, Yellow for Jaundice).
* **Thematic Styling:** Tools targeted at neonates/infants (such as *Jaundice* and *Percentage Weight Loss*) should incorporate a cohesive "baby theme."
* **Illustrations & Tone:** 
  * The interface should feel approachable, clean, and "cute" without compromising clinical clarity.
  * Include fun, context-appropriate illustrations tailored to required clinical actions (e.g., for *Jaundice*, babies relaxing wearing sunglasses to evoke phototherapy / blue light vibes).
* **Usability:**
  * **Easy Inputs:** Streamlined, intuitive form controls with sensible defaults and flexible units where appropriate.
  * **Simple, Clear Outputs:** High-visibility results with colour-coded risk stratification and actionable guidance.

## 3. Global Compliance & Safety Requirements
* **Guideline Attribution:** Every tool screen must explicitly display and link to the clinical guideline or resource upon which its logic is based.
* **Mandatory Clinical Disclaimer:** A prominent disclaimer reminding clinicians to **always verify results against official guidelines** must be visible on every page of the application.