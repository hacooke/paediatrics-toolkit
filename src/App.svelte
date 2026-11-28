<script lang="ts">
  import { onMount } from 'svelte';
  import { currentRoute, initRouter } from './routes';
  import SettingsPage from './lib/SettingsPage.svelte';

  // Placeholder component for tools not yet implemented
  function ToolPlaceholder({ name, tone, accent, description }: { name: string; tone: string; accent: string; description: string }) {
    return `
      <div class="${tone} rounded-lg p-6 text-center">
        <h3 class="font-display text-card mb-2">${name}</h3>
        <p class="text-body opacity-80">${description}</p>
      </div>
    `;
  }

  onMount(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        window.location.reload();
      });
    }
    return initRouter();
  });
</script>

<div class="flex flex-col min-h-[100dvh] bg-canvas">
  <header class="flex items-center justify-between px-4 py-4 bg-canvas sticky top-0 z-header">
    <a href="#/" class="font-display text-section ink-primary interactive" aria-label="PaedsKit — Home">PaedsKit</a>
    <span class="text-caption accent-success px-3 py-1 rounded-pill touch-target">Offline Ready</span>
  </header>

  <main class="flex-1 px-4 py-6 flex flex-col gap-6">
    {#if $currentRoute.route === 'home'}
      <section class="flex-1 flex flex-col gap-4">
        <div class="flex items-center justify-between">
          <h2 class="font-display text-card ink-primary">Tools</h2>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <!-- Maintenance Fluids - Mint Green -->
          <a href="#/tools/maintenance-fluids" class="tone-mint rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="Maintenance Fluids Calculator" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-mint-ink);">
                <path d="M12 3v18m0 0l-4-4m4 4l4-4M3 12h18" />
                <path d="M9 7h6M9 11h6M9 15h6" stroke-width="1.5" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">Maintenance Fluids</h3>
          </a>

          <!-- Neonatal Jaundice - Sky Blue -->
          <a href="#/tools/neonatal-jaundice" class="tone-sky rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="Neonatal Jaundice Management" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-sky-ink);">
                <circle cx="12" cy="12" r="8" />
                <path d="M12 8v4M12 16h.01" />
                <path d="M8 12h8" stroke-width="1.5" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">Neonatal Jaundice</h3>
          </a>

          <!-- BP Percentile - Bubblegum Pink -->
          <a href="#/tools/bp-percentile" class="tone-pink rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="Blood Pressure Percentile" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-pink-ink);">
                <path d="M21 12c0 1.2-2.18 2.4-5 2.4S11 13.2 11 12s2.18-2.4 5-2.4 5 1.2 5 2.4z" />
                <path d="M19 8c0-2.2-3.5-4-8-4S3 5.8 3 8" />
                <path d="M12 4v4M12 16v4M4 12h4M16 12h4" stroke-width="1.5" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">BP Percentile</h3>
          </a>

          <!-- Growth Charts - Lavender Purple -->
          <a href="#/tools/growth-charts" class="tone-lavender rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="Growth Charts" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-lavender-ink);">
                <path d="M3 18l4-4 4 4 4-4 4 4" />
                <path d="M12 6v12" />
                <path d="M6 12h12" stroke-width="1.5" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">Growth Charts</h3>
          </a>

          <!-- Paracetamol Overdose - Peach Coral -->
          <a href="#/tools/paracetamol-overdose" class="tone-peach rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="Paracetamol Overdose Management" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-peach-ink);">
                <path d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9 3.75h.008v.008H12v-.008z" />
                <path d="M12 6v3M12 15v3M6 12h3M15 12h3" stroke-width="1.5" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">Paracetamol Overdose</h3>
          </a>

          <!-- Weight Loss - Sunny Yellow -->
          <a href="#/tools/weight-loss" class="tone-yellow rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="Percentage Weight Loss" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-yellow-ink);">
                <path d="M12 3v18M18 12H6" />
                <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">% Weight Loss</h3>
          </a>

          <!-- WETFLAG - Red/Critical (Emergency) -->
          <a href="#/tools/wetflag" class="tone-critical rounded-lg interactive touch-target flex flex-col items-center justify-center gap-4 p-6" aria-label="WETFLAG" style="min-height: 140px;">
            <div class="w-20 h-20 rounded-[20px] flex items-center justify-center" style="background: rgba(255, 255, 255, 0.65);">
              <svg class="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="color: var(--feedback-critical-ink);">
                <path d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0zm-9 3.75h.008v.008H12v-.008z" />
                <path d="M9 12h6M12 9v6" stroke-width="2.5" />
              </svg>
            </div>
            <h3 class="font-display text-card text-center">WETFLAG</h3>
          </a>
        </div>
      </section>

      <section class="bg-container-low rounded-lg p-4 border-l-4" style="border-left-color: var(--tone-sky-accent);">
        <div class="flex items-start gap-3">
          <svg class="w-5 h-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--tone-sky-ink);">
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
    {:else if $currentRoute.route === 'tools/maintenance-fluids'}
      {@html ToolPlaceholder({ name: 'Maintenance Fluids Calculator', tone: 'tone-mint', accent: 'accent-mint', description: 'Holliday-Segar method with electrolyte additives. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/neonatal-jaundice'}
      {@html ToolPlaceholder({ name: 'Neonatal Jaundice Management', tone: 'tone-sky', accent: 'accent-sky', description: 'Bilirubin thresholds, phototherapy & exchange criteria. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/bp-percentile'}
      {@html ToolPlaceholder({ name: 'Blood Pressure Percentile', tone: 'tone-pink', accent: 'accent-pink', description: 'Age/sex/height-adjusted systolic & diastolic percentiles. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/growth-charts'}
      {@html ToolPlaceholder({ name: 'Growth Charts', tone: 'tone-lavender', accent: 'accent-lavender', description: 'WHO/CDC percentiles, z-scores, growth velocity. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/paracetamol-overdose'}
      {@html ToolPlaceholder({ name: 'Paracetamol Overdose Management', tone: 'tone-peach', accent: 'accent-peach', description: 'Rumack-Matthew nomogram, NAC dosing protocols. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/weight-loss'}
      {@html ToolPlaceholder({ name: 'Percentage Weight Loss', tone: 'tone-yellow', accent: 'accent-yellow', description: 'Newborn weight change tracking & clinical thresholds. Coming soon.' })}
    {:else if $currentRoute.route === 'tools/wetflag'}
      {@html ToolPlaceholder({ name: 'WETFLAG', tone: 'tone-critical', accent: 'accent-critical', description: 'Paediatric resuscitation drug doses & equipment sizing. Coming soon.' })}
    {:else if $currentRoute.route === 'settings'}
      <SettingsPage />
    {/if}
  </main>

  <footer class="px-4 py-4 bg-container border-t" style="border-color: var(--surface-container-low);">
    <p class="text-caption ink-muted text-center">Paediatrics Toolkit — Clinical reference only. Not a substitute for clinical judgement.</p>
  </footer>
</div>
