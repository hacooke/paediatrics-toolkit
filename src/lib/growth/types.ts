/**
 * Growth chart types and dataset structures.
 */

export type DatasetId =
  | 'who-boys-height-0-4'
  | 'who-boys-height-2-18'
  | 'who-girls-height-0-4'
  | 'who-girls-height-2-18'
  | 'who-boys-weight-0-4'
  | 'who-boys-weight-2-18'
  | 'who-girls-weight-0-4'
  | 'who-girls-weight-2-18'
  | 'who-boys-head-0-4'
  | 'who-boys-head-2-18'
  | 'who-girls-head-0-4'
  | 'who-girls-head-2-18'
  | 'ds-boys-height-0-18'
  | 'ds-girls-height-0-18'
  | 'ds-boys-weight-0-18'
  | 'ds-girls-weight-0-18'
  | 'ds-boys-head-0-18'
  | 'ds-girls-head-0-18';

export interface GrowthTimepoint {
  measurement: DatasetId;
  ageValue: string;
  ageUnit: 'days' | 'weeks' | 'months' | 'years';
  value: string;
  sex: 'M' | 'F';
  downSyndrome: boolean;
}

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
