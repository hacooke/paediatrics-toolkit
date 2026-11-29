<script lang="ts">
  import { onMount } from 'svelte';
  import { getSettings, updateSettings, clearToolData, type AppSettings } from '../stores/toolStore';

  let settings = $state<AppSettings>({ id: 'app-settings', theme: 'system', reducedMotion: false, dataRetentionDays: 365 });
  let clearing = $state(false);
  let cleared = $state(false);

  onMount(async () => {
    settings = await getSettings();
  });

  async function handleUpdate(key: keyof AppSettings, value: unknown) {
    settings = { ...settings, [key]: value };
    await updateSettings({ [key]: value });
  }

  async function handleClearAll() {
    clearing = true;
    try {
      await clearToolData();
      cleared = true;
      settings = { ...settings, lastClearedAt: new Date() };
      await updateSettings({ lastClearedAt: new Date() });
      setTimeout(() => { cleared = false; }, 3000);
    } finally {
      clearing = false;
    }
  }

  function onRetentionChange(e: Event) {
    const target = e.target as HTMLSelectElement;
    handleUpdate('dataRetentionDays', Number(target.value));
  }

  function onReducedMotionChange(e: Event) {
    const target = e.target as HTMLInputElement;
    handleUpdate('reducedMotion', target.checked);
  }
</script>

<div class="card-base tone-sky p-6 flex flex-col gap-6">
  <h3 class="font-display text-card">Settings</h3>

  <div class="flex flex-col gap-4">
    <div class="flex items-center justify-between">
      <div>
        <p class="font-medium ink-primary">Data Retention</p>
        <p class="text-caption ink-secondary">Auto-delete entries older than this many days</p>
      </div>
      <select class="input-base w-auto" bind:value={settings.dataRetentionDays} onchange={onRetentionChange}>
        <option value={30}>30 days</option>
        <option value={90}>90 days</option>
        <option value={180}>180 days</option>
        <option value={365}>365 days (1 year)</option>
        <option value={730}>730 days (2 years)</option>
        <option value={0}>Never auto-delete</option>
      </select>
    </div>

    <div class="flex items-center justify-between">
      <div>
        <p class="font-medium ink-primary">Reduced Motion</p>
        <p class="text-caption ink-secondary">Disable spring animations and hover lifts</p>
      </div>
      <label class="flex items-center gap-3 cursor-pointer">
        <input type="checkbox" bind:checked={settings.reducedMotion} onchange={onReducedMotionChange} class="accent-sky size-5" />
        <span class="text-body">Enable</span>
      </label>
    </div>

    <div class="flex items-center justify-between pt-4 border-t" style="border-color: var(--surface-container-low);">
      <div>
        <p class="font-medium ink-primary">Clear All Data</p>
        <p class="text-caption ink-secondary">Permanently delete all saved tool entries</p>
      </div>
      <button class="btn-base accent-critical" onclick={handleClearAll} disabled={clearing}>
        {clearing ? 'Clearing...' : cleared ? '✓ Cleared' : 'Clear All Data'}
      </button>
    </div>

    {#if settings.lastClearedAt}
      <p class="text-caption ink-muted">Last cleared: {new Date(settings.lastClearedAt).toLocaleDateString()}</p>
    {/if}

    <p class="text-caption ink-muted text-center pt-4">
      All data stored locally in IndexedDB. No cloud sync. No accounts.
    </p>
  </div>
</div>
