/**
 * Growth chart types and dataset structures.
 */

export type MeasurementType = 'height' | 'weight' | 'head';

export interface LmsParameter {
  ageDays: number;
  decimalAge: number;
  L: number;
  M: number;
  S: number;
}

export interface MeasurementEntry {
  id: string;
  ageValue: string;
  ageUnit: 'days' | 'weeks' | 'months' | 'years';
  value: string;
}

export interface GrowthFormInput {
  sex: 'M' | 'F';
  downSyndrome: boolean;
  gestationWeeks: string;
  height: MeasurementEntry[];
  weight: MeasurementEntry[];
  head: MeasurementEntry[];
}

export interface EvaluatedMeasurement {
  id: string;
  index: number;
  type: MeasurementType;
  ageDays: number;
  correctedAgeDays: number;
  isCorrected: boolean;
  ageDisplay: string;
  value: number;
  unit: 'cm' | 'kg';
  centile: number;
  zScore: number;
  outOfDatasetRange: boolean;
  datasetRangeNote?: string;
}

export interface GrowthOutput {
  evaluated: {
    height: EvaluatedMeasurement[];
    weight: EvaluatedMeasurement[];
    head: EvaluatedMeasurement[];
  };
}
