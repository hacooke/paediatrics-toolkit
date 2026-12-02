<script lang="ts">
  import BaseTool from '../../BaseTool.svelte';
  import StepperInput from '../../StepperInput.svelte';
  import BpDistributionChart from './BpDistributionChart.svelte';
  import {
    computeBpPercentile,
    defaultInput,
    validate,
    type BpPercentileInput,
    type BpPercentileOutput,
  } from './compute';

  const GUIDELINE_URL = 'https://doi.org/10.1542/peds.2017-1904';
  const GUIDELINE_LABEL =
    '2017 AAP: Screening and Management of High Blood Pressure in Children and Adolescents';

  const iconHtml = `
    <svg class="size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <ellipse cx="4.8" cy="10.2" rx="2.5" ry="3.6" transform="rotate(-10 4.8 10.2)" fill="currentColor" stroke="none" />
      <path d="M 5.2 12.8 C 6.4 19.6, 12.2 20.6, 15.3 15.2" />
      <g transform="rotate(14 15.8 10.2)">
        <path d="M 10.5 5.4 Q 15.8 3.2, 21.1 5.4 L 21.1 13.6 Q 15.8 16.2, 10.5 13.6 Z" />
        <path d="M 18.0 4.5 L 18.0 14.5" />
      </g>
    </svg>
  `;
</script>

