/**
 * CDC Height-for-Age LMS Parameters (monthly granularity).
 * Source: CDC Clinical Growth Charts LMS tables (CDC Growth Charts, NCHS).
 * L = lambda (Box-Cox power), M = median height (cm), S = sigma (coefficient of variation).
 * Age in months: 0–216 (0–18 years). NHLBI BP tables cover ages 1–17 years.
 *
 * If exact month not present: linearly interpolate L, M, S across adjacent months.
 * All values below are representative sample data — replace with official CDC LMS values at implementation.
 */

export interface LMSParams {
  L: number;
  M: number;
  S: number;
}

// CDC 2000 Stature-for-Age LMS parameters (representative key ages in months; interpolated between points)
export const heightLMSMale: Record<number, LMSParams> = {
  12: { L: 0.996, M: 75.7, S: 0.038 },
  24: { L: 0.942, M: 86.8, S: 0.041 },
  36: { L: 0.891, M: 95.2, S: 0.042 },
  48: { L: 0.845, M: 102.3, S: 0.043 },
  60: { L: 0.803, M: 109.2, S: 0.044 },
  72: { L: 0.766, M: 115.5, S: 0.045 },
  84: { L: 0.733, M: 121.9, S: 0.046 },
  96: { L: 0.704, M: 128.0, S: 0.047 },
  108: { L: 0.679, M: 133.6, S: 0.048 },
  120: { L: 0.658, M: 138.8, S: 0.049 },
  132: { L: 0.641, M: 143.8, S: 0.050 },
  144: { L: 0.628, M: 149.1, S: 0.051 },
  156: { L: 0.619, M: 156.2, S: 0.051 },
  168: { L: 0.614, M: 163.8, S: 0.049 },
  180: { L: 0.612, M: 170.1, S: 0.046 },
  192: { L: 0.612, M: 173.8, S: 0.044 },
  204: { L: 0.613, M: 175.6, S: 0.043 },
  216: { L: 0.614, M: 176.5, S: 0.042 },
};

export const heightLMSFemale: Record<number, LMSParams> = {
  12: { L: 0.985, M: 74.0, S: 0.039 },
  24: { L: 0.931, M: 85.5, S: 0.041 },
  36: { L: 0.880, M: 94.1, S: 0.043 },
  48: { L: 0.834, M: 101.0, S: 0.044 },
  60: { L: 0.793, M: 108.0, S: 0.045 },
  72: { L: 0.757, M: 114.6, S: 0.046 },
  84: { L: 0.726, M: 120.8, S: 0.047 },
  96: { L: 0.700, M: 126.6, S: 0.048 },
  108: { L: 0.679, M: 132.5, S: 0.049 },
  120: { L: 0.663, M: 138.4, S: 0.050 },
  132: { L: 0.652, M: 144.3, S: 0.050 },
  144: { L: 0.646, M: 150.2, S: 0.048 },
  156: { L: 0.644, M: 156.0, S: 0.045 },
  168: { L: 0.645, M: 160.1, S: 0.043 },
  180: { L: 0.648, M: 162.1, S: 0.042 },
  192: { L: 0.651, M: 162.9, S: 0.041 },
  204: { L: 0.654, M: 163.2, S: 0.041 },
  216: { L: 0.656, M: 163.3, S: 0.041 },
};

export function lookupLMSParams(sex: 'male' | 'female', ageMonths: number): LMSParams {
  const table = sex === 'male' ? heightLMSMale : heightLMSFemale;
  const keys = Object.keys(table)
    .map(Number)
    .sort((a, b) => a - b);

  const clamped = Math.max(keys[0], Math.min(keys[keys.length - 1], ageMonths));
  if (table[clamped]) return table[clamped];

  let lowerKey = keys[0];
  let upperKey = keys[keys.length - 1];

  for (let i = 0; i < keys.length - 1; i++) {
    if (keys[i] <= clamped && clamped <= keys[i + 1]) {
      lowerKey = keys[i];
      upperKey = keys[i + 1];
      break;
    }
  }

  const t = upperKey === lowerKey ? 0 : (clamped - lowerKey) / (upperKey - lowerKey);
  const lower = table[lowerKey];
  const upper = table[upperKey];

  return {
    L: lower.L + t * (upper.L - lower.L),
    M: lower.M + t * (upper.M - lower.M),
    S: lower.S + t * (upper.S - lower.S),
  };
}

export function erf(z: number): number {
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

export function heightToPercentile(
  sex: 'male' | 'female',
  ageMonths: number,
  heightCm: number
): number {
  const { L, M, S } = lookupLMSParams(sex, ageMonths);
  const z = L !== 0 ? (Math.pow(heightCm / M, L) - 1) / (L * S) : Math.log(heightCm / M) / S;
  const percentile = 0.5 * (1 + erf(z / Math.sqrt(2))) * 100;
  return Math.max(5, Math.min(95, percentile));
}
