<script lang="ts">
  import type { GrowthTimepoint, DatasetId } from './types';

  interface Props {
    index: number;
    timepoint: GrowthTimepoint;
    subjectSex: 'M' | 'F';
    subjectDownSyndrome: boolean;
    onUpdate: (updates: Partial<GrowthTimepoint>) => void;
    onRemove: () => void;
    showRemove?: boolean;
  }

  let {
    index,
    timepoint,
    subjectSex,
    subjectDownSyndrome,
    onUpdate,
    onRemove,
    showRemove = true,
  }: Props = $props();

  const isWeight = $derived(timepoint.measurement.includes('weight'));
  const isHead = $derived(timepoint.measurement.includes('head'));

  const valueLabel = $derived(
    isWeight ? 'Weight (kg)' : isHead ? 'Head Circumference (cm)' : 'Height (cm)'
  );
  const valueMin = $derived(isWeight ? 0.5 : isHead ? 25 : 30);
  const valueMax = $derived(isWeight ? 150 : isHead ? 65 : 210);
  const valuePlaceholder = $derived(isWeight ? 'e.g. 9.5' : isHead ? 'e.g. 45' : 'e.g. 76');

  function handleAgeValueChange(value: string) {
    onUpdate({ ageValue: value });
  }

  function handleAgeUnitChange(unit: 'days' | 'weeks' | 'months' | 'years') {
    onUpdate({ ageUnit: unit });
  }

  function handleValueChange(value: string) {
    onUpdate({ value });
  }

  function handleMeasurementChange(measurement: DatasetId) {
    onUpdate({ measurement, sex: subjectSex, downSyndrome: subjectDownSyndrome });
  }
</script>

<div class="rounded-2xl bg-white/75 p-3.5 border border-black/5 flex flex-col gap-3 mb-3">
  <div class="flex items-center justify-between gap-2">
    <span class="text-xs font-semibold uppercase tracking-wide opacity-70">
      Timepoint #{index + 1}
    </span>
    {#if showRemove}
      <button
        type="button"
        onclick={onRemove}
        class="text-xs px-2.5 py-1 rounded-lg tone-warning font-medium"
        aria-label="Remove timepoint #{index + 1}"
      >
        Remove
      </button>
    {/if}
  </div>

  <div class="grid grid-cols-2 gap-2.5">
    <div class="flex flex-col gap-1 min-w-0">
      <label for="tp-{index}-age-value" class="text-caption opacity-75">Age</label>
      <input
        id="tp-{index}-age-value"
        type="text"
        inputmode="decimal"
        placeholder="e.g. 12"
        value={timepoint.ageValue}
        oninput={(e) => handleAgeValueChange((e.target as HTMLInputElement).value)}
        class="input-base touch-target w-full min-w-0"
      />
    </div>

    <div class="flex flex-col gap-1 min-w-0">
      <label for="tp-{index}-age-unit" class="text-caption opacity-75">Unit</label>
      <select
        id="tp-{index}-age-unit"
        value={timepoint.ageUnit}
        onchange={(e) =>
          handleAgeUnitChange(
            (e.target as HTMLSelectElement).value as 'days' | 'weeks' | 'months' | 'years'
          )}
        class="input-base touch-target font-display font-semibold w-full min-w-0 px-3"
      >
        <option value="days">days</option>
        <option value="weeks">weeks</option>
        <option value="months">months</option>
        <option value="years">years</option>
      </select>
    </div>
  </div>

  <div class="flex flex-col gap-1 min-w-0">
    <label for="tp-{index}-measurement" class="text-caption opacity-75">Measurement</label>
    <select
      id="tp-{index}-measurement"
      value={timepoint.measurement}
      onchange={(e) => handleMeasurementChange((e.target as HTMLSelectElement).value as DatasetId)}
      class="input-base touch-target font-display font-semibold w-full min-w-0 px-3"
    >
      {#if subjectDownSyndrome}
        <option value={subjectSex === 'M' ? 'ds-boys-height-0-18' : 'ds-girls-height-0-18'}>
          Down Syndrome {subjectSex === 'M' ? 'Boy' : 'Girl'} height 0–18y
        </option>
        <option value={subjectSex === 'M' ? 'ds-boys-weight-0-18' : 'ds-girls-weight-0-18'}>
          Down Syndrome {subjectSex === 'M' ? 'Boy' : 'Girl'} weight 0–18y
        </option>
        <option value={subjectSex === 'M' ? 'ds-boys-head-0-18' : 'ds-girls-head-0-18'}>
          Down Syndrome {subjectSex === 'M' ? 'Boy' : 'Girl'} head 0–18y
        </option>
      {:else}
        <option value="who-boys-height-0-4">Boy height 0–4y</option>
        <option value="who-boys-height-2-18">Boy height 2–18y</option>
        <option value="who-girls-height-0-4">Girl height 0–4y</option>
        <option value="who-girls-height-2-18">Girl height 2–18y</option>
        <option value="who-boys-weight-0-4">Boy weight 0–4y</option>
        <option value="who-boys-weight-2-18">Boy weight 2–18y</option>
        <option value="who-girls-weight-0-4">Girl weight 0–4y</option>
        <option value="who-girls-weight-2-18">Girl weight 2–18y</option>
        <option value="who-boys-head-0-4">Boy head 0–4y</option>
        <option value="who-boys-head-2-18">Boy head 2–18y</option>
        <option value="who-girls-head-0-4">Girl head 0–4y</option>
        <option value="who-girls-head-2-18">Girl head 2–18y</option>
      {/if}
    </select>
  </div>

  <div class="flex flex-col gap-1 min-w-0">
    <label for="tp-{index}-value" class="text-caption opacity-75">{valueLabel}</label>
    <input
      id="tp-{index}-value"
      type="text"
      inputmode="decimal"
      placeholder={valuePlaceholder}
      value={timepoint.value}
      oninput={(e) => handleValueChange((e.target as HTMLInputElement).value)}
      min={String(valueMin)}
      max={String(valueMax)}
      class="input-base touch-target w-full min-w-0"
    />
  </div>
</div>
