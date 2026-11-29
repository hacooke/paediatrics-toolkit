<script lang="ts">
  import type { SvelteComponent } from 'svelte';

  interface Props {
    class?: string;
  }
  let { class: className = '' }: Props = $props();
</script>

<svg class="{className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
  <path d="M 9.8 17.2 L 9.8 18.8 C 9.8 21.8, 15.6 21.8, 15.6 18.8 L 15.6 9.2 C 15.6 7.8, 17.6 7.8, 17.6 9.1" />
  <rect x="15.0" y="14.2" width="1.2" height="1.3" rx="0.3" fill="none" />
</svg>