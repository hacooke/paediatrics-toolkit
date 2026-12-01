<script lang="ts">
  import BaseTool from '../BaseTool.svelte';
  import StepperInput from '../StepperInput.svelte';

  // Types
  interface WeightLossInput {
    birthWeight: string;
    currentWeight: string;
  }

  interface WeightLossOutput {
    percentLoss: number;
    severity: 'success' | 'warning' | 'critical';
  }

  // Default input (empty strings for placeholder UX)
  const defaultInput: WeightLossInput = { birthWeight: '', currentWeight: '' };

  // Validation
  function validate(input: WeightLossInput): string[] {
    const errors: string[] = [];

    if (input.birthWeight === '' || input.birthWeight === null) {
      errors.push('Birth weight is required');
    } else {
      const bw = Number(input.birthWeight);
      if (Number.isNaN(bw)) {
        errors.push('Birth weight must be a number');
      } else if (bw <= 0) {
        errors.push('Birth weight must be greater than 0');
      }
    }

    if (input.currentWeight === '' || input.currentWeight === null) {
      errors.push('Current weight is required');
    } else {
      const cw = Number(input.currentWeight);
      if (Number.isNaN(cw)) {
        errors.push('Current weight must be a number');
      } else if (cw < 0) {
        errors.push('Current weight cannot be negative');
      }
    }

    // Cross-field validation: CW ≤ BW
    if (input.birthWeight !== '' && input.currentWeight !== '') {
      const bw = Number(input.birthWeight);
      const cw = Number(input.currentWeight);
      if (!Number.isNaN(bw) && !Number.isNaN(cw) && cw > bw) {
        errors.push('Current weight cannot exceed birth weight');
      }
    }

    return errors;
  }

  // Computation
  function compute(input: WeightLossInput): WeightLossOutput {
    const bw = Number(input.birthWeight);
    const cw = Number(input.currentWeight);

    const percentLossRaw = ((bw - cw) / bw) * 100;
    // Round to 1 decimal place for display AND categorization
    const percentLoss = Math.round(percentLossRaw * 10) / 10;

    let severity: 'success' | 'warning' | 'critical';
    if (percentLoss < 10) {
      severity = 'success';
    } else if (percentLoss < 12.5) {
      severity = 'warning';
    } else {
      severity = 'critical';
    }

    return { percentLoss, severity };
  }

  // Severity label text
  function getSeverityLabel(severity: WeightLossOutput['severity']): string {
    switch (severity) {
      case 'success':
        return '< 10% — Normal weight loss';
      case 'warning':
        return '10–12.5% — Borderline, assess feeding';
      case 'critical':
        return '≥ 12.5% — Significant weight loss, clinical review needed';
    }
  }

  // Guideline URL from tools-data.ts
  const GUIDELINE_URL = 'https://www.nice.org.uk/guidance/ng75';
  const GUIDELINE_LABEL = 'NICE NG75: Faltering growth';

  // Icon as HTML string for BaseTool
  const iconHtml = `<svg class="size-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M 6.2 14.6 L 5.5 17.8 C 5.3 18.6, 5.9 19.3, 6.8 19.3 L 17.2 19.3 C 18.1 19.3, 18.7 18.6, 18.5 17.8 L 17.8 14.6" /><path d="M 8.6 16.4 C 10.6 15.6, 13.4 15.6, 15.4 16.4 C 15.7 16.5, 15.8 16.8, 15.7 17.1 L 15.1 18.1 C 15.0 18.3, 14.7 18.4, 14.4 18.3 C 12.8 17.8, 11.2 17.8, 9.6 18.3 C 9.3 18.4, 9.0 18.3, 8.9 18.1 L 8.3 17.1 C 8.2 16.8, 8.3 16.5, 8.6 16.4 Z" stroke-width="0.7" /><line x1="9.6" y1="16.1" x2="9.8" y2="16.6" stroke-width="0.6" /><line x1="10.8" y1="15.9" x2="10.9" y2="16.4" stroke-width="0.6" /><line x1="12.0" y1="15.8" x2="12.0" y2="16.3" stroke-width="0.6" /><line x1="13.2" y1="15.9" x2="13.1" y2="16.4" stroke-width="0.6" /><line x1="14.4" y1="16.1" x2="14.2" y2="16.6" stroke-width="0.6" /><polygon points="11.75,17.9 12.0,16.55 12.25,17.9" fill="currentColor" stroke="none" /><path d="M 4.4 12.1 C 3.2 12.1, 3.2 13.4, 4.4 13.9 C 5.6 14.4, 7.0 14.6, 8.6 14.6 L 15.4 14.6 C 17.0 14.6, 18.4 14.4, 19.6 13.9 C 20.8 13.4, 20.8 12.1, 19.6 12.1 C 19.0 12.1, 18.4 12.5, 17.6 12.8 C 16.8 13.1, 15.8 13.2, 14.6 13.2 L 8.8 13.2 C 7.4 13.2, 6.4 12.8, 5.4 12.3 C 5.0 12.1, 4.7 12.1, 4.4 12.1 Z" /><path d="M 10.4 8.3 C 13.2 7.6, 16.6 8.0, 18.4 9.4 C 19.4 10.2, 19.6 11.2, 19.3 12.1" /><path d="M 14.4 8.0 C 15.1 10.0, 14.3 12.0, 12.1 13.2" /><g transform="translate(7.4, 9.4) rotate(-38)"><path d="M -2.7 1.3 C -3.3 1.3, -3.3 0.2, -2.7 0.2 C -3.0 -1.5, -1.7 -3.1, 0.0 -3.1 C 1.7 -3.1, 3.0 -1.5, 2.7 0.2 C 3.3 0.2, 3.3 1.3, 2.7 1.3 C 2.2 2.7, 1.1 3.3, 0.0 3.3 C -1.1 3.3, -2.2 2.7, -2.7 1.3 Z" /><path d="M -0.8 -2.3 C -1.3 -2.9, -1.3 -3.7, -0.9 -4.3" /><path d="M 0.1 -2.4 C -0.3 -3.0, -0.3 -3.8, 0.1 -4.3" /><circle cx="-1.1" cy="-0.2" r="0.32" fill="currentColor" stroke="none" /><circle cx="1.1" cy="-0.2" r="0.32" fill="currentColor" stroke="none" /><path d="M -0.8 1.1 C -0.4 1.7, 0.4 1.7, 0.8 1.1" /></g></svg>`;

  // Sanitize input: keep only digits and one decimal point
  function sanitizeNumberInput(value: string): string {
    const cleaned = value.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    if (parts.length > 2) {
      return parts[0] + '.' + parts.slice(1).join('');
    }
    return cleaned;
  }

  // Helper to check if an error is for a specific field
  function hasErrorFor(errors: string[], keywords: string[]): boolean {
    return errors.some(err => keywords.some(kw => err.includes(kw)));
  }

  function getErrorFor(errors: string[], keywords: string[]): string | undefined {
    return errors.find(err => keywords.some(kw => err.includes(kw)));
  }

  // Check if output should be displayed
  function shouldShowOutput(input: WeightLossInput, output: WeightLossOutput): boolean {
    return output?.percentLoss !== undefined && input.birthWeight !== '' && input.currentWeight !== '';
  }

  // oninput handler that sanitizes and syncs DOM with Svelte state
  function handleNumericInput(
    key: keyof WeightLossInput,
    e: Event,
    setInput: (key: keyof WeightLossInput, value: string) => void
  ) {
    const el = e.currentTarget as HTMLInputElement;
    const cleaned = sanitizeNumberInput(el.value);
    el.value = cleaned;
    setInput(key, cleaned);
  }
