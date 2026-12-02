/**
 * BP Percentile tool — public API.
 * Re-exports types, default input, validation, and compute functions
 * for use by the Svelte tool component and tests.
 */

// src/lib/tools/bp-percentile/index.ts
export type { BpPercentileInput, BpPercentileOutput } from './compute';
export {
  computeBpPercentile,
  heightPercentile,
  normativeLookup,
  bpPercentileFromNormative,
  classify,
  defaultInput,
  validate,
} from './compute';
