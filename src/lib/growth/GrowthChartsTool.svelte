<script lang="ts">
  import BaseTool from '../BaseTool.svelte';
  import MeasurementSection from './MeasurementSection.svelte';
  import GrowthChart from './GrowthChart.svelte';
  import {
    checkAgeCoverage,
    formatAgeFull,
    formatCentileOrdinal,
    getGrowthDataset,
    getLmsAtExactAge,
    lmsToCentile,
    lmsToZScore,
  } from './datasets';
  import type {
    GrowthFormInput,
    GrowthOutput,
    MeasurementEntry,
    MeasurementType,
  } from './types';

  const defaultInput: GrowthFormInput = {
    sex: 'M',
    downSyndrome: false,
    gestationWeeks: '',
    height: [],
    weight: [],
    head: [],
  };

  const guidelineUrl = 'https://www.rcpch.ac.uk/resources/uk-who-growth-charts-guidance-health-professionals';
  const guidelineLabel = 'RCPCH UK-WHO Growth Charts: Guidance for Health Professionals';

  const dataSourceUrl = 'https://github.com/rcpch/rcpchgrowth-python';
  const dataSourceLabel = 'RCPCH Digital Growth Charts (UK-WHO / WHO MGRS / Trisomy 21 LMS)';

  const iconHtml = `
    <svg class="size-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3v18h18" />
      <path d="M7 15c3-1 5-4 7-7s4-3 7-3" />
      <path d="M7 18c4-1 7-3 10-7" stroke-opacity="0.45" />
    </svg>
  `;

  function createEntry(): MeasurementEntry {
    return {
      id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      ageValue: '',
      ageUnit: 'months',
      value: '',
    };
  }

  function ageToDays(ageValue: string, ageUnit: MeasurementEntry['ageUnit']): number {
    const num = Number(ageValue);
    if (!ageValue || Number.isNaN(num) || num < 0) return Number.NaN;
    const factors: Record<MeasurementEntry['ageUnit'], number> = {
      days: 1,
      weeks: 7,
      months: 30.4375,
      years: 365.25,
    };
    return num * factors[ageUnit];
  }

  function applyPretermCorrection(
    ageDays: number,
    gestationWeeksStr: string
  ): { correctedAgeDays: number; isCorrected: boolean } {
    if (Number.isNaN(ageDays) || ageDays < 0) {
      return { correctedAgeDays: ageDays, isCorrected: false };
    }
    const gw = gestationWeeksStr ? Number(gestationWeeksStr) : undefined;
    if (gw && !Number.isNaN(gw) && gw >= 23 && gw < 37 && ageDays <= 730) {
      const correctionDays = (40 - gw) * 7;
      return {
        correctedAgeDays: Math.max(0, ageDays - correctionDays),
        isCorrected: true,
      };
    }
    return { correctedAgeDays: ageDays, isCorrected: false };
  }

  function validate(form: GrowthFormInput): string[] {
    const errs: string[] = [];

    if (form.gestationWeeks) {
      const gw = Number(form.gestationWeeks);
      if (Number.isNaN(gw) || gw < 23 || gw > 42) {
        errs.push('Gestation at birth must be between 23 and 42 weeks');
      }
    }

    const sections: Array<{
      key: MeasurementType;
      label: string;
      min: number;
      max: number;
      unit: string;
    }> = [
      { key: 'height', label: 'Height', min: 20, max: 220, unit: 'cm' },
      { key: 'weight', label: 'Weight', min: 0.3, max: 200, unit: 'kg' },
      { key: 'head', label: 'Head circumference', min: 18, max: 65, unit: 'cm' },
    ];

    for (const sec of sections) {
      form[sec.key].forEach((entry, idx) => {
        const prefix = `${sec.label} #${idx + 1}`;
        const ageDays = ageToDays(entry.ageValue, entry.ageUnit);
        if (Number.isNaN(ageDays) || ageDays < 0) {
          errs.push(`${prefix}: Enter a valid age (0 or greater)`);
        }
        const val = Number(entry.value);
        if (!entry.value || Number.isNaN(val) || val <= 0) {
          errs.push(`${prefix}: Enter a valid measurement value`);
        } else if (val < sec.min || val > sec.max) {
          errs.push(`${prefix}: Value must be between ${sec.min} and ${sec.max} ${sec.unit}`);
        }
      });
    }

    return errs;
  }

  function compute(form: GrowthFormInput): GrowthOutput {
    const evaluated: GrowthOutput['evaluated'] = {
      height: [],
      weight: [],
      head: [],
    };

    const types: MeasurementType[] = ['height', 'weight', 'head'];

    for (const type of types) {
      const entries = form[type];
      if (entries.length === 0) continue;

      const lmsArray = getGrowthDataset(form.sex, type, form.downSyndrome);

      entries.forEach((entry, idx) => {
        const ageDays = ageToDays(entry.ageValue, entry.ageUnit);
        const val = Number(entry.value);
        if (Number.isNaN(ageDays) || ageDays < 0 || Number.isNaN(val) || val <= 0) return;

        const { correctedAgeDays, isCorrected } = applyPretermCorrection(
          ageDays,
          form.gestationWeeks
        );

        const coverage = checkAgeCoverage(lmsArray, correctedAgeDays, form.downSyndrome);

        let centile = 50;
        let zScore = 0;
        if (lmsArray.length > 0) {
          const { L, M, S } = getLmsAtExactAge(lmsArray, correctedAgeDays);
          centile = lmsToCentile(val, L, M, S);
          zScore = lmsToZScore(val, L, M, S);
        }

        evaluated[type].push({
          id: entry.id,
          index: idx + 1,
          type,
          ageDays,
          correctedAgeDays,
          isCorrected,
          ageDisplay: formatAgeFull(correctedAgeDays),
          value: val,
          unit: type === 'weight' ? 'kg' : 'cm',
          centile,
          zScore,
          outOfDatasetRange: coverage.outOfRange,
          datasetRangeNote: coverage.note,
        });
      });
    }

    return { evaluated };
  }
