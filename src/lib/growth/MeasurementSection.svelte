<script lang="ts">
  import type { MeasurementEntry, MeasurementType } from './types';

  interface Props {
    type: MeasurementType;
    title: string;
    unitLabel: string;
    placeholder: string;
    entries: MeasurementEntry[];
    onAdd: () => void;
    onUpdate: (id: string, updates: Partial<MeasurementEntry>) => void;
    onRemove: (id: string) => void;
  }

  let {
    type,
    title,
    unitLabel,
    placeholder,
    entries,
    onAdd,
    onUpdate,
    onRemove,
  }: Props = $props();
</script>

<section class="rounded-2xl bg-white/90 p-4 border border-white/50 flex flex-col gap-3">
  <div class="flex items-center justify-between gap-2">
    <h3 class="font-semibold text-body">{title}</h3>
    <button
      type="button"
      onclick={onAdd}
      aria-label="Add {title.toLowerCase()} measurement"
      class="btn-base text-xs sm:text-sm accent-peach font-semibold px-3 py-1.5"
    >
      + Add
    </button>
  </div>

  {#if entries.length === 0}
    <p class="text-caption opacity-65">
      No {title.toLowerCase()} measurements added. Tap "+ Add" to enter a reading.
    </p>
  {:else}
    <div class="flex flex-col gap-2.5">
      {#each entries as entry, index (entry.id)}
        <div class="rounded-xl bg-white/80 p-3 border border-black/5 flex flex-col gap-2.5 overflow-hidden">
          <div class="flex items-center justify-between gap-2">
            <span class="text-xs font-semibold uppercase tracking-wide opacity-65">
              {title} #{index + 1}
            </span>
            <button
              type="button"
              onclick={() => onRemove(entry.id)}
              class="text-xs px-2 py-0.5 rounded-lg tone-warning font-medium"
              aria-label="Remove {title.toLowerCase()} measurement #{index + 1}"
            >
              Remove
            </button>
          </div>

          <div class="flex flex-col gap-2">
            <!-- Line 1: Compact Age label + Input + Unit dropdown -->
            <div class="grid grid-cols-[auto_minmax(0,1fr)_minmax(0,1.15fr)] items-center gap-2">
              <label
                for="{type}-{entry.id}-age"
                class="text-caption font-medium opacity-80 shrink-0"
              >
                Age
              </label>
              <input
                id="{type}-{entry.id}-age"
                type="text"
                inputmode="decimal"
                placeholder="e.g. 6"
                value={entry.ageValue}
                oninput={(e) =>
                  onUpdate(entry.id, { ageValue: (e.currentTarget as HTMLInputElement).value })}
                class="input-base touch-target !w-full min-w-0 max-w-full px-2.5"
              />
              <select
                id="{type}-{entry.id}-unit"
                aria-label="Age unit for {title.toLowerCase()} #{index + 1}"
                value={entry.ageUnit}
                onchange={(e) =>
                  onUpdate(entry.id, {
                    ageUnit: (e.currentTarget as HTMLSelectElement).value as
                      | 'days'
                      | 'weeks'
                      | 'months'
                      | 'years',
                  })}
                class="input-base touch-target font-display font-semibold !w-full min-w-0 max-w-full px-2.5"
              >
                <option value="days">days</option>
                <option value="weeks">weeks</option>
                <option value="months">months</option>
                <option value="years">years</option>
              </select>
            </div>

            <!-- Line 2: Measurement Label + Input -->
            <div class="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2">
              <label
                for="{type}-{entry.id}-val"
                class="text-caption font-medium opacity-80 shrink-0"
              >
                {unitLabel}
              </label>
              <input
                id="{type}-{entry.id}-val"
                type="text"
                inputmode="decimal"
                {placeholder}
                value={entry.value}
                oninput={(e) =>
                  onUpdate(entry.id, { value: (e.currentTarget as HTMLInputElement).value })}
                class="input-base touch-target !w-full min-w-0 max-w-full px-2.5"
              />
            </div>
          </div>
        </div>
      {/each}
    </div>
  {/if}
</section>
