<script lang="ts">
  import type { BpPercentileValues } from './data/nhlbi-tables';

  interface Props {
    systolicBp: number;
    diastolicBp: number;
    systolicPercentile: number;
    diastolicPercentile: number;
    normativeS: BpPercentileValues;
    normativeD: BpPercentileValues;
  }

  let {
    systolicBp,
    diastolicBp,
    systolicPercentile,
    diastolicPercentile,
    normativeS,
    normativeD,
  }: Props = $props();

  const WIDTH = 600;
  const HEIGHT = 190;
  const PAD_LEFT = 76;
  const PAD_RIGHT = 24;
  const TRACK_H = 34;

  function makeScale(minVal: number, maxVal: number) {
    const span = Math.max(1, maxVal - minVal);
    const plotW = WIDTH - PAD_LEFT - PAD_RIGHT;
    return (v: number) => {
      const clamped = Math.max(minVal, Math.min(maxVal, v));
      return PAD_LEFT + ((clamped - minVal) / span) * plotW;
    };
  }

  let sMin = $derived(Math.min(70, normativeS.p50 - 15, systolicBp - 10));
  let sMax = $derived(Math.max(160, normativeS.p99 + 10, systolicBp + 10));
  let dMin = $derived(Math.min(35, normativeD.p50 - 12, diastolicBp - 8));
  let dMax = $derived(Math.max(110, normativeD.p99 + 10, diastolicBp + 8));

  let scaleS = $derived(makeScale(sMin, sMax));
  let scaleD = $derived(makeScale(dMin, dMax));

  let sMarkers = $derived([
    { label: 'P50', val: normativeS.p50 },
    { label: 'P90', val: normativeS.p90 },
    { label: 'P95', val: normativeS.p95 },
    { label: 'Stg 2', val: normativeS.p99 },
  ]);

  let dMarkers = $derived([
    { label: 'P50', val: normativeD.p50 },
    { label: 'P90', val: normativeD.p90 },
    { label: 'P95', val: normativeD.p95 },
    { label: 'Stg 2', val: normativeD.p99 },
  ]);
</script>

<div class="rounded-2xl bg-white/85 backdrop-blur-xs p-3.5 border border-white shadow-xs">
  <div class="flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
    <span class="text-xs font-semibold uppercase tracking-wide opacity-70">
      Normative BP Range Comparison
    </span>
    <div class="flex items-center gap-3 text-xs opacity-80">
      <span class="flex items-center gap-1">
        <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500/40"></span> &lt;90th
      </span>
      <span class="flex items-center gap-1">
        <span class="inline-block w-2.5 h-2.5 rounded-full bg-amber-500/45"></span> 90–95th
      </span>
      <span class="flex items-center gap-1">
        <span class="inline-block w-2.5 h-2.5 rounded-full bg-red-500/45"></span> ≥95th
      </span>
    </div>
  </div>

  <svg
    viewBox="0 0 {WIDTH} {HEIGHT}"
    class="w-full h-auto block"
    role="img"
    aria-label="Systolic and diastolic blood pressure plotted against normative percentiles"
  >
    <!-- SYSTOLIC TRACK -->
    <g transform="translate(0, 26)">
      <text x={PAD_LEFT - 10} y={TRACK_H / 2 + 4} font-size="12" font-weight="600" text-anchor="end" fill="#1f2937">
        Systolic
      </text>

      <!-- Zones -->
      <rect x={scaleS(sMin)} y={0} width={Math.max(0, scaleS(normativeS.p90) - scaleS(sMin))} height={TRACK_H} rx="6" fill="#22c55e" opacity="0.22" />
      <rect x={scaleS(normativeS.p90)} y={0} width={Math.max(0, scaleS(normativeS.p95) - scaleS(normativeS.p90))} height={TRACK_H} fill="#f59e0b" opacity="0.28" />
      <rect x={scaleS(normativeS.p95)} y={0} width={Math.max(0, scaleS(sMax) - scaleS(normativeS.p95))} height={TRACK_H} rx="6" fill="#ef4444" opacity="0.25" />

      <!-- Reference ticks -->
      {#each sMarkers as m (m.label)}
        <line x1={scaleS(m.val)} y1={-3} x2={scaleS(m.val)} y2={TRACK_H + 3} stroke="#6b7280" stroke-width="1" stroke-dasharray="3 2" />
        <text x={scaleS(m.val)} y={-7} font-size="10" text-anchor="middle" fill="#4b5563">
          {m.label} ({Math.round(m.val)})
        </text>
      {/each}

      <!-- Patient SBP Dot -->
      <circle cx={scaleS(systolicBp)} cy={TRACK_H / 2} r="7" fill="#111827" stroke="white" stroke-width="2">
        <title>Systolic BP: {systolicBp} mmHg ({systolicPercentile}th percentile)</title>
      </circle>
      <text x={scaleS(systolicBp)} y={TRACK_H + 15} font-size="11" font-weight="700" text-anchor="middle" fill="#111827">
        {systolicBp} mmHg ({systolicPercentile}th)
      </text>
    </g>

    <!-- DIASTOLIC TRACK -->
    <g transform="translate(0, 118)">
      <text x={PAD_LEFT - 10} y={TRACK_H / 2 + 4} font-size="12" font-weight="600" text-anchor="end" fill="#1f2937">
        Diastolic
      </text>

      <!-- Zones -->
      <rect x={scaleD(dMin)} y={0} width={Math.max(0, scaleD(normativeD.p90) - scaleD(dMin))} height={TRACK_H} rx="6" fill="#22c55e" opacity="0.22" />
      <rect x={scaleD(normativeD.p90)} y={0} width={Math.max(0, scaleD(normativeD.p95) - scaleD(normativeD.p90))} height={TRACK_H} fill="#f59e0b" opacity="0.28" />
      <rect x={scaleD(normativeD.p95)} y={0} width={Math.max(0, scaleD(dMax) - scaleD(normativeD.p95))} height={TRACK_H} rx="6" fill="#ef4444" opacity="0.25" />

      <!-- Reference ticks -->
      {#each dMarkers as m (m.label)}
        <line x1={scaleD(m.val)} y1={-3} x2={scaleD(m.val)} y2={TRACK_H + 3} stroke="#6b7280" stroke-width="1" stroke-dasharray="3 2" />
        <text x={scaleD(m.val)} y={-7} font-size="10" text-anchor="middle" fill="#4b5563">
          {m.label} ({Math.round(m.val)})
        </text>
      {/each}

      <!-- Patient DBP Dot -->
      <circle cx={scaleD(diastolicBp)} cy={TRACK_H / 2} r="7" fill="#111827" stroke="white" stroke-width="2">
        <title>Diastolic BP: {diastolicBp} mmHg ({diastolicPercentile}th percentile)</title>
      </circle>
      <text x={scaleD(diastolicBp)} y={TRACK_H + 15} font-size="11" font-weight="700" text-anchor="middle" fill="#111827">
        {diastolicBp} mmHg ({diastolicPercentile}th)
      </text>
    </g>
  </svg>
</div>
