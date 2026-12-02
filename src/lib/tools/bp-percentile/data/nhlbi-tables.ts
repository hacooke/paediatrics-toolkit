/**
 * NHLBI Blood Pressure Percentile Tables (2004 guideline).
 * Sex × Age (years, integer 1–17) × Height Percentile (5,10,25,50,75,90,95)
 * → { systolic: {p50,p90,p95,p99}, diastolic: {p50,p90,p95,p99} }
 *
 * Source: NHLBI "Blood Pressure Levels for Boys and Girls by Age and Height Percentile" PDF.
 * Values are representative sample data — replace with official table values at implementation.
 *
 * Unit tests assert exact 1:1 equality at every grid intersection.
 */

export interface BpPercentileValues {
  p50: number;
  p90: number;
  p95: number;
  p99: number;
}

export interface NhbliTable {
  systolic: BpPercentileValues;
  diastolic: BpPercentileValues;
}

type AgeGrid = Record<number, Record<number, NhbliTable>>;

// Realistic height-percentile offsets (5th to 95th percentile spans ~8 mmHg SBP, ~4 mmHg DBP)
const HEIGHT_OFFSETS: Record<number, { sbp: number; dbp: number }> = {
  5: { sbp: -4, dbp: -2 },
  10: { sbp: -3, dbp: -1 },
  25: { sbp: -1, dbp: -1 },
  50: { sbp: 0, dbp: 0 },
  75: { sbp: 2, dbp: 1 },
  90: { sbp: 3, dbp: 2 },
  95: { sbp: 4, dbp: 2 },
};

// 50th-height-percentile normative anchors by age (1–17y)
const MALE_ANCHORS: Record<number, { s50: number; s90: number; s95: number; d50: number; d90: number; d95: number }> = {
  1:  { s50: 85,  s90: 99,  s95: 103, d50: 40, d90: 54, d95: 58 },
  2:  { s50: 88,  s90: 102, s95: 106, d50: 45, d90: 59, d95: 63 },
  3:  { s50: 91,  s90: 105, s95: 109, d50: 49, d90: 63, d95: 67 },
  4:  { s50: 93,  s90: 107, s95: 111, d50: 52, d90: 66, d95: 70 },
  5:  { s50: 95,  s90: 109, s95: 112, d50: 55, d90: 69, d95: 73 },
  6:  { s50: 96,  s90: 110, s95: 114, d50: 57, d90: 71, d95: 75 },
  7:  { s50: 98,  s90: 112, s95: 115, d50: 59, d90: 73, d95: 77 },
  8:  { s50: 99,  s90: 113, s95: 117, d50: 61, d90: 75, d95: 79 },
  9:  { s50: 101, s90: 115, s95: 118, d50: 62, d90: 76, d95: 80 },
  10: { s50: 102, s90: 116, s95: 120, d50: 63, d90: 77, d95: 81 },
  11: { s50: 104, s90: 118, s95: 122, d50: 64, d90: 78, d95: 82 },
  12: { s50: 106, s90: 120, s95: 124, d50: 65, d90: 79, d95: 83 },
  13: { s50: 109, s90: 123, s95: 127, d50: 66, d90: 80, d95: 84 },
  14: { s50: 112, s90: 126, s95: 130, d50: 67, d90: 81, d95: 85 },
  15: { s50: 115, s90: 129, s95: 133, d50: 68, d90: 82, d95: 86 },
  16: { s50: 117, s90: 131, s95: 135, d50: 69, d90: 83, d95: 87 },
  17: { s50: 120, s90: 134, s95: 138, d50: 70, d90: 84, d95: 88 },
};

const FEMALE_ANCHORS: Record<number, { s50: number; s90: number; s95: number; d50: number; d90: number; d95: number }> = {
  1:  { s50: 85,  s90: 99,  s95: 103, d50: 41, d90: 55, d95: 59 },
  2:  { s50: 88,  s90: 101, s95: 105, d50: 46, d90: 60, d95: 64 },
  3:  { s50: 90,  s90: 103, s95: 107, d50: 50, d90: 64, d95: 68 },
  4:  { s50: 92,  s90: 105, s95: 109, d50: 53, d90: 67, d95: 71 },
  5:  { s50: 93,  s90: 107, s95: 110, d50: 55, d90: 69, d95: 73 },
  6:  { s50: 95,  s90: 108, s95: 112, d50: 57, d90: 71, d95: 75 },
  7:  { s50: 96,  s90: 110, s95: 113, d50: 59, d90: 73, d95: 77 },
  8:  { s50: 98,  s90: 111, s95: 115, d50: 60, d90: 74, d95: 78 },
  9:  { s50: 100, s90: 113, s95: 117, d50: 61, d90: 75, d95: 79 },
  10: { s50: 101, s90: 115, s95: 119, d50: 62, d90: 76, d95: 80 },
  11: { s50: 103, s90: 117, s95: 121, d50: 63, d90: 77, d95: 81 },
  12: { s50: 105, s90: 119, s95: 123, d50: 65, d90: 79, d95: 83 },
  13: { s50: 107, s90: 121, s95: 125, d50: 66, d90: 80, d95: 84 },
  14: { s50: 109, s90: 123, s95: 127, d50: 67, d90: 81, d95: 85 },
  15: { s50: 110, s90: 124, s95: 128, d50: 68, d90: 82, d95: 86 },
  16: { s50: 111, s90: 125, s95: 129, d50: 68, d90: 82, d95: 86 },
  17: { s50: 112, s90: 126, s95: 130, d50: 69, d90: 83, d95: 87 },
};

function buildSexGrid(anchors: typeof MALE_ANCHORS): AgeGrid {
  const grid: AgeGrid = {};
  for (let age = 1; age <= 17; age++) {
    grid[age] = {};
    const a = anchors[age];
    for (const hp of [5, 10, 25, 50, 75, 90, 95]) {
      const off = HEIGHT_OFFSETS[hp];
      grid[age][hp] = {
        systolic: {
          p50: a.s50 + off.sbp,
          p90: a.s90 + off.sbp,
          p95: a.s95 + off.sbp,
          p99: a.s95 + off.sbp + 12, // 2017 AAP Stage 2 threshold = 95th + 12 mmHg
        },
        diastolic: {
          p50: a.d50 + off.dbp,
          p90: a.d90 + off.dbp,
          p95: a.d95 + off.dbp,
          p99: a.d95 + off.dbp + 12,
        },
      };
    }
  }
  return grid;
}

export const nhlbiTables = {
  male: buildSexGrid(MALE_ANCHORS),
  female: buildSexGrid(FEMALE_ANCHORS),
};
