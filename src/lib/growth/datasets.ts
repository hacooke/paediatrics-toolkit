/**
 * Datasets module for growth charts.
 * Loads UK-WHO (neonate + WHO under-five + UK90 child) and Trisomy 21 LMS reference data and computes centiles.
 */

import type { LmsParameter, MeasurementType } from './types';

interface LmsRow {
  decimal_age: number;
  l?: number;
  m?: number;
  s?: number;
  L?: number;
  M?: number;
  S?: number;
}

interface WhoJsonFile {
  age_group?: string;
  start_age?: number;
  end_age?: number;
  measurement_method?: string;
  sex?: string;
  data?: LmsRow[];
}

interface Trisomy21JsonFile {
  measurement?: {
    height?: { male?: LmsRow[]; female?: LmsRow[] };
    weight?: { male?: LmsRow[]; female?: LmsRow[] };
    ofc?: { male?: LmsRow[]; female?: LmsRow[] };
  };
}

const datasetModules = import.meta.glob<{ default: WhoJsonFile | Trisomy21JsonFile }>(
  '../../data/growth-charts/*.json',
  { eager: true }
);

const datasetCache = new Map<string, LmsParameter[]>();

function conditionKey(type: MeasurementType): 'height' | 'weight' | 'ofc' {
  return type === 'head' ? 'ofc' : type;
}

function parseLmsRow(entry: LmsRow): LmsParameter | null {
  const L = entry.L ?? entry.l;
  const M = entry.M ?? entry.m;
  const S = entry.S ?? entry.s;
  if (L === undefined || M === undefined || S === undefined) {
    return null;
  }
  return {
    decimalAge: entry.decimal_age,
    ageDays: entry.decimal_age * 365.25,
    L,
    M,
    S,
  };
}

/**
 * Synchronously get combined LMS curve for a given sex, measurement type, and Down Syndrome status.
 *
 * UK-WHO hybrid stitch:
 *  1. uk_who_neonate_* : preterm (-0.326y / 23w) through 14 days (decimal_age <= 0.03833)
 *  2. who_under_five_* : >14 days through <4.0 years (0.03833 < decimal_age < 4.0)
 *  3. uk_who_child_*   : >=4.0 years through 23 years (decimal_age >= 4.0)
 */
export function getGrowthDataset(
  sex: 'M' | 'F',
  type: MeasurementType,
  downSyndrome: boolean
): LmsParameter[] {
  const cacheKey = `${downSyndrome ? 'ds' : 'who'}-${sex}-${type}`;
  if (datasetCache.has(cacheKey)) {
    return datasetCache.get(cacheKey)!;
  }

  const cond = conditionKey(type);
  const sexWord = sex === 'M' ? 'male' : 'female';
  const lmsParams: LmsParameter[] = [];

  if (downSyndrome) {
    const dsPath = '../../data/growth-charts/trisomy_21.json';
    const mod = datasetModules[dsPath];
    const json = mod?.default as Trisomy21JsonFile | undefined;
    const raw = json?.measurement?.[cond]?.[sexWord] ?? [];

    for (const entry of raw) {
      const parsed = parseLmsRow(entry);
      if (parsed) lmsParams.push(parsed);
    }
  } else {
    const neonatePath = `../../data/growth-charts/uk_who_neonate_${sexWord}_${cond}_cubic_daily_lms.json`;
    const underFivePath = `../../data/growth-charts/who_under_five_${sexWord}_${cond}.json`;
    const childPath = `../../data/growth-charts/uk_who_child_${sexWord}_${cond}_cubic_daily_lms.json`;

    const neonateMod = datasetModules[neonatePath];
    if (neonateMod) {
      const raw = (neonateMod.default as WhoJsonFile)?.data ?? [];
      for (const entry of raw) {
        if (entry.decimal_age <= 0.03833) {
          const parsed = parseLmsRow(entry);
          if (parsed) lmsParams.push(parsed);
        }
      }
    }

    const underFiveMod = datasetModules[underFivePath];
    if (underFiveMod) {
      const raw = (underFiveMod.default as WhoJsonFile)?.data ?? [];
      for (const entry of raw) {
        if (entry.decimal_age > 0.03833 && entry.decimal_age < 4.0) {
          const parsed = parseLmsRow(entry);
          if (parsed) lmsParams.push(parsed);
        }
      }
    }

    const childMod = datasetModules[childPath];
    if (childMod) {
      const raw = (childMod.default as WhoJsonFile)?.data ?? [];
      for (const entry of raw) {
        if (entry.decimal_age >= 4.0) {
          const parsed = parseLmsRow(entry);
          if (parsed) lmsParams.push(parsed);
        }
      }
    }
  }

  lmsParams.sort((a, b) => a.ageDays - b.ageDays);

  datasetCache.set(cacheKey, lmsParams);
  return lmsParams;
}

