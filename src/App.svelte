<script lang="ts">
  import { onMount } from 'svelte';
  import { currentRoute, initRouter, navigate } from './routes';
  import { tools, type ToolConfig } from './lib/tools';
  import ToolPlaceholder from './lib/ToolPlaceholder.svelte';
  import SettingsPage from './lib/SettingsPage.svelte';

  onMount(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
    // Initialize router and run DB cleanup
    const cleanupRouter = initRouter();
    import('./stores/toolStore').then(({ cleanupOldEntries }) => {
      cleanupOldEntries().catch(console.error);
    });
    return cleanupRouter;
  });
</script>

<div class="flex flex-col min-h-dvh bg-canvas">
  <header class="flex items-center justify-between px-4 py-3 bg-canvas/95 backdrop-blur-sm sticky top-0 z-header">
    <div class="flex flex-col">
      <span class="text-xs font-extrabold uppercase tracking-wider ink-secondary">YOUR PAEDIATRIC TOOLKIT</span>
      <a href="#/" class="font-display text-2xl font-bold tracking-tight ink-primary interactive" aria-label="PaedsKit — Home">PaedsKit</a>
    </div>
    <nav class="flex items-center gap-2">
      <button
        onclick={() => navigate('settings')}
        class="w-10 h-10 rounded-xl bg-container-low flex items-center justify-center interactive ink-secondary hover:ink-primary"
        aria-label="Settings"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="3" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
        </svg>
      </button>
      <div class="w-10 h-10 rounded-[11px] flex items-center justify-center shrink-0 bg-container-low">
        <img src="/pwa-192x192.png" alt="" class="w-8 h-8" style="scale: 0.9;" />
      </div>
    </nav>
  </header>

  <main class="flex-1 px-4 py-3 flex flex-col gap-4">
    {#if $currentRoute.route === 'home'}
      <section class="flex-1 flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-sm font-bold uppercase tracking-wider ink-secondary">AVAILABLE TOOLS</h2>
          <span class="text-xs font-bold ink-secondary">Tap any card</span>
        </div>

        <div class="grid grid-cols-2 gap-4">
          {#each tools as tool}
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
                class="m3-icon-pill w-16 h-16 flex items-center justify-center shrink-0 relative z-10 shadow-xs"
              >
                {@html tool.icon}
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

      <section data-tone="sky" class="rounded-lg p-4 border-l-4 border-[var(--accent)]">
        <div class="flex items-start gap-3">
          <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--ink);">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <div class="text-body" style="color: var(--ink);">
            <p class="font-medium mb-1" style="color: var(--ink);">Your data stays on this device</p>
            <p style="color: var(--ink);">All calculations and saved entries are stored locally in your browser. Nothing is sent to any server. Clear data anytime from Settings.</p>
          </div>
        </div>
      </section>
    {:else if $currentRoute.route.startsWith('tools/')}
      <ToolPlaceholder tool={tools.find(t => `tools/${t.id}` === $currentRoute.route)!} />
    {:else if $currentRoute.route === 'settings'}
      <SettingsPage />
    {/if}
  </main>

  <!-- Persistent footer with clinical disclaimer on EVERY page (per spec §3) -->
  <footer class="px-4 py-4 bg-container border-t" style="border-color: var(--surface-container-low);">
    <p class="text-caption ink-muted text-center">
      Always verify results against official clinical guidelines.
      <br />
      This tool is a clinical reference only and not a substitute for clinical judgement.
    </p>
  </footer>
</div>

<style>
  /* Material You Tile Physics - matches reference design */
  .m3-tile {
    border-radius: var(--radius-lg);
    position: relative;
    overflow: hidden;
    border: none;
    transition:
      transform 0.32s cubic-bezier(0.34, 1.56, 0.64, 1),
      background-color 0.25s ease,
      filter 0.25s ease;
    background-color: var(--bg);
    color: var(--ink);
    aspect-ratio: 1.08 / 1;
  }

  .m3-tile:active {
    transform: scale(0.94);
    transition-duration: 0.12s;
  }

  .m3-icon-pill {
    border-radius: var(--radius-md);
    transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
    background-color: var(--accent);
    color: var(--ink);
  }

  /* Decorative blobs inside tiles */
  .tile-blob-1 {
    position: absolute;
    right: -16px;
    top: -16px;
    width: 72px;
    height: 72px;
    border-radius: 42% 58% 70% 30% / 45% 45% 55% 55%;
    opacity: 0.28;
    pointer-events: none;
    transition: transform 0.4s ease;
    background-color: var(--vivid);
  }

  .tile-blob-2 {
    position: absolute;
    right: 14px;
    bottom: -18px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    opacity: 0.2;
    pointer-events: none;
    background-color: var(--vivid);
  }

  /* Focus styles for accessibility */
  .m3-tile:focus-visible {
    outline: 3px solid var(--accent);
    outline-offset: 3px;
  }

  .m3-tile:hover {
    transform: translateY(-4px) scale(1.03);
  }

  .m3-tile:hover .m3-icon-pill {
    transform: rotate(-6deg) scale(1.08);
  }

  .m3-tile:hover .tile-blob-1 {
    transform: rotate(18deg) scale(1.12);
  }
</style>