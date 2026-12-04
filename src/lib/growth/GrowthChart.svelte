<script lang="ts">
  import {
    centileToValue,
    formatAgeDisplay,
    formatCentileOrdinal,
    getGrowthDataset,
  } from './datasets';
  import type { EvaluatedMeasurement, LmsParameter, MeasurementType } from './types';

  interface Props {
    type: MeasurementType;
    points: EvaluatedMeasurement[];
    sex: 'M' | 'F';
    downSyndrome: boolean;
  }

  let { type, points, sex, downSyndrome }: Props = $props();

  const CHART = {
    width: 600,
    height: 360,
    padLeft: 52,
    padRight: 38,
    padTop: 22,
    padBottom: 38,
  };

  const PERCENTILE_LEVELS = [3, 10, 25, 50, 75, 90, 97] as const;

  const PERCENTILE_STYLE: Record<
    number,
    { stroke: string; width: number; dash?: string; opacity: number }
  > = {
    3: { stroke: '#9ca3af', width: 1.2, dash: '4 3', opacity: 0.85 },
    10: { stroke: '#6b7280', width: 1.2, opacity: 0.8 },
    25: { stroke: '#4b5563', width: 1.3, dash: '4 3', opacity: 0.85 },
    50: { stroke: '#ea580c', width: 2.2, opacity: 1 },
    75: { stroke: '#4b5563', width: 1.3, dash: '4 3', opacity: 0.85 },
    90: { stroke: '#6b7280', width: 1.2, opacity: 0.8 },
    97: { stroke: '#9ca3af', width: 1.2, dash: '4 3', opacity: 0.85 },
  };

  const parameterTitle = $derived(
    type === 'weight'
      ? 'Weight-for-Age (kg)'
      : type === 'head'
        ? 'Head Circumference-for-Age (cm)'
        : 'Height / Length-for-Age (cm)'
  );

  const unitSuffix = $derived(type === 'weight' ? 'kg' : 'cm');

  const lmsData = $derived(getGrowthDataset(sex, type, downSyndrome));

  const ageRangeDays = $derived.by((): [number, number] => {
    const validAges = points.map((p) => p.correctedAgeDays);
    if (validAges.length === 0) return [0, 730];

    const minPt = Math.min(...validAges);
    const maxPt = Math.max(...validAges);
    const span = Math.max(30, maxPt - minPt);
    const pad = Math.max(14, span * 0.25);

    let minAge = minPt - pad;
    let maxAge = maxPt + pad;

    if (minPt >= 0) {
      minAge = Math.max(0, minAge);
    }
    maxAge = Math.max(minAge + 30, maxAge);

    if (lmsData.length > 0) {
      const dsMin = lmsData[0].ageDays;
      const dsMax = lmsData[lmsData.length - 1].ageDays;
      minAge = Math.max(dsMin, minAge);
      maxAge = Math.min(dsMax, Math.max(minAge + 7, maxAge));
    }

    return [minAge, maxAge];
  });

  const visibleLms = $derived.by(() => {
    if (lmsData.length === 0) return [] as LmsParameter[];
    const [minAge, maxAge] = ageRangeDays;
    return lmsData.filter((d) => d.ageDays >= minAge - 7 && d.ageDays <= maxAge + 7);
  });

  const valueRange = $derived.by((): [number, number] => {
    const vals: number[] = [];

    for (const entry of visibleLms) {
      vals.push(centileToValue(3, entry.L, entry.M, entry.S));
      vals.push(centileToValue(97, entry.L, entry.M, entry.S));
    }

    for (const pt of points) {
      vals.push(pt.value);
    }

    if (vals.length === 0) return [0, 100];

    const rawMin = Math.min(...vals);
    const rawMax = Math.max(...vals);
    const pad = Math.max(1, (rawMax - rawMin) * 0.1);
    return [Math.max(0, Math.floor(rawMin - pad)), Math.ceil(rawMax + pad)];
  });

  function toX(ageDays: number): number {
    const plotW = CHART.width - CHART.padLeft - CHART.padRight;
    const span = Math.max(1, ageRangeDays[1] - ageRangeDays[0]);
    const clamped = Math.min(ageRangeDays[1], Math.max(ageRangeDays[0], ageDays));
    return CHART.padLeft + ((clamped - ageRangeDays[0]) / span) * plotW;
  }

  function toY(val: number): number {
    const plotH = CHART.height - CHART.padTop - CHART.padBottom;
    const span = Math.max(0.1, valueRange[1] - valueRange[0]);
    const clamped = Math.min(valueRange[1], Math.max(valueRange[0], val));
    return CHART.height - CHART.padBottom - ((clamped - valueRange[0]) / span) * plotH;
  }

  const centilePolylines = $derived.by(() => {
    const result: Record<number, string> = {
      3: '',
      10: '',
      25: '',
      50: '',
      75: '',
      90: '',
      97: '',
    };

    if (visibleLms.length < 2) return result;

    const step = Math.max(1, Math.floor(visibleLms.length / 150));
    const sampled = visibleLms.filter(
      (entry, idx) =>
        idx === 0 ||
        idx === visibleLms.length - 1 ||
        idx % step === 0 ||
        Math.abs(entry.decimalAge - 2.0) < 0.005
    );

    for (const pct of PERCENTILE_LEVELS) {
      result[pct] = sampled
        .map((entry) => {
          const val = centileToValue(pct, entry.L, entry.M, entry.S);
          return `${toX(entry.ageDays).toFixed(1)},${toY(val).toFixed(1)}`;
        })
        .join(' ');
    }

    return result;
  });

  const rightEdgeLabels = $derived.by(() => {
    if (visibleLms.length === 0) return [] as Array<{ pct: number; y: number }>;
    const last = visibleLms[visibleLms.length - 1];
    return PERCENTILE_LEVELS.map((pct) => {
      const val = centileToValue(pct, last.L, last.M, last.S);
      return { pct, y: toY(val) };
    });
  });

  const ageTicks = $derived.by(() => {
    const [minAge, maxAge] = ageRangeDays;
    const span = maxAge - minAge;
    const count = 6;
    const ticks: number[] = [];
    for (let i = 0; i <= count; i++) {
      ticks.push(minAge + (span * i) / count);
    }
    return ticks;
  });

  const valueTicks = $derived.by(() => {
    const [minVal, maxVal] = valueRange;
    const span = maxVal - minVal;
    const rawStep = span / 6;
    const step =
      rawStep <= 0.5
        ? 0.5
        : rawStep <= 1
          ? 1
          : rawStep <= 2
            ? 2
            : rawStep <= 5
              ? 5
              : rawStep <= 10
                ? 10
                : 20;

    const start = Math.ceil(minVal / step) * step;
    const ticks: number[] = [];
    for (let v = start; v <= maxVal; v += step) {
      ticks.push(Math.round(v * 10) / 10);
    }
    return ticks;
  });

  const sortedPoints = $derived([...points].sort((a, b) => a.correctedAgeDays - b.correctedAgeDays));