</script>

<BaseTool
  toolId="weight-loss"
  title="% Weight Loss"
  toneClass="tone-mint"
  icon={iconHtml}
  {defaultInput}
  {compute}
  {validate}
  autoSave={false}
  hidePersistenceUI={true}
  patientId={undefined}
>
  {#snippet children(input: WeightLossInput, output: WeightLossOutput, errors: string[], setInput: (key: keyof WeightLossInput, value: string) => void)}
    <div class="flex flex-col gap-4">
      <!-- Description -->
      <p class="text-caption ink-secondary">Newborn weight change tracking & clinical thresholds</p>

      <!-- Input fields -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <!-- Birth Weight -->
        <div class="flex flex-col gap-1.5">
          <label for="birth-weight" class="flex items-baseline gap-1.5">
            <span class="font-display text-lg font-bold">BW</span>
            <span class="text-caption ink-muted">Birth Weight</span>
          </label>
          <StepperInput
            id="birth-weight"
            ariaLabel="Birth weight"
            value={input.birthWeight}
            step={input.birthWeight !== '' && (input.birthWeight.includes('.') || Number(input.birthWeight) < 20) ? 0.05 : 10}
            min={0}
            max={10000}
            placeholder="e.g. 3500"
            ariaDescribedby="birth-weight-hint"
            ariaInvalid={hasErrorFor(errors, ['Birth'])}
            onChange={(val) => setInput('birthWeight', val)}
          />
          {#if hasErrorFor(errors, ['Birth'])}
            <p id="birth-weight-hint" class="text-caption" style="color: var(--feedback-critical-ink);" role="alert">
              {getErrorFor(errors, ['Birth'])}
            </p>
          {:else}
            <p id="birth-weight-hint" class="text-caption ink-muted">Enter in grams or kg (use same unit for both)</p>
          {/if}
        </div>

        <!-- Current Weight -->
        <div class="flex flex-col gap-1.5">
          <label for="current-weight" class="flex items-baseline gap-1.5">
            <span class="font-display text-lg font-bold">CW</span>
            <span class="text-caption ink-muted">Current Weight</span>
          </label>
          <StepperInput
            id="current-weight"
            ariaLabel="Current weight"
            value={input.currentWeight}
            step={input.currentWeight !== '' && (input.currentWeight.includes('.') || Number(input.currentWeight) < 20) ? 0.05 : 10}
            min={0}
            max={10000}
            placeholder="e.g. 3150"
            ariaDescribedby="current-weight-hint"
            ariaInvalid={hasErrorFor(errors, ['Current', 'exceed'])}
            onChange={(val) => setInput('currentWeight', val)}
          />
          {#if hasErrorFor(errors, ['Current', 'exceed'])}
            <p id="current-weight-hint" class="text-caption" style="color: var(--feedback-critical-ink);" role="alert">
              {getErrorFor(errors, ['Current', 'exceed'])}
            </p>
          {:else}
            <p id="current-weight-hint" class="text-caption ink-muted">Enter in same unit as birth weight</p>
          {/if}
        </div>
      </div>

      <!-- Output card -->
      {#if shouldShowOutput(input, output)}
        <div class="rounded-lg p-5 md:p-6 text-center tone-{output.severity}" role="status" aria-live="polite">
          <div class="font-display text-2xl md:text-3xl font-bold mb-2">
            % WEIGHT LOSS: {output.percentLoss.toFixed(1)}%
          </div>
          <p class="text-body opacity-90">{getSeverityLabel(output.severity)}</p>
        </div>
      {:else if errors.length > 0 && (input.birthWeight !== '' || input.currentWeight !== '')}
        <!-- Show nothing extra when there are errors - BaseTool shows error box -->
      {:else}
        <!-- Show hint when inputs are empty -->
        <div class="rounded-lg p-4 md:p-5 text-center bg-container-low">
          <p class="text-body ink-secondary">Enter both weights to calculate percentage weight loss</p>
        </div>
      {/if}

      <!-- Guideline link footer -->
      <footer class="mt-2 pt-4 border-t" style="border-color: var(--surface-container-low);">
        <p class="text-caption ink-secondary text-center">
          Guideline:
          <a
            href={GUIDELINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            class="underline hover:no-underline ml-1"
          >
            {GUIDELINE_LABEL}
          </a>
        </p>
      </footer>
    </div>
  {/snippet}
</BaseTool>
