<script lang="ts">
  import BaseTool from '../BaseTool.svelte';
  import StepperInput from '../StepperInput.svelte';
  import {
    computeWetflag,
    type WetflagInput,
    type WetflagOutput,
    validateWetflag,
  } from '../calculations/wetflag';

  // Local string-backed input so decimal typing (e.g. "2." -> "2.5") is never stripped mid-entry
  interface ToolFormInput {
    ageYears: string;
    weightKg: string;
  }

  const defaultInput: ToolFormInput = {
    ageYears: '5',
    weightKg: '',
  };

  const GUIDELINE_URL =
    'https://www.resus.org.uk/library/2021-resuscitation-guidelines/paediatric-advanced-life-support';
  const GUIDELINE_LABEL = 'Resuscitation Council UK: Paediatric Advanced Life Support';

  const iconHtml = `
    <svg class="size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <line x1="4.4" y1="3.8" x2="4.4" y2="20.6" stroke-width="0.9" />
      <path d="M 4.4 3.8 C 8.2 2.6, 11.4 5.0, 15.2 3.8 C 17.1 3.2, 18.5 3.4, 19.6 3.8 L 19.6 15.6 C 18.5 15.2, 17.1 15.0, 15.2 15.6 C 11.4 16.8, 8.2 14.4, 4.4 15.6" />
      <g transform="translate(12.0, 9.7) scale(0.54) translate(-12.0, -12.0)">
        <path d="M 6.0 18.6 L 18.0 18.6" stroke-width="1.3" />
        <rect x="6.8" y="16.4" width="10.4" height="2.2" rx="0.4" stroke-width="1.2" />
        <path d="M 6.8 16.4 C 6.8 12.6, 8.2 9.2, 12.0 9.2 C 15.8 9.2, 17.2 12.6, 17.2 16.4" stroke-width="1.2" />
        <path d="M 9.1 14.4 C 9.2 12.6, 10.1 11.2, 11.4 10.8" stroke-width="0.95" />
        <line x1="4.4" y1="13.5" x2="2.6" y2="13.5" stroke-width="1.1" />
        <line x1="6.2" y1="9.6" x2="4.8" y2="8.2" stroke-width="1.1" />
        <line x1="12.0" y1="7.2" x2="12.0" y2="5.4" stroke-width="1.1" />
        <line x1="17.8" y1="9.6" x2="19.2" y2="8.2" stroke-width="1.1" />
        <line x1="19.6" y1="13.5" x2="21.4" y2="13.5" stroke-width="1.1" />
      </g>
    </svg>
  `;

  function toWetflagInput(form: ToolFormInput): WetflagInput {
    const parsedAge = form.ageYears.trim() === '' ? Number.NaN : Number(form.ageYears);
    const parsedWeight =
      form.weightKg.trim() === '' ? undefined : Number(form.weightKg);

    return {
      ageYears: parsedAge,
      weightKg: parsedWeight,
    };
  }

  function validate(input: ToolFormInput): string[] {
    return validateWetflag(toWetflagInput(input));
  }

  function compute(input: ToolFormInput): WetflagOutput {
    const parsed = toWetflagInput(input);
    if (Number.isNaN(parsed.ageYears) || parsed.ageYears < 1 || parsed.ageYears > 10) {
      return {
        weightKg: 0,
        estimated: true,
        energyJ: 0,
        tubeSizeMm: 0,
        fluidMl: 0,
        lorazepamMg: 0,
        adrenalineMcg: 0,
        adrenalineMl: 0,
        glucoseMl: 0,
      };
    }
    return computeWetflag(parsed);
  }

  function shouldShowResults(input: ToolFormInput, errors: string[]): boolean {
    const age = Number(input.ageYears);
    return (
      input.ageYears.trim() !== '' &&
      !Number.isNaN(age) &&
      age >= 1 &&
      age <= 10 &&
      errors.length === 0
    );
  }

  // Format up to 2 decimals without trailing zeros (e.g. 1.25 -> "1.25", 1.00 -> "1.0")
  function formatDose(value: number): string {
    const rounded = Math.round(value * 100) / 100;
    return Number.isInteger(rounded * 10) ? rounded.toFixed(1) : rounded.toFixed(2);
  }
</script>