export function checkAgeCoverage(
  lmsArray: LmsParameter[],
  ageDays: number,
  downSyndrome: boolean
): { outOfRange: boolean; note?: string } {
  if (lmsArray.length === 0) {
    return { outOfRange: true, note: 'Reference dataset unavailable' };
  }

  const minAge = lmsArray[0].ageDays;
  const maxAge = lmsArray[lmsArray.length - 1].ageDays;

  if (ageDays < minAge - 1) {
    return {
      outOfRange: true,
      note: `Below minimum dataset age (${formatAgeDisplay(minAge)})`,
    };
  }
  if (ageDays > maxAge + 1) {
    return {
      outOfRange: true,
      note: `Above maximum dataset age (${formatAgeDisplay(maxAge)})`,
    };
  }

  if (!downSyndrome) {
    for (let i = 1; i < lmsArray.length; i++) {
      const gap = lmsArray[i].ageDays - lmsArray[i - 1].ageDays;
      if (gap > 180 && ageDays > lmsArray[i - 1].ageDays + 1 && ageDays < lmsArray[i].ageDays - 1) {
        return {
          outOfRange: true,
          note: 'Reference data missing for this age interval',
        };
      }
    }
  }

  return { outOfRange: false };
}

function interpolateLms(
  ageDays: number,
  before: LmsParameter,
  after: LmsParameter
): { L: number; M: number; S: number } {
  if (Math.abs(after.ageDays - before.ageDays) < 1e-6) {
    return { L: before.L, M: before.M, S: before.S };
  }
  const t = (ageDays - before.ageDays) / (after.ageDays - before.ageDays);
  return {
    L: before.L + t * (after.L - before.L),
    M: before.M + t * (after.M - before.M),
    S: before.S + t * (after.S - before.S),
  };
}

export function getLmsAtExactAge(
  lmsArray: LmsParameter[],
  ageDays: number
): { L: number; M: number; S: number } {
  if (lmsArray.length === 0) {
    throw new Error('Empty LMS array');
  }

  if (ageDays <= lmsArray[0].ageDays) {
    return { L: lmsArray[0].L, M: lmsArray[0].M, S: lmsArray[0].S };
  }
  if (ageDays >= lmsArray[lmsArray.length - 1].ageDays) {
    const last = lmsArray[lmsArray.length - 1];
    return { L: last.L, M: last.M, S: last.S };
  }

  let low = 0;
  let high = lmsArray.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    if (Math.abs(lmsArray[mid].ageDays - ageDays) < 1e-4) {
      return { L: lmsArray[mid].L, M: lmsArray[mid].M, S: lmsArray[mid].S };
    }
    if (lmsArray[mid].ageDays < ageDays) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return interpolateLms(ageDays, lmsArray[high], lmsArray[low]);
}

function erf(z: number): number {
  const p = 0.3275911;
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const t = 1 / (1 + p * Math.abs(z));
  const erfVal =
    1 -
    (a1 * t + a2 * t ** 2 + a3 * t ** 3 + a4 * t ** 4 + a5 * t ** 5) * Math.exp(-z * z);
  return z >= 0 ? erfVal : -erfVal;
}

function normalCdf(z: number): number {
  return 0.5 * (1 + erf(z / Math.sqrt(2)));
}