</script>

<div class="rounded-2xl bg-white/95 p-3.5 border border-white shadow-xs flex flex-col gap-3">
  <div class="flex flex-wrap items-center justify-between gap-2 px-1">
    <span class="text-xs font-semibold uppercase tracking-wide opacity-75">
      {parameterTitle} · {downSyndrome ? 'Down Syndrome (UK)' : 'UK-WHO'} ({sex === 'M'
        ? 'Male'
        : 'Female'})
    </span>
    <div class="flex items-center gap-3 text-xs">
      <span class="flex items-center gap-1">
        <span class="inline-block w-3.5 h-0.5 bg-orange-600"></span> 50th centile
      </span>
      <span class="flex items-center gap-1">
        <span class="inline-block w-3.5 h-0.5 bg-gray-500"></span> 3rd–97th centiles
      </span>
    </div>
  </div>

  <svg
    viewBox="0 0 {CHART.width} {CHART.height}"
    class="w-full h-auto block"
    role="img"
    aria-label="{parameterTitle} growth chart"
  >
    <!-- Horizontal gridlines & Y-axis labels -->
    {#each valueTicks as tickY (tickY)}
      <line
        x1={CHART.padLeft}
        y1={toY(tickY)}
        x2={CHART.width - CHART.padRight}
        y2={toY(tickY)}
        stroke="#e5e7eb"
        stroke-width="1"
      />
      <text
        x={CHART.padLeft - 6}
        y={toY(tickY) + 3.5}
        font-size="10.5"
        text-anchor="end"
        fill="#6b7280"
      >
        {tickY}
      </text>
    {/each}

    <!-- Vertical gridlines & X-axis labels -->
    {#each ageTicks as tickX, idx (idx)}
      <line
        x1={toX(tickX)}
        y1={CHART.padTop}
        x2={toX(tickX)}
        y2={CHART.height - CHART.padBottom}
        stroke="#e5e7eb"
        stroke-width="1"
      />
      <text
        x={toX(tickX)}
        y={CHART.height - CHART.padBottom + 16}
        font-size="10.5"
        text-anchor="middle"
        fill="#6b7280"
      >
        {formatAgeDisplay(tickX)}
      </text>
    {/each}

    <!-- Y-axis unit label -->
    <text
      x="14"
      y={CHART.padTop + (CHART.height - CHART.padTop - CHART.padBottom) / 2}
      font-size="11"
      font-weight="500"
      text-anchor="middle"
      fill="#4b5563"
      transform="rotate(-90, 14, {CHART.padTop +
        (CHART.height - CHART.padTop - CHART.padBottom) / 2})"
    >
      {parameterTitle}
    </text>

    <!-- Full Left & Bottom Axes -->
    <line
      x1={CHART.padLeft}
      y1={CHART.height - CHART.padBottom}
      x2={CHART.width - CHART.padRight}
      y2={CHART.height - CHART.padBottom}
      stroke="#9ca3af"
      stroke-width="1.3"
    />
    <line
      x1={CHART.padLeft}
      y1={CHART.padTop}
      x2={CHART.padLeft}
      y2={CHART.height - CHART.padBottom}
      stroke="#9ca3af"
      stroke-width="1.3"
    />

    <!-- 7 Centile Reference Curves -->
    {#each PERCENTILE_LEVELS as pct (pct)}
      {@const style = PERCENTILE_STYLE[pct]}
      {#if centilePolylines[pct]}
        <polyline
          points={centilePolylines[pct]}
          fill="none"
          stroke={style.stroke}
          stroke-width={style.width}
          stroke-dasharray={style.dash}
          opacity={style.opacity}
        />
      {/if}
    {/each}

    <!-- Right-edge centile labels -->
    {#each rightEdgeLabels as lbl (lbl.pct)}
      <text
        x={CHART.width - CHART.padRight + 5}
        y={lbl.y + 3}
        font-size="9.5"
        text-anchor="start"
        fill={lbl.pct === 50 ? '#ea580c' : '#6b7280'}
        font-weight={lbl.pct === 50 ? '700' : '500'}
      >
        {lbl.pct}%
      </text>
    {/each}

    <!-- Trajectory Line Connecting Patient Points -->
    {#if sortedPoints.length > 1}
      <polyline
        points={sortedPoints
          .map((p) => `${toX(p.correctedAgeDays).toFixed(1)},${toY(p.value).toFixed(1)}`)
          .join(' ')}
        fill="none"
        stroke="#1f2937"
        stroke-width="2"
      />
    {/if}

    <!-- Plotted Patient Points -->
    {#each sortedPoints as pt, i (pt.id)}
      {@const isLatest = i === sortedPoints.length - 1}
      <circle
        cx={toX(pt.correctedAgeDays)}
        cy={toY(pt.value)}
        r={isLatest ? 6 : 4.5}
        fill="#ea580c"
        stroke="white"
        stroke-width="2"
      />
      <text
        x={toX(pt.correctedAgeDays)}
        y={toY(pt.value) - 10}
        font-size="10.5"
        font-weight="600"
        text-anchor="middle"
        fill="#111827"
      >
        {pt.value}{unitSuffix} ({formatCentileOrdinal(pt.centile)})
      </text>
    {/each}
  </svg>
</div>
