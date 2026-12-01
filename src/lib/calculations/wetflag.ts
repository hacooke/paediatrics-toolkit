/**
 * WETFLAG Paediatric Emergency Calculator
 * Pure functions for testability and reusability.
 * Valid strictly for children aged 1 to 10 years.
 */

export interface WetflagInput {
  ageYears: number;
  weightKg?: number; // optional - if not provided, estimated from age
}

export interface WetflagOutput {
  weightKg: number;
  estimated: boolean;
  energyJ: number;
  tubeSizeMm: number;
  fluidMl: number;
  lorazepamMg: number;
  adrenalineMcg: number;
  adrenalineMl: number;
  glucoseMl: number;
}

/**
 * Calculate estimated weight from age (years) using WETFLAG formula:
 * W_est = (Age_yr + 4) × 2
 * @param ageYears - Age in years (1-10)
 * @returns Estimated weight in kg
 */
export function calculateEstimatedWeight(ageYears: number): number {
  return (ageYears + 4) * 2;
}

/**
 * Compute all WETFLAG outputs from input parameters.
 * @param input - Age (required) and optional weight
 * @returns All calculated resuscitation parameters
 * @throws Error if age is outside valid range (1-10)
 */
export function computeWetflag(input: WetflagInput): WetflagOutput {
  if (input.ageYears < 1 || input.ageYears > 10) {
    throw new Error('Age must be between 1 and 10 years');
  }

  const estimated = input.weightKg === undefined || input.weightKg === null;
  const weightKg = estimated ? calculateEstimatedWeight(input.ageYears) : input.weightKg!;

  if (weightKg <= 0) {
    throw new Error('Weight must be greater than 0');
  }

  // All calculations based on weight (actual or estimated)
  const energyJ = 4 * weightKg;
  const tubeSizeMm = input.ageYears / 4 + 4;
  const fluidMl = 10 * weightKg;
  const lorazepamMg = 0.1 * weightKg;
  const adrenalineMcg = 10 * weightKg;
  const adrenalineMl = 0.1 * weightKg; // 1:10,000 concentration = 0.1 mL/kg
  const glucoseMl = 2 * weightKg;

  return {
    weightKg: Math.round(weightKg * 10) / 10,
    estimated,
    energyJ: Math.round(energyJ * 10) / 10,
    tubeSizeMm: Math.round(tubeSizeMm * 10) / 10,
    fluidMl: Math.round(fluidMl * 10) / 10,
    lorazepamMg: Math.round(lorazepamMg * 10) / 10,
    adrenalineMcg: Math.round(adrenalineMcg * 10) / 10,
    adrenalineMl: Math.round(adrenalineMl * 10) / 10,
    glucoseMl: Math.round(glucoseMl * 10) / 10,
  };
}

/**
 * Validate WETFLAG input.
 * Returns array of error messages (empty if valid).
 * @param input - Age and optional weight
 * @returns Array of validation error messages
 */
export function validateWetflag(input: WetflagInput): string[] {
  const errors: string[] = [];

  if (input.ageYears === undefined || input.ageYears === null || Number.isNaN(input.ageYears)) {
    errors.push('Age is required');
  } else if (input.ageYears < 1 || input.ageYears > 10) {
    errors.push('Age must be between 1 and 10 years');
  }

  if (input.weightKg !== undefined && input.weightKg !== null && !Number.isNaN(input.weightKg)) {
    if (input.weightKg <= 0) {
      errors.push('Weight must be greater than 0');
    }
  }

  return errors;
}