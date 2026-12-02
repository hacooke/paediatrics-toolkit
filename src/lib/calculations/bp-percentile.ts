/**
 * BP Percentile calculation functions — pure computation, no Svelte dependencies.
 * Re-exports types and functions from compute.ts for use by Svelte tools.
 */

// src/lib/calculations/bp-percentile.ts
export type { BpPercentileInput, BpPercentileOutput } from '../tools/bp-percentile/compute';
export {
  computeBpPercentile,
  heightPercentile,
  normativeLookup,
  bpPercentileFromNormative,
  classify,
  defaultInput,
  validate as validateBpPercentile,
} from '../tools/bp-percentile/compute';
