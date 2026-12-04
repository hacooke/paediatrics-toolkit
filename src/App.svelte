<script lang="ts">
  import { onMount } from 'svelte';
  import { currentRoute, initRouter, navigate } from './routes';
  import { tools, WeightLossTool, MaintenanceFluidsTool, NeonatalJaundiceTool, WetFlagTool, BpPercentileTool, GrowthChartsTool  } from './lib/tools';
  import ToolPlaceholder from './lib/ToolPlaceholder.svelte';
  import SettingsPage from './lib/SettingsPage.svelte';
  import BurgerMenuIcon from './lib/icons/BurgerMenu.svelte';
  import { cleanupOldEntries } from './stores/toolStore';

  onMount(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
    // Initialize router and run DB cleanup
    const cleanupRouter = initRouter();
    cleanupOldEntries().catch(console.error);
    return cleanupRouter;
  });
</script>

<div class="flex flex-col min-h-dvh bg-canvas">
  <header class="flex items-center justify-between px-4 py-3 bg-canvas/95 backdrop-blur-sm sticky top-0 z-header">
    {#if $currentRoute.route === 'settings'}
      <!-- Settings page: title on left, logo on right (both clickable to go home) -->
      <a href="#/" class="flex flex-col items-start" aria-label="PaedsKit — Home">
        <span class="text-xs font-extrabold uppercase tracking-wider ink-secondary">YOUR PAEDIATRIC TOOLKIT</span>
        <span class="font-display text-2xl font-bold tracking-tight ink-primary">PaedsKit</span>
      </a>
      <a href="#/" aria-label="PaedsKit — Home">
        <div class="rounded-[11px] flex items-center justify-center shrink-0 bg-container-low size-10">
          <img src={`${import.meta.env.BASE_URL}pwa-192x192.png`} alt="" class="size-8" style="scale: 0.9;" />
        </div>
      </a>
    {:else}
      <!-- All other pages: title + burger menu -->
      <a href="#/" class="flex flex-col items-start" aria-label="PaedsKit — Home">
        <span class="text-xs font-extrabold uppercase tracking-wider ink-secondary">YOUR PAEDIATRIC TOOLKIT</span>
        <span class="font-display text-2xl font-bold tracking-tight ink-primary">PaedsKit</span>
      </a>
      <nav class="flex items-center gap-2">
        <button
          onclick={() => navigate('settings')}
          class="flex items-center justify-center interactive ink-secondary hover:ink-primary size-10"
          aria-label="Settings"
        >
          <BurgerMenuIcon class="size-6" />
        </button>
      </nav>
    {/if}
  </header>

  <main class="flex-1 px-4 py-3 flex flex-col gap-4">
    {#if $currentRoute.route === 'home'}
      <section class="flex-1 flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-sm font-bold uppercase tracking-wider ink-secondary">AVAILABLE TOOLS</h2>
          <span class="text-xs font-bold ink-secondary">Tap any card</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          {#each tools as tool (tool.id)}
            <a
              href="#/tools/{tool.id}"
              class="m3-tile relative overflow-hidden flex flex-col justify-between p-4 touch-target"
              aria-label="{tool.title}"
              data-tone={tool.tone}
            >
              <!-- Decorative blobs -->
              <div class="tile-blob-1" style="top: {tool.blobPos.blob1.top}; right: {tool.blobPos.blob1.right}; left: {tool.blobPos.blob1.left}; bottom: {tool.blobPos.blob1.bottom};"></div>
              <div class="tile-blob-2" style="bottom: {tool.blobPos.blob2.bottom}; right: {tool.blobPos.blob2.right}; left: {tool.blobPos.blob2.left}; top: {tool.blobPos.blob2.top};"></div>

              <!-- Icon pill (top-left) -->
              <div
                class="m3-icon-pill flex items-center justify-center shrink-0 relative z-10 shadow-xs size-16"
              >
                <svelte:component this={tool.icon} class="size-14" />
              </div>

              <!-- Title + subtitle (bottom-left) -->
              <div class="relative z-10 text-left">
                <div class="font-display text-sm font-bold leading-tight tracking-tight">{tool.title}</div>
                <div class="text-xs font-bold opacity-80 mt-0.5 truncate">{tool.subtitle}</div>
              </div>
            </a>
          {/each}
        </div>
      </section>

      <section class="bg-container-low rounded-lg p-4 border-l-4 border-(--tone-sky-accent)">
        <div class="flex items-start gap-3">
          <svg class="mt-0.5 shrink-0 size-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-sky-ink);">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <div class="text-body ink-secondary">
            <p class="font-medium ink-primary mb-1">Your data stays on this device</p>
            <p>All calculations and saved entries are stored locally in your browser. Nothing is sent to any server. Clear data anytime from Settings.</p>
          </div>
        </div>
      </section>
    {:else if $currentRoute.route === 'tools/weight-loss'}
      <WeightLossTool />
    {:else if $currentRoute.route === 'tools/maintenance-fluids'}
      <MaintenanceFluidsTool />
    {:else if $currentRoute.route === 'tools/neonatal-jaundice'}
      <NeonatalJaundiceTool />
    {:else if $currentRoute.route === 'tools/wetflag'}
      <WetFlagTool />
    {:else if $currentRoute.route === 'tools/bp-percentile'}
      <BpPercentileTool />
    {:else if $currentRoute.route === "tools/growth-charts"}
      <GrowthChartsTool />
    {:else if $currentRoute.route.startsWith('tools/')}
      <ToolPlaceholder tool={tools.find(t => `tools/${t.id}` === $currentRoute.route)!} />
    {:else if $currentRoute.route === 'settings'}
      <SettingsPage />
    {/if}
  </main>

  <!-- Persistent footer with clinical disclaimer on EVERY page (per spec §3) -->
  <footer class="bg-container border-t p-4" style="border-color: var(--surface-container-low);">
    <p class="text-caption ink-muted text-center">
      Always verify results against official clinical guidelines.
      <br />
      This tool is a clinical reference only and not a substitute for clinical judgement.
    </p>
  </footer>
</div>
