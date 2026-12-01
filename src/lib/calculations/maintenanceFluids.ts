/**
 * Holliday-Segar Maintenance Fluid Calculations
 * Pure functions for testability and reusability.
 */

export interface MaintenanceInput {
  weightKg: number;
  maintenancePercent: number;
}

export interface MaintenanceOutput {
  totalVolumePerDay: number;
  hourlyRate: number;
}

/**
 * Calculate 100% daily maintenance volume (V100) using Holliday-Segar formula.
 * @param weightKg - Patient weight in kilograms (must be > 0)
 * @returns Daily volume in mL at 100% maintenance
 * @throws Error if weightKg <= 0
 */
export function calculateHollidaySegar(weightKg: number): number {
  if (weightKg <= 0) {
    throw new Error('Weight must be greater than 0');
  }

  if (weightKg <= 10) {
    return 100 * weightKg;
  }

  if (weightKg <= 20) {
    return 1000 + 50 * (weightKg - 10);
  }

  return 1500 + 20 * (weightKg - 20);
}

/**
 * Compute maintenance fluid outputs from input parameters.
 * @param input - Weight and maintenance percentage
 * @returns Total volume per day and hourly infusion rate (both rounded to 1 decimal)
 */
export function computeMaintenance(input: MaintenanceInput): MaintenanceOutput {
  const v100 = calculateHollidaySegar(input.weightKg);
  const totalVolumePerDay = v100 * (input.maintenancePercent / 100);
  const hourlyRate = totalVolumePerDay / 24;

  return {
    totalVolumePerDay: Math.round(totalVolumePerDay * 10) / 10,
    hourlyRate: Math.round(hourlyRate * 10) / 10,
  };
}