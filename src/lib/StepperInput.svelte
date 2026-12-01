<script lang="ts">
  interface Props {
    id?: string;
    value: string;
    onChange: (value: string) => void;
    onFocus?: () => void;
    step?: number;
    min?: number;
    max?: number;
    allowDecimal?: boolean;
    placeholder?: string;
    ariaLabel?: string;
    ariaDescribedby?: string;
    ariaInvalid?: boolean;
    size?: 'md' | 'sm';
  }

  let {
    id,
    value,
    onChange,
    onFocus,
    step = 1,
    min = 0,
    max = 999999,
    allowDecimal = true,
    placeholder = '',
    ariaLabel,
    ariaDescribedby,
    ariaInvalid,
    size = 'md',
  }: Props = $props();

  function sanitize(raw: string): string {
    if (!allowDecimal) {
      return raw.replace(/[^0-9]/g, '');
    }
    const cleaned = raw.replace(/[^0-9.]/g, '');
    const parts = cleaned.split('.');
    return parts.length > 2 ? parts[0] + '.' + parts.slice(1).join('') : cleaned;
  }

  function handleStep(delta: number) {
    onFocus?.();
    const current = Number(value);
    const base = Number.isNaN(current) || current <= 0 ? (min > 0 ? min : 0) : current;
    const rawNext = base + delta;
    // Round to 2 decimal places max to eliminate JS float drift (e.g. 12.300000000000001)
    const rounded = Math.round(rawNext * 100) / 100;
    const clamped = Math.min(max, Math.max(min, rounded));
    onChange(String(clamped));
  }

  function handleInput(e: Event) {
    const el = e.currentTarget as HTMLInputElement;
    const cleaned = sanitize(el.value);
    el.value = cleaned;
    onChange(cleaned);
  }
</script>

<div
  class="flex items-center rounded-2xl bg-white shadow-xs border border-black/5 focus-within:ring-2 focus-within:ring-sky-500/40 {size === 'sm' ? 'px-1.5 py-1' : 'px-2 py-1.5'}"
>
  <button
    type="button"
    aria-label="Decrease {ariaLabel ?? 'value'}"
    onclick={() => handleStep(-step)}
    class="rounded-xl flex items-center justify-center font-bold opacity-70 hover:opacity-100 hover:bg-black/5 active:scale-95 transition select-none shrink-0 {size === 'sm' ? 'size-8 text-base' : 'size-10 text-lg'}"
  >
    −
  </button>

  <input
    {id}
    type="text"
    inputmode={allowDecimal ? 'decimal' : 'numeric'}
    autocomplete="off"
    aria-label={ariaLabel}
    aria-describedby={ariaDescribedby}
    aria-invalid={ariaInvalid}
    class="w-full bg-transparent text-center font-display font-semibold focus:outline-none {size === 'sm' ? 'px-1 text-base' : 'px-2 text-lg'}"
    {placeholder}
    {value}
    onfocus={onFocus}
    oninput={handleInput}
  />

  <button
    type="button"
    aria-label="Increase {ariaLabel ?? 'value'}"
    onclick={() => handleStep(step)}
    class="rounded-xl flex items-center justify-center font-bold opacity-70 hover:opacity-100 hover:bg-black/5 active:scale-95 transition select-none shrink-0 {size === 'sm' ? 'size-8 text-base' : 'size-10 text-lg'}"
  >
    +
  </button>
</div>
