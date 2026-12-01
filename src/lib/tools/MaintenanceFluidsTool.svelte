<script lang="ts">
  import BaseTool from '../BaseTool.svelte';
  import StepperInput from '../StepperInput.svelte';
  import { computeMaintenance, type MaintenanceOutput } from '../calculations/maintenanceFluids';

  type ToolInput = {
    weightKg: string;
    maintenancePercent: number;
  };

  const defaultInput: ToolInput = {
    weightKg: '',
    maintenancePercent: 100,
  };

  let isCustomPercent = $state(false);

  const guidelineUrl = 'https://www.nice.org.uk/guidance/ng29';
  const guidelineLabel = 'NICE NG29: Intravenous fluid therapy in children';

  const iconHtml = `
    <svg class="size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M 8.2 3.8 C 8.2 2.4, 11.4 2.4, 11.4 3.8 C 13.0 3.9, 13.8 4.4, 13.8 5.4 L 13.8 11.2 C 13.8 12.1, 12.0 13.0, 10.7 13.8 L 8.9 13.8 C 7.6 13.0, 5.8 12.1, 5.8 11.2 L 5.8 5.4 C 5.8 4.4, 6.6 3.9, 8.2 3.8 Z" />
      <circle cx="9.8" cy="3.9" r="0.65" />
      <path d="M 5.8 7.5 Q 7.8 7.9, 9.8 7.5 T 13.8 7.5" stroke-width="0.8" />
      <line x1="12.1" y1="5.7" x2="13.8" y2="5.7" stroke-width="0.7" />
      <line x1="12.7" y1="6.6" x2="13.8" y2="6.6" stroke-width="0.7" />
      <line x1="12.1" y1="8.4" x2="13.8" y2="8.4" stroke-width="0.7" />
      <line x1="12.7" y1="9.3" x2="13.8" y2="9.3" stroke-width="0.7" />
      <line x1="12.1" y1="10.2" x2="13.8" y2="10.2" stroke-width="0.7" />
      <rect x="8.8" y="13.8" width="2.0" height="1.1" rx="0.25" />
      <path d="M 9.0 14.9 L 10.6 14.9 L 10.2 17.2 L 9.4 17.2 Z" />
      <path d="M 9.8 17.2 L 9.8 18.8 C 9.8 21.8, 15.6 21.8, 15.6 18.8 L 15.6 7.8, 17.6 7.8, 17.6 9.1" />
      <rect x="15.0" y="14.2" width="1.2" height="1.3" rx="0.3" fill="none" />
    </svg>
  `;

  function validate(input: ToolInput): string[] {
    const errors: string[] = [];
    const weight = Number(input.weightKg);

    if (input.weightKg === '' || Number.isNaN(weight)) {
      errors.push('Weight is required');
    } else if (weight <= 0) {
      errors.push('Weight must be greater than 0');
    } else if (weight > 200) {
      errors.push('Weight must be 200 kg or less');
    }

    if (
      input.maintenancePercent === null ||
      input.maintenancePercent === undefined ||
      Number.isNaN(input.maintenancePercent) ||
      input.maintenancePercent <= 0
    ) {
      errors.push('Maintenance percentage must be greater than 0');
    } else if (input.maintenancePercent > 200) {
      errors.push('Maintenance percentage must be 200% or less');
    }

    return errors;
  }

  function computeWrapper(input: ToolInput): MaintenanceOutput {
    const weight = Number(input.weightKg);

    if (Number.isNaN(weight) || weight <= 0 || input.maintenancePercent <= 0) {
      return { totalVolumePerDay: 0, hourlyRate: 0 };
    }
    return computeMaintenance({
      weightKg: weight,
      maintenancePercent: input.maintenancePercent,
    });
  }

  function shouldShowResults(input: ToolInput, errors: string[]): boolean {
    const weight = Number(input.weightKg);
    return (
      input.weightKg !== '' &&
      !Number.isNaN(weight) &&
      weight > 0 &&
      errors.length === 0
    );
  }
</script>

