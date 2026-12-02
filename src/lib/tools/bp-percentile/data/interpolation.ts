/**
 * Interpolation helpers for the BP Percentile tool.
 *
 * - bilinearLookup: interpolate NHLBI BP table across age (fractional) and height percentile
 * - normalCDF: erf-based standard normal CDF
 * - clamp: utility
 */

import { erf } from './height-data';
import { nhlbiTables, type BpPercentileValues, type NhbliTable } from './nhlbi-tables';

export function bilinearBpLookup(
  table: typeof nhlbiTables,
  sex: 'male' | 'female',
  ageYears: number,
  heightPercentile: number
): NhbliTable {
  const clampedAge = Math.max(1, Math.min(17, ageYears));
  const ageInt = Math.floor(clampedAge);
  const ageFrac = clampedAge - ageInt;
  const ageUpper = Math.min(17, ageInt + 1);

  const hp = Math.max(5, Math.min(95, heightPercentile));
  const heightKeys = [5, 10, 25, 50, 75, 90, 95];

  let hpLowerIdx = 0;
  let hpUpperIdx = heightKeys.length - 1;

  for (let i = 0; i < heightKeys.length - 1; i++) {
    if (heightKeys[i] <= hp && hp <= heightKeys[i + 1]) {
      hpLowerIdx = i;
      hpUpperIdx = i + 1;
      break;
    }
  }

  const hpInt = heightKeys[hpLowerIdx];
  const hpUpper = heightKeys[hpUpperIdx];
  const hpFrac = hpUpper === hpInt ? 0 : (hp - hpInt) / (hpUpper - hpInt);

  const n1 = table[sex][ageInt][hpInt];
  const n2 = table[sex][ageInt][hpUpper];
  const n3 = table[sex][ageUpper][hpInt];
  const n4 = table[sex][ageUpper][hpUpper];

  const interpH1 = {
    systolic: interpolatePercentiles(n1.systolic, n2.systolic, hpFrac),
    diastolic: interpolatePercentiles(n1.diastolic, n2.diastolic, hpFrac),
  };
  const interpH2 = {
    systolic: interpolatePercentiles(n3.systolic, n4.systolic, hpFrac),
    diastolic: interpolatePercentiles(n3.diastolic, n4.diastolic, hpFrac),
  };

  return {
    systolic: interpolatePercentiles(interpH1.systolic, interpH2.systolic, ageFrac),
    diastolic: interpolatePercentiles(interpH1.diastolic, interpH2.diastolic, ageFrac),
  };
}

function interpolatePercentiles(
  lower: BpPercentileValues,
  upper: BpPercentileValues,
  frac: number
): BpPercentileValues {
  return {
    p50: lower.p50 + frac * (upper.p50 - lower.p50),
    p90: lower.p90 + frac * (upper.p90 - lower.p90),
    p95: lower.p95 + frac * (upper.p95 - lower.p95),
    p99: lower.p99 + frac * (upper.p99 - lower.p99),
  };
}

export function bpPercentileFromNormative(
  patientBp: number,
  normative: BpPercentileValues
): number {
  const mu = normative.p50;
  const sigma = Math.max(1, (normative.p90 - normative.p50) / 1.28155);
  const z = (patientBp - mu) / sigma;
  const cdf = 0.5 * (1 + erf(z / Math.sqrt(2)));
  return Math.max(1, Math.min(99, cdf * 100));
}

export function classify(
  ageYears: number,
  sysPercentile: number,
  diaPercentile: number,
  sysBp: number,
  diaBp: number,
  normative?: NhbliTable
): 'normal' | 'elevated' | 'stage1' | 'stage2' {
  // Age >= 13: 2017 AAP fixed adult cutoffs
  if (ageYears >= 13) {
    if (sysBp >= 140 || diaBp >= 90) return 'stage2';
    if (sysBp >= 130 || diaBp >= 80) return 'stage1';
    if (sysBp >= 120 && diaBp < 80) return 'elevated';
    return 'normal';
  }

  // Age < 13: 2017 AAP percentile-based thresholds (or adult cutoffs if lower)
  const stage2Sbp = normative ? Math.min(140, normative.systolic.p95 + 12) : 140;
  const stage2Dbp = normative ? Math.min(90, normative.diastolic.p95 + 12) : 90;
  const stage1Sbp = normative ? Math.min(130, normative.systolic.p95) : 130;
  const stage1Dbp = normative ? Math.min(80, normative.diastolic.p95) : 80;
  const elevSbp = normative ? Math.min(120, normative.systolic.p90) : 120;
  const elevDbp = normative ? Math.min(80, normative.diastolic.p90) : 80;

  if (sysBp >= stage2Sbp || diaBp >= stage2Dbp) return 'stage2';
  if (sysBp >= stage1Sbp || diaBp >= stage1Dbp || sysPercentile >= 95 || diaPercentile >= 95) {
    return 'stage1';
  }
  if (sysBp >= elevSbp || diaBp >= elevDbp || sysPercentile >= 90 || diaPercentile >= 90) {
    return 'elevated';
  }
  return 'normal';
}

export function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}