{#snippet toolChildren(
  input: ToolFormInput,
  output: WetflagOutput,
  errors: string[],
  setInput: (key: keyof ToolFormInput, value: ToolFormInput[keyof ToolFormInput]) => void
)}
  {@const ageError = errors.find((e) => e.toLowerCase().includes('age'))}
  {@const weightError = errors.find((e) => e.toLowerCase().includes('weight'))}
  {@const cuffedTubeMm = Math.max(3.0, output.tubeSizeMm - 0.5)}

  <div class="flex flex-col gap-5" data-tone="coral">
    <p class="text-caption opacity-80">
      Paediatric resuscitation drug doses &amp; equipment sizing — WET FLAG mnemonic
    </p>

    <!-- Input Grid: Age (required) + Weight (optional) -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <!-- Age Input (Required) -->
      <div class="flex flex-col gap-1.5">
        <label for="wetflag-age" class="flex items-baseline gap-1.5">
          <span class="font-display text-lg font-bold">Age</span>
          <span class="text-caption ink-muted">(years)</span>
          <span class="text-xs text-red-600" aria-hidden="true">*</span>
        </label>
        <StepperInput
          id="wetflag-age"
          ariaLabel="Age in years"
          value={input.ageYears}
          step={0.5}
          min={1}
          max={10}
          placeholder="e.g. 5"
          ariaDescribedby="age-hint"
          ariaInvalid={Boolean(ageError)}
          onChange={(val) => setInput('ageYears', val)}
        />
        {#if ageError}
          <p id="age-hint" class="text-caption" style="color: var(--feedback-critical-ink);" role="alert">
            {ageError}
          </p>
        {:else}
          <p id="age-hint" class="text-caption ink-muted">Required: 1–10 years (half-years allowed)</p>
        {/if}
      </div>

      <!-- Weight Input (Optional) -->
      <div class="flex flex-col gap-1.5">
        <label for="wetflag-weight" class="flex items-baseline gap-1.5">
          <span class="font-display text-lg font-bold">Weight</span>
          <span class="text-caption ink-muted">(kg)</span>
          <span class="text-xs opacity-50">(optional)</span>
        </label>
        <StepperInput
          id="wetflag-weight"
          ariaLabel="Weight in kilograms (optional)"
          value={input.weightKg}
          step={0.5}
          min={0.5}
          max={200}
          placeholder="e.g. 18.5"
          ariaDescribedby="weight-hint"
          ariaInvalid={Boolean(weightError)}
          onChange={(val) => setInput('weightKg', val)}
        />
        {#if weightError}
          <p id="weight-hint" class="text-caption" style="color: var(--feedback-critical-ink);" role="alert">
            {weightError}
          </p>
        {:else}
          <p id="weight-hint" class="text-caption ink-muted">Optional: overrides estimated weight</p>
        {/if}
      </div>
    </div>

    <!-- Output Grid -->
    {#if shouldShowResults(input, errors)}
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1" role="status" aria-live="polite">
        <!-- W: Weight Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="flex items-center justify-center gap-1.5 mb-1">
            <div class="text-xs font-medium uppercase tracking-wide opacity-65">Weight</div>
            {#if output.estimated}
              <span
                class="inline-flex items-center px-2 py-0.5 rounded-pill text-xs font-semibold"
                style="background: var(--accent); color: var(--ink);"
              >
                est
              </span>
            {/if}
          </div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {output.weightKg.toFixed(1)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">kg</div>
        </div>

        <!-- E: Energy Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">Energy</div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {Math.round(output.energyJ)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">J (4 J/kg)</div>
        </div>

        <!-- T: Tube Size Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">Tube Size</div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {output.tubeSizeMm.toFixed(1)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mm uncuffed</div>
          <div class="text-caption font-semibold mt-1 opacity-80">
            {cuffedTubeMm.toFixed(1)} mm cuffed
          </div>
        </div>

        <!-- F: Fluid Bolus Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">Fluid Bolus</div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {output.fluidMl.toFixed(1)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mL (10 mL/kg)</div>
        </div>

        <!-- L: Lorazepam Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">Lorazepam</div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {formatDose(output.lorazepamMg)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mg (0.1 mg/kg)</div>
        </div>

        <!-- A: Adrenaline Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">
            Adrenaline (1:10,000)
          </div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {Math.round(output.adrenalineMcg)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mcg (10 mcg/kg)</div>
          <div class="text-caption font-semibold mt-1 opacity-80">
            = {formatDose(output.adrenalineMl)} mL
          </div>
        </div>

        <!-- G: Glucose 10% Card -->
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white sm:col-span-2 lg:col-span-3">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">Glucose 10%</div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {output.glucoseMl.toFixed(1)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mL (2 mL/kg)</div>
        </div>
      </div>
    {:else if errors.length === 0}
      <div class="rounded-2xl bg-white/50 p-4 text-center border border-white/60">
        <p class="text-body opacity-75">Enter age (1–10 years) to calculate WET FLAG parameters</p>
      </div>
    {/if}

    <!-- Mnemonic Reference (W E T F L A G) -->
    <div class="rounded-2xl bg-white/70 p-3 border border-white/80">
      <div class="grid grid-cols-4 sm:grid-cols-7 gap-2 text-center text-caption">
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">W</span>
          <span class="opacity-70">Weight</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">E</span>
          <span class="opacity-70">Energy</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">T</span>
          <span class="opacity-70">Tube</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">F</span>
          <span class="opacity-70">Fluid</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">L</span>
          <span class="opacity-70">Lorazepam</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">A</span>
          <span class="opacity-70">Adrenaline</span>
        </div>
        <div class="flex flex-col items-center gap-0.5">
          <span class="font-display font-bold text-lg">G</span>
          <span class="opacity-70">Glucose</span>
        </div>
      </div>
    </div>

    <!-- Guideline Reference -->
    <footer
      class="pt-4 border-t flex items-center justify-center gap-2 text-caption opacity-70"
      style="border-color: rgba(0, 0, 0, 0.08);"
    >
      <svg
        class="shrink-0 size-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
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
  toolId="wetflag"
  title="WET FLAG"
  toneClass="tone-coral"
  icon={iconHtml}
  {defaultInput}
  {compute}
  {validate}
  autoSave={false}
  hidePersistenceUI={true}
  patientId={undefined}
  children={toolChildren}
/>
