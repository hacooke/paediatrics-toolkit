/**
 * Age normalization utility for growth charts.
 * Handles age input conversion, gestation correction, and display formatting.
 */

// Custom error class for growth chart errors
export class GrowthChartError extends Error {
  readonly code: string;
  constructor(code: string, message: string) {
    super(message);
    this.name = 'GrowthChartError';
    this.code = code;
  }
}

// Error codes
export const enum ErrorCode {
  INVALID_DOBDATE = 'ERR_INVALID_DOBDATE',
  INVALID_AGE_INPUT = 'ERR_INVALID_AGE_INPUT',
  GESTATION_RANGE = 'ERR_GESTATION_RANGE',
}

/**
 * Normalize age input to days and corrected age.
 * Handles:
 *   (a) numeric age with unit selector (days/weeks/months/years → convert to days)
 *   (b) DoB date → ageInDays
 *   (c) gestation correction: correctedAgeDays = ageDays - (40 - gestationWeeks) * 7
 *       ONLY applied when chronological ageDays <= 730 (2 years).
 *       Chronological age is NOT clamped.
 *
 * @param ageInput - Numeric age {value, unit} or DoB {type: 'dob', dob, tob}
 * @param gestationWeeks - Gestation at birth (24-42). If undefined/0, no correction applied.
 * @param _sex - Sex ('M' or 'F'), for future use (not used in basic correction)
 * @param _downSyndrome - Whether Down Syndrome, for future use
 * @returns { ageDays, correctedAgeDays, displayAge, ageUnit }
 */
export function normalizeAge(
  ageInput: { value: number; unit: 'days' | 'weeks' | 'months' | 'years' } | { type: 'dob'; dob: string; tob?: string },
  gestationWeeks: number | undefined,
  _sex: 'M' | 'F' | 'Unknown' = 'Unknown',
  _downSyndrome: boolean = false
): { ageDays: number; correctedAgeDays: number; displayAge: string; ageUnit: 'days' | 'weeks' | 'months' | 'years' } {
  let ageDays: number;
  let ageUnit: 'days' | 'weeks' | 'months' | 'years';

  // Handle numeric age with unit
  if ('value' in ageInput && 'unit' in ageInput) {
    const { value, unit } = ageInput;
    ageUnit = unit;

    const unitToDays: Record<'days' | 'weeks' | 'months' | 'years', number> = {
      days: 1,
      weeks: 7,
      months: 30.44, // average month length
      years: 365.25,
    };

    ageDays = value * unitToDays[unit];
  }
  // Handle DoB date
  else if ('type' in ageInput && ageInput.type === 'dob' && ageInput.dob) {
    const dob = new Date(ageInput.dob);
    if (Number.isNaN(dob.getTime())) {
      throw new GrowthChartError(
        ErrorCode.INVALID_DOBDATE,
        `Invalid date of birth: ${ageInput.dob}`
      );
    }

    const now = new Date();
    ageDays = Math.max(0, Math.floor((now.getTime() - dob.getTime()) / 86400000));
    ageUnit = 'days';
  } else {
    throw new GrowthChartError(
      ErrorCode.INVALID_AGE_INPUT,
      'Invalid age input format'
    );
  }

  // Apply gestation correction ONLY when chronological age <= 730 days (2 years)
  // Per RCPCH/UK-WHO: correction stops at 2 years chronological age
  let correctedAgeDays = ageDays;
  if (gestationWeeks && gestationWeeks >= 24 && gestationWeeks <= 42 && ageDays <= 730) {
    const correctionDays = (40 - gestationWeeks) * 7;
    correctedAgeDays = ageDays - correctionDays;
  }

  // Clamp corrected age to max 2 years (730 days) per RCPCH spec
  // But do NOT clamp chronological age itself
  const maxCorrected = 730;
  if (correctedAgeDays > maxCorrected) {
    correctedAgeDays = maxCorrected;
  }
  // If corrected age would be negative (extremely preterm + early measurement), floor at 0
  if (correctedAgeDays < 0) {
    correctedAgeDays = 0;
  }

  // Determine display age from corrected age
  const displayAge = formatAgeDisplay(correctedAgeDays);
  const _ageUnitUsed = ageUnit;
  void _ageUnitUsed;

  return {
    ageDays,
    correctedAgeDays,
    displayAge,
    ageUnit,
  };
}

/**
 * Format age in days to display string.
 * - 0-24 months: display as months (e.g., "12m")
 * - 2-18 years: display as years (e.g., "5y")
 * - < 1 month: display as days (e.g., "5d")
 */
export function formatAgeDisplay(ageDays: number): string {
  if (ageDays <= 0) return '0m';

  const months = ageDays / 30.44;

  if (months < 1) {
    const days = Math.round(ageDays);
    return `${days}d`;
  }

  if (months <= 24) {
    const m = Math.round(months * 10) / 10;
    return `${m}m`;
  }

  const years = ageDays / 365.25;
  const y = Math.round(years * 10) / 10;
  return `${y}y`;
}

/**
 * Validate gestation weeks range.
 * Throws GrowthChartError if invalid.
 * Returns true if valid.
 */
export function validateGestationWeeks(weeks: number): boolean {
  if (weeks < 24 || weeks > 42) {
    throw new GrowthChartError(
      ErrorCode.GESTATION_RANGE,
      `Gestation weeks must be between 24 and 42, got ${weeks}`
    );
  }
  return true;
}