</script>

<BaseTool
  toolId="growth-charts"
  title="Growth Charts"
  toneClass="tone-peach"
  icon={iconHtml}
  {defaultInput}
  {compute}
  {validate}
  autoSave={false}
  hidePersistenceUI={true}
  patientId={undefined}
>
  {#snippet children(
    input: GrowthFormInput,
    output: GrowthOutput,
    errors: string[],
    setInput: (key: keyof GrowthFormInput, value: unknown) => void
  )}
    {@const evaluated = output.evaluated}
    {@const allResults = [...evaluated.height, ...evaluated.weight, ...evaluated.head]}
    {@const coverageWarnings = [
      ...new Set(
        allResults
          .filter((r) => r.outOfDatasetRange && r.datasetRangeNote)
          .map((r) => r.datasetRangeNote!)
      ),
    ]}

    <div class="flex flex-col gap-5">
      <p class="text-caption opacity-80">
        UK-WHO &amp; Trisomy 21 growth centiles and longitudinal charts
      </p>

      <!-- Patient Details -->
      <section class="rounded-2xl bg-white/90 p-4 border border-white/50 flex flex-col gap-4">
        <h3 class="font-semibold text-body">Patient Details</h3>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <span class="font-medium text-body">Sex</span>
            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                class="btn-base w-full justify-center {input.sex === 'M'
                  ? 'accent-peach font-semibold shadow-xs'
                  : 'bg-white/70'}"
                aria-pressed={input.sex === 'M'}
                onclick={() => setInput('sex', 'M')}
              >
                Male
              </button>
              <button
                type="button"
                class="btn-base w-full justify-center {input.sex === 'F'
                  ? 'accent-peach font-semibold shadow-xs'
                  : 'bg-white/70'}"
                aria-pressed={input.sex === 'F'}
                onclick={() => setInput('sex', 'F')}
              >
                Female
              </button>
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <span class="font-medium text-body">Down Syndrome</span>
            <div class="grid grid-cols-2 gap-2">
              <button
                type="button"
                class="btn-base w-full justify-center {input.downSyndrome
                  ? 'accent-peach font-semibold shadow-xs'
                  : 'bg-white/70'}"
                aria-pressed={input.downSyndrome}
                onclick={() => setInput('downSyndrome', true)}
              >
                Yes
              </button>
              <button
                type="button"
                class="btn-base w-full justify-center {!input.downSyndrome
                  ? 'accent-peach font-semibold shadow-xs'
                  : 'bg-white/70'}"
                aria-pressed={!input.downSyndrome}
                onclick={() => setInput('downSyndrome', false)}
              >
                No
              </button>
            </div>
          </div>
        </div>

        {#if !input.downSyndrome}
          <div class="flex flex-col gap-1.5">
            <label for="growth-gestation" class="font-medium text-body">
              Gestation at Birth (weeks, optional)
            </label>
            <input
              id="growth-gestation"
              type="text"
              inputmode="numeric"
              placeholder="e.g. 34 (leave blank if term)"
              value={input.gestationWeeks}
              oninput={(e) =>
                setInput('gestationWeeks', (e.currentTarget as HTMLInputElement).value)}
              class="input-base touch-target w-full min-w-0"
            />
            <p class="text-caption opacity-70">
              Preterm (&lt;37 weeks) age is automatically corrected up to 2 years chronological age
            </p>
          </div>
        {/if}
      </section>

      <!-- Separate Measurement Input Boxes -->
      <MeasurementSection
        type="height"
        title="Height / Length"
        unitLabel="Height (cm)"
        placeholder="e.g. 76"
        entries={input.height}
        onAdd={() => setInput('height', [...input.height, createEntry()])}
        onUpdate={(id, updates) =>
          setInput(
            'height',
            input.height.map((item) => (item.id === id ? { ...item, ...updates } : item))
          )}
        onRemove={(id) =>
          setInput(
            'height',
            input.height.filter((item) => item.id !== id)
          )}
      />

      <MeasurementSection
        type="weight"
        title="Weight"
        unitLabel="Weight (kg)"
        placeholder="e.g. 9.5"
        entries={input.weight}
        onAdd={() => setInput('weight', [...input.weight, createEntry()])}
        onUpdate={(id, updates) =>
          setInput(
            'weight',
            input.weight.map((item) => (item.id === id ? { ...item, ...updates } : item))
          )}
        onRemove={(id) =>
          setInput(
            'weight',
            input.weight.filter((item) => item.id !== id)
          )}
      />

      <MeasurementSection
        type="head"
        title="Head Circumference"
        unitLabel="Head (cm)"
        placeholder="e.g. 45"
        entries={input.head}
        onAdd={() => setInput('head', [...input.head, createEntry()])}
        onUpdate={(id, updates) =>
          setInput(
            'head',
            input.head.map((item) => (item.id === id ? { ...item, ...updates } : item))
          )}
        onRemove={(id) =>
          setInput(
            'head',
            input.head.filter((item) => item.id !== id)
          )}
      />

      {#if errors.length > 0}
        <div class="tone-warning rounded-2xl p-3.5 text-sm" role="alert">
          <ul class="list-disc list-inside space-y-1">
            {#each errors as error (error)}
              <li>{error}</li>
            {/each}
          </ul>
        </div>
      {/if}

      {#if coverageWarnings.length > 0}
        <div class="tone-warning rounded-2xl p-3.5 text-sm" role="status">
          {#each coverageWarnings as warn (warn)}
            <p>{warn}</p>
          {/each}
        </div>
      {/if}

      <!-- Plain-English Centile Summary Cards -->
      {#if allResults.length > 0}
        <section class="flex flex-col gap-2.5" aria-live="polite">
          <h3 class="font-semibold text-body px-1">Calculated Centiles</h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {#each allResults as res (res.id)}
              {@const label =
                res.type === 'weight'
                  ? 'Weight'
                  : res.type === 'head'
                    ? 'Head circumference'
                    : 'Height'}
              <div class="rounded-2xl bg-white/90 p-3.5 border border-white shadow-xs">
                <div class="text-xs font-semibold uppercase tracking-wide opacity-65">
                  {label} at {res.ageDisplay}{res.isCorrected ? ' (corrected)' : ''}
                </div>
                <div class="font-display text-xl font-bold mt-1">
                  {res.value} {res.unit} — {res.outOfDatasetRange
                    ? 'Age out of dataset range'
                    : `${formatCentileOrdinal(res.centile)} centile`}
                </div>
                {#if !res.outOfDatasetRange}
                  <div class="text-caption opacity-75 mt-0.5">
                    Z-score (SDS): {res.zScore >= 0 ? '+' : ''}{res.zScore.toFixed(2)}
                  </div>
                {/if}
              </div>
            {/each}
          </div>
        </section>
      {/if}

      <!-- One Dedicated Chart Per Active Measurement Type -->
      {#if evaluated.height.length > 0}
        <GrowthChart
          type="height"
          points={evaluated.height}
          sex={input.sex}
          downSyndrome={input.downSyndrome}
        />
      {/if}

      {#if evaluated.weight.length > 0}
        <GrowthChart
          type="weight"
          points={evaluated.weight}
          sex={input.sex}
          downSyndrome={input.downSyndrome}
        />
      {/if}

      {#if evaluated.head.length > 0}
        <GrowthChart
          type="head"
          points={evaluated.head}
          sex={input.sex}
          downSyndrome={input.downSyndrome}
        />
      {/if}

      <!-- Guideline & Data Source Reference -->
      <footer
        class="pt-4 border-t flex flex-col items-center justify-center gap-1.5 text-center text-caption opacity-70"
        style="border-color: rgba(0, 0, 0, 0.08);"
      >
        <div class="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>Guideline:</span>
          <a
            href={guidelineUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="underline hover:no-underline"
          >
            {guidelineLabel}
          </a>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5">
          <span>Data source:</span>
          <a
            href={dataSourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            class="underline hover:no-underline"
          >
            {dataSourceLabel}
          </a>
        </div>
      </footer>
    </div>
  {/snippet}
</BaseTool>
