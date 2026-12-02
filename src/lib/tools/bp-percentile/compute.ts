/**
 * Pure computation layer for the BP Percentile tool.
 * No Svelte dependencies — plain TypeScript functions for unit testing.
 *
 * Exported functions:
 *   - heightPercentile(sex, ageMonths, heightCm) → clamped percentile [5, 95]
 *   - normativeLookup(sex, ageYears, heightCm) → { systolic, diastolic: {p50,p90,p95,p99} }
 *   - bpPercentile(patientBp, normative) → exact percentile [1, 99]
 *   - classify(sex, ageYears, sysPercentile, diaPercentile, sysBp, diaBp) → 'normal'|'elevated'|'stage1'|'stage2'
 *   - defaultInput() → default input values
 *   - validate(input) → string[] errors
 */

import { nhlbiTables, type NhbliTable } from './data/nhlbi-tables';
import {
  bilinearBpLookup,
  bpPercentileFromNormative,
  clamp,
  classify,
} from './data/interpolation';
import { heightToPercentile } from './data/height-data';

export interface BpPercentileInput {
  sex: 'male' | 'female';
  ageYears: string;
  heightMode: 'cm' | 'percentile';
  heightValue: string;
  systolicBp: string;
  diastolicBp: string;
}

export interface BpPercentileOutput {
  hasValidResult: boolean;
  systolicPercentile: number;
  diastolicPercentile: number;
  systolicBracket: string;
  diastolicBracket: string;
  normative: NhbliTable;
  heightPercentile: number;
  classification: 'normal' | 'elevated' | 'stage1' | 'stage2';
  classificationLabel: string;
  classificationTone: 'tone-success' | 'tone-warning' | 'tone-critical';
}

export { bpPercentileFromNormative, classify };

export function heightPercentile(
  sex: 'male' | 'female',
  ageMonths: number,
  heightCm: number
): number {
  return clamp(heightToPercentile(sex, ageMonths, heightCm), 5, 95);
}

export function normativeLookup(
  sex: 'male' | 'female',
  ageYears: number,
  heightValue: number,
  heightMode: 'cm' | 'percentile' = 'cm'
): { normative: NhbliTable; heightPct: number } {
  const heightPct =
    heightMode === 'percentile'
      ? clamp(heightValue, 5, 95)
      : heightPercentile(sex, Math.round(ageYears * 12), heightValue);

  return {
    normative: bilinearBpLookup(nhlbiTables, sex, ageYears, heightPct),
    heightPct,
  };
}

export function defaultInput(): BpPercentileInput {
  return {
    sex: 'male',
    ageYears: '10',
    heightMode: 'cm',
    heightValue: '140',
    systolicBp: '105',
    diastolicBp: '65',
  };
}

export function validate(input: BpPercentileInput): string[] {
  const errors: string[] = [];
  const age = Number(input.ageYears);
  const height = Number(input.heightValue);
  const sbp = Number(input.systolicBp);
  const dbp = Number(input.diastolicBp);

  if (input.ageYears.trim() === '' || Number.isNaN(age) || age < 1 || age > 17) {
    errors.push('Age must be between 1 and 17 years');
  }

  if (input.heightMode === 'cm') {
    if (input.heightValue.trim() === '' || Number.isNaN(height) || height < 30 || height > 200) {
      errors.push('Height must be between 30 and 200 cm');
    }
  } else {
    if (input.heightValue.trim() === '' || Number.isNaN(height) || height < 1 || height > 99) {
      errors.push('Height percentile must be between 1 and 99');
    }
  }

  if (input.systolicBp.trim() === '' || Number.isNaN(sbp) || sbp < 50 || sbp > 250) {
    errors.push('Systolic BP must be between 50 and 250 mmHg');
  }

  if (input.diastolicBp.trim() === '' || Number.isNaN(dbp) || dbp < 30 || dbp > 150) {
    errors.push('Diastolic BP must be between 30 and 150 mmHg');
  }

  if (!Number.isNaN(sbp) && !Number.isNaN(dbp) && sbp <= dbp) {
    errors.push('Systolic BP must exceed diastolic BP');
  }

  return errors;
}

export function computeBpPercentile(input: BpPercentileInput): BpPercentileOutput {
  const errors = validate(input);
  const emptyNormative: NhbliTable = {
    systolic: { p50: 100, p90: 115, p95: 120, p99: 132 },
    diastolic: { p50: 60, p90: 75, p95: 80, p99: 92 },
  };

  if (errors.length > 0) {
    return {
      hasValidResult: false,
      systolicPercentile: 50,
      diastolicPercentile: 50,
      systolicBracket: '<90th',
      diastolicBracket: '<90th',
      normative: emptyNormative,
      heightPercentile: 50,
      classification: 'normal',
      classificationLabel: 'Normal BP',
      classificationTone: 'tone-success',
    };
  }

  const ageYears = Number(input.ageYears);
  const heightValue = Number(input.heightValue);
  const systolicBp = Number(input.systolicBp);
  const diastolicBp = Number(input.diastolicBp);

  const { normative, heightPct } = normativeLookup(
    input.sex,
    ageYears,
    heightValue,
    input.heightMode
  );

  const sysPercentile = bpPercentileFromNormative(systolicBp, normative.systolic);
  const diaPercentile = bpPercentileFromNormative(diastolicBp, normative.diastolic);
  const classification = classify(
    ageYears,
    sysPercentile,
    diaPercentile,
    systolicBp,
    diastolicBp,
    normative
  );

  const formatBracket = (p: number): string => {
    if (p < 90) return '<90th';
    if (p >= 95) return '≥95th';
    return '90–94th';
  };

  const meta: Record<
    BpPercentileOutput['classification'],
    { label: string; tone: BpPercentileOutput['classificationTone'] }
  > = {
    normal: { label: 'Normal BP', tone: 'tone-success' },
    elevated: { label: 'Elevated BP', tone: 'tone-warning' },
    stage1: { label: 'Stage 1 Hypertension', tone: 'tone-warning' },
    stage2: { label: 'Stage 2 Hypertension', tone: 'tone-critical' },
  };

  return {
    hasValidResult: true,
    systolicPercentile: Math.round(sysPercentile),
    diastolicPercentile: Math.round(diaPercentile),
    systolicBracket: formatBracket(sysPercentile),
    diastolicBracket: formatBracket(diaPercentile),
    normative,
    heightPercentile: heightPct,
    classification,
    classificationLabel: meta[classification].label,
    classificationTone: meta[classification].tone,
  };
}
