<script lang="ts" generics="TInput extends Record<string, unknown>, TOutput extends Record<string, unknown>">
  import { onMount, type Snippet } from 'svelte';
  import { saveToolEntry, getLatestToolEntry } from '../stores/toolStore';

  interface _Props {
    toolId: string;
    title: string;
    toneClass: string;
    icon: string;
    defaultInput: TInput;
    compute: (input: TInput) => TOutput;
    validate?: (input: TInput) => string[];
    patientId?: string;
    autoSave?: boolean;
    /** Hide Save/Clear buttons and restore indicator (for stateless tools) */
    hidePersistenceUI?: boolean;
    children: Snippet<[TInput, TOutput, string[], (key: keyof TInput, value: unknown) => void]>;
  }

  let { toolId, title, toneClass, icon, defaultInput, compute, validate, patientId, autoSave = true, hidePersistenceUI = false, interactive = false, children } = $props();

  // Reactive state - initialize with defaultInput; onMount restores saved data if present
  // svelte-ignore state_referenced_locally
  let input = $state.raw<TInput>({ ...defaultInput });
  let output = $derived.by(() => compute(input));
  let errors = $derived.by(() => validate ? validate(input) : []);
  let isRestored = $state(false);

  // Update single input field
  function setInput<K extends keyof TInput>(key: K, value: TInput[K]) {
    input = { ...input, [key]: value };
  }

  // Load saved data on mount
  onMount(async () => {
    const saved = await getLatestToolEntry(toolId, patientId);
    if (saved) {
      input = { ...defaultInput, ...saved.inputData } as TInput;
      isRestored = true;
    }
  });

  // Auto-save on input change
  $effect(() => {
    if (!autoSave || !isRestored) return;
    const entry = { toolId, patientId, inputData: { ...input }, outputData: { ...output } };
    saveToolEntry(entry).catch(console.error);
  });

  // Manual save (e.g., on button click)
  async function handleSave() {
    await saveToolEntry({ toolId, patientId, inputData: { ...input }, outputData: { ...output } });
  }

  // Clear saved data
  async function handleClear() {
    const { clearToolData } = await import('../stores/toolStore');
    await clearToolData(toolId);
    input = { ...defaultInput };
    isRestored = false;
  }
</script>

<article class="{toneClass} card-base {interactive ? 'interactive' : ''} flex flex-col gap-4" role="region" aria-label={title}>
  <!-- Header -->
  <header class="flex items-start justify-between gap-4">
    <div class="flex items-center gap-3">
      <div class="rounded-md bg-white/65 flex items-center justify-center shrink-0 size-12" style="background: var(--tint, var(--surface-container-low));">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html icon}
      </div>
      <div>
        <h2 class="font-display text-card">{title}</h2>
        {#if isRestored && !hidePersistenceUI}
          <span class="text-caption opacity-70">Restored from last session</span>
        {/if}
      </div>
    </div>
    {#if !hidePersistenceUI}
      <div class="flex items-center gap-2 shrink-0">
        <button class="btn-base accent-pink" onclick={handleSave} aria-label="Save entry">
          <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M15.75 3v2.25m9.289 10.289l-1.591 1.591M20.25 10.5H4.875m0 0l-3 3m3-3l3 3M3.75 15.25a6.002 6.002 0 0 1 12 0v3.5a6 6 0 0 1-12 0v-3.5z" /></svg>
        </button>
        <button class="btn-base" style="background: var(--ink-muted); color: white;" onclick={handleClear} aria-label="Clear saved data">
          <svg class="size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
    {/if}
  </header>

  <!-- Errors -->
  {#if errors.length > 0}
    <div class="tone-warning rounded-md p-3 text-sm" role="alert">
      <ul class="list-disc list-inside space-y-1">
        {#each errors as error (error)}
          <li>{error}</li>
        {/each}
      </ul>
    </div>
  {/if}

  <!-- Input Form (snippet) -->
  <div class="flex-1 flex flex-col gap-4">
    {@render children(input, output, errors, setInput)}
  </div>
</article>