{#snippet toolChildren(
  input: BpPercentileInput,
  output: BpPercentileOutput,
  errors: string[],
  setInput: (key: keyof BpPercentileInput, value: BpPercentileInput[keyof BpPercentileInput]) => void
)}
  <div class="flex flex-col gap-5" data-tone="coral">
    <p class="text-caption opacity-80">
      Paediatric blood pressure percentiles &amp; 2017 AAP staging (1–17 years)
    </p>

    <!-- Sex Toggle -->
    <div class="flex flex-col gap-1.5">
      <span class="font-medium text-body">Sex</span>
      <div class="grid grid-cols-2 gap-2">
        <button
          type="button"
          class="btn-base justify-center {input.sex === 'male'
            ? 'accent-coral font-semibold shadow-xs'
            : 'bg-white/70'}"
          aria-pressed={input.sex === 'male'}
          onclick={() => setInput('sex', 'male')}
        >
          Male
        </button>
        <button
          type="button"
          class="btn-base justify-center {input.sex === 'female'
            ? 'accent-coral font-semibold shadow-xs'
            : 'bg-white/70'}"
          aria-pressed={input.sex === 'female'}
          onclick={() => setInput('sex', 'female')}
        >
          Female
        </button>
      </div>
    </div>

    <!-- Age & Height -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="flex flex-col gap-1.5">
        <label for="bp-age" class="font-medium text-body">Age (years)</label>
        <StepperInput
          id="bp-age"
          ariaLabel="Age in years"
          value={input.ageYears}
          step={0.5}
          min={1}
          max={17}
          placeholder="e.g. 10"
          onChange={(val) => setInput('ageYears', val)}
        />
        <p class="text-caption ink-muted">1–17 years (half-years allowed)</p>
      </div>

      <div class="flex flex-col gap-1.5">
        <div class="flex items-center justify-between gap-2">
          <label for="bp-height" class="font-medium text-body">
            {input.heightMode === 'cm' ? 'Height (cm)' : 'Height Percentile'}
          </label>
          <button
            type="button"
            class="text-xs px-2 py-0.5 rounded-lg bg-black/5 hover:bg-black/10 font-medium"
            onclick={() => {
              const nextMode = input.heightMode === 'cm' ? 'percentile' : 'cm';
              setInput('heightMode', nextMode);
              setInput('heightValue', nextMode === 'cm' ? '140' : '50');
            }}
          >
            Switch to {input.heightMode === 'cm' ? 'Percentile' : 'cm'}
          </button>
        </div>

        <StepperInput
          id="bp-height"
          ariaLabel={input.heightMode === 'cm' ? 'Height in cm' : 'Height percentile'}
          value={input.heightValue}
          step={1}
          min={input.heightMode === 'cm' ? 30 : 1}
          max={input.heightMode === 'cm' ? 200 : 99}
          placeholder={input.heightMode === 'cm' ? 'e.g. 140' : 'e.g. 50'}
          onChange={(val) => setInput('heightValue', val)}
        />
        <p class="text-caption ink-muted">
          {input.heightMode === 'cm'
            ? `30–200 cm (est. ${Math.round(output.heightPercentile)}th centile)`
            : '1–99th percentile (clamped 5–95th for lookup)'}
        </p>
      </div>
    </div>

    <!-- Systolic & Diastolic BP -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="flex flex-col gap-1.5">
        <label for="bp-sbp" class="font-medium text-body">Systolic BP (mmHg)</label>
        <StepperInput
          id="bp-sbp"
          ariaLabel="Systolic blood pressure in mmHg"
          value={input.systolicBp}
          step={1}
          min={50}
          max={250}
          placeholder="e.g. 105"
          onChange={(val) => setInput('systolicBp', val)}
        />
      </div>

      <div class="flex flex-col gap-1.5">
        <label for="bp-dbp" class="font-medium text-body">Diastolic BP (mmHg)</label>
        <StepperInput
          id="bp-dbp"
          ariaLabel="Diastolic blood pressure in mmHg"
          value={input.diastolicBp}
          step={1}
          min={30}
          max={150}
          placeholder="e.g. 65"
          onChange={(val) => setInput('diastolicBp', val)}
        />
      </div>
    </div>

    <!-- Results -->
    {#if output.hasValidResult && errors.length === 0}
      <div class="flex flex-col gap-3" role="status" aria-live="polite">
        <div class="rounded-2xl p-4 text-center {output.classificationTone}">
          <div class="font-display text-lg font-bold">{output.classificationLabel}</div>
          <p class="text-caption mt-0.5 opacity-90">
            {Number(input.ageYears) >= 13
              ? '2017 AAP adolescent fixed cutoffs (≥13 years)'
              : `2017 AAP age/sex/height-adjusted thresholds (${Math.round(output.heightPercentile)}th height centile)`}
          </p>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div class="rounded-2xl bg-white/85 p-3.5 text-center border border-white shadow-xs">
            <div class="text-xs font-medium uppercase tracking-wide opacity-65">Systolic</div>
            <div class="font-display text-2xl font-bold mt-0.5">{output.systolicPercentile}th</div>
            <div class="text-caption opacity-75">
              {input.systolicBp} mmHg ({output.systolicBracket})
            </div>
          </div>

          <div class="rounded-2xl bg-white/85 p-3.5 text-center border border-white shadow-xs">
            <div class="text-xs font-medium uppercase tracking-wide opacity-65">Diastolic</div>
            <div class="font-display text-2xl font-bold mt-0.5">{output.diastolicPercentile}th</div>
            <div class="text-caption opacity-75">
              {input.diastolicBp} mmHg ({output.diastolicBracket})
            </div>
          </div>
        </div>

        <BpDistributionChart
          systolicBp={Number(input.systolicBp)}
          diastolicBp={Number(input.diastolicBp)}
          systolicPercentile={output.systolicPercentile}
          diastolicPercentile={output.diastolicPercentile}
          normativeS={output.normative.systolic}
          normativeD={output.normative.diastolic}
        />
      </div>
    {/if}

    <footer
      class="pt-4 border-t flex items-center justify-center gap-2 text-caption opacity-70"
      style="border-color: rgba(0, 0, 0, 0.08);"
    >
      <span>Guideline:</span>
      <a
        href={GUIDELINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        class="underline hover:no-underline"
      >
        {GUIDELINE_LABEL}
      </a>
    </footer>
  </div>
{/snippet}

<BaseTool
  toolId="bp-percentile"
  title="BP Percentile"
  toneClass="tone-coral"
  icon={iconHtml}
  defaultInput={defaultInput()}
  compute={computeBpPercentile}
  {validate}
  autoSave={false}
  hidePersistenceUI={true}
  patientId={undefined}
  children={toolChildren}
/>