{#snippet toolChildren(
  input: ToolInput,
  output: MaintenanceOutput,
  errors: string[],
  setInput: (key: keyof ToolInput, value: ToolInput[keyof ToolInput]) => void
)}
  {@const usingCustom =
    isCustomPercent || (input.maintenancePercent !== 100 && input.maintenancePercent !== 50)}

  <div class="flex flex-col gap-5">
    <!-- Weight Input -->
    <div class="flex flex-col gap-2">
      <label for="weight" class="font-medium text-body">WEIGHT (kg)</label>
      <StepperInput
        id="weight"
        ariaLabel="Weight in kilograms"
        value={input.weightKg}
        step={0.5}
        min={0.5}
        max={200}
        placeholder="e.g. 12.5"
        onChange={(val) => setInput('weightKg', val)}
      />
    </div>

    <!-- Maintenance Percentage -->
    <fieldset class="flex flex-col gap-2.5">
      <legend class="font-medium text-body mb-1">MAINTENANCE PERCENTAGE</legend>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-2.5">
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="maintenancePercent"
            checked={!usingCustom && input.maintenancePercent === 100}
            onchange={() => {
              isCustomPercent = false;
              setInput('maintenancePercent', 100);
            }}
            class="accent-sky size-5"
          />
          <span class="text-body">Full (100%)</span>
        </label>

        <label class="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="maintenancePercent"
            checked={!usingCustom && input.maintenancePercent === 50}
            onchange={() => {
              isCustomPercent = false;
              setInput('maintenancePercent', 50);
            }}
            class="accent-sky size-5"
          />
          <span class="text-body">Half (50%)</span>
        </label>

        <div class="flex items-center gap-2">
          <label class="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="maintenancePercent"
              checked={usingCustom}
              onchange={() => {
                isCustomPercent = true;
              }}
              class="accent-sky size-5"
            />
            <span class="text-body">Other:</span>
          </label>

          <div class="w-32">
            <StepperInput
              size="sm"
              ariaLabel="Custom maintenance percentage"
              allowDecimal={false}
              value={usingCustom && input.maintenancePercent > 0
                ? String(input.maintenancePercent)
                : ''}
              step={5}
              min={5}
              max={200}
              placeholder="%"
              onFocus={() => {
                isCustomPercent = true;
              }}
              onChange={(val) => {
                isCustomPercent = true;
                setInput('maintenancePercent', val === '' ? 0 : Number(val));
              }}
            />
          </div>
        </div>
      </div>
    </fieldset>

    <!-- Results -->
    {#if shouldShowResults(input, errors)}
      <div class="grid grid-cols-2 gap-3 pt-1" role="status" aria-live="polite">
        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">
            Total Volume
          </div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {output.totalVolumePerDay.toFixed(1)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mL / day</div>
        </div>

        <div class="rounded-2xl bg-white/85 backdrop-blur-xs p-4 text-center shadow-xs border border-white">
          <div class="text-xs font-medium uppercase tracking-wide opacity-65 mb-1">
            Infusion Rate
          </div>
          <div class="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            {output.hourlyRate.toFixed(1)}
          </div>
          <div class="text-caption opacity-75 mt-0.5">mL / hr</div>
        </div>
      </div>
    {:else if errors.length === 0}
      <div class="rounded-2xl bg-white/50 p-4 text-center border border-white/60">
        <p class="text-body opacity-75">Enter patient weight to calculate maintenance fluids</p>
      </div>
    {/if}

    <!-- Guideline Reference -->
    <div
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
        href={guidelineUrl}
        target="_blank"
        rel="noopener noreferrer"
        class="underline hover:no-underline"
      >
        {guidelineLabel}
      </a>
    </div>
  </div>
{/snippet}

<BaseTool
  toolId="maintenance-fluids"
  title="Maintenance Fluids"
  toneClass="tone-sky"
  icon={iconHtml}
  {defaultInput}
  compute={computeWrapper}
  {validate}
  autoSave={false}
  hidePersistenceUI={true}
  patientId={undefined}
  children={toolChildren}
/>