export function lmsToZScore(value: number, L: number, M: number, S: number): number {
  if (value <= 0 || M <= 0 || S <= 0) return 0;
  if (Math.abs(L) < 1e-10) {
    return Math.log(value / M) / S;
  }
  return (Math.pow(value / M, L) - 1) / (L * S);
}

export function lmsToCentile(value: number, L: number, M: number, S: number): number {
  if (value <= 0 || M <= 0 || S <= 0) {
    return 0.1;
  }
  const Z = lmsToZScore(value, L, M, S);
  const centile = normalCdf(Z) * 100;
  return Math.max(0.1, Math.min(99.9, centile));
}

export function centileToValue(centile: number, L: number, M: number, S: number): number {
  const p = Math.max(0.001, Math.min(0.999, centile / 100));
  const Z = normalInvCdf(p);

  if (Math.abs(L) < 1e-10) {
    return M * Math.exp(S * Z);
  }

  const inner = 1 + L * S * Z;
  if (inner <= 0) {
    return M * Math.exp(S * Z);
  }
  return M * Math.pow(inner, 1 / L);
}

function normalInvCdf(p: number): number {
  const a = [
    -3.969683028665376e1,
    2.209460984245205e2,
    -2.759285104469687e2,
    1.38357751867269e2,
    -3.066479806614716e1,
    2.506628277459239e0,
  ];
  const b = [
    -5.447609879822406e1,
    1.615858368580409e2,
    -1.556989798598866e2,
    6.680131188771972e1,
    -1.328068155288572e1,
  ];
  const c = [
    -7.784894002430293e-3,
    -3.223964580411365e-1,
    -2.400758277161838e0,
    -2.549732539343734e0,
    4.374664141464968e0,
    2.938163982698783e0,
  ];
  const d = [
    7.784695709041462e-3,
    3.224671290700398e-1,
    2.445134137142996e0,
    3.754408661907416e0,
  ];

  const pLow = 0.02425;
  const pHigh = 1 - pLow;

  let q: number;
  let r: number;
  let z: number;

  if (p < pLow) {
    q = Math.sqrt(-2 * Math.log(p));
    z =
      (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else if (p > pHigh) {
    q = Math.sqrt(-2 * Math.log(1 - p));
    z =
      -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) /
      ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  } else {
    q = p - 0.5;
    r = q * q;
    z =
      ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) /
      (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }

  return z;
}

export function formatCentileOrdinal(centile: number): string {
  const rounded = Math.round(centile * 10) / 10;
  const whole = Math.round(rounded);
  const mod100 = whole % 100;
  let suffix = 'th';
  if (mod100 < 11 || mod100 > 13) {
    if (whole % 10 === 1) suffix = 'st';
    else if (whole % 10 === 2) suffix = 'nd';
    else if (whole % 10 === 3) suffix = 'rd';
  }
  return `${rounded.toFixed(1)}${suffix}`;
}

export function formatAgeDisplay(ageDays: number): string {
  if (ageDays < 0) {
    const weeks = Math.round(40 + ageDays / 7);
    return `${weeks}w gest`;
  }
  if (ageDays === 0) return 'Birth';

  if (ageDays < 28) {
    return `${Math.round(ageDays)}d`;
  }

  const months = ageDays / 30.4375;
  if (months < 24) {
    const m = Math.round(months * 10) / 10;
    return `${m}m`;
  }

  const years = ageDays / 365.25;
  const y = Math.round(years * 10) / 10;
  return `${y}y`;
}

export function formatAgeFull(ageDays: number): string {
  if (ageDays < 0) {
    const weeks = Math.round(40 + ageDays / 7);
    return `${weeks} weeks gestation`;
  }
  if (ageDays === 0) return 'Birth (0 days)';

  if (ageDays < 28) {
    const d = Math.round(ageDays);
    return `${d} ${d === 1 ? 'day' : 'days'}`;
  }

  const months = ageDays / 30.4375;
  if (months < 24) {
    const m = Math.round(months * 10) / 10;
    return `${m} ${m === 1 ? 'month' : 'months'}`;
  }

  const years = ageDays / 365.25;
  const y = Math.round(years * 10) / 10;
  return `${y} ${y === 1 ? 'year' : 'years'}`;
}
