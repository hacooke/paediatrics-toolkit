<script lang="ts">
  import type { SvelteComponent } from 'svelte';

  interface Props {
    class?: string;
  }
  let { class: className = '' }: Props = $props();
</script>

<svg class="{className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M 8.2 10.6 C 8.2 8.6, 9.6 7.5, 10.6 6.8 L 13.4 6.8 C 14.4 7.5, 15.8 8.6, 15.8 10.6 L 15.8 17.8 C 15.8 18.8, 15.1 19.6, 13.9 19.6 L 10.1 19.6 C 8.9 19.6, 8.2 18.8, 8.2 17.8 Z" />
  <rect x="10.6" y="5.0" width="2.8" height="1.8" rx="0.25" stroke-width="0.6" />
  <line x1="10.3" y1="5.9" x2="13.7" y2="5.9" stroke-width="0.55" />
  <line x1="8.2" y1="11.0" x2="15.8" y2="11.0" stroke-width="0.75" />
  <line x1="8.2" y1="17.4" x2="15.8" y2="17.4" stroke-width="0.75" />
  <ellipse cx="12.0" cy="12.8" rx="2.5" ry="1.05" stroke-width="0.8" />
  <rect x="9.8" y="15.0" width="4.4" height="1.05" rx="0.52" fill="currentColor" stroke="none" />
  <path d="M 13.4 5.0 C 14.3 5.0, 14.4 6.0, 14.4 6.9 C 15.2 7.5, 15.8 8.6, 15.8 10.4 L 15.8 15.4 C 15.8 16.0, 15.1 16.0, 15.1 15.4 L 15.1 12.0 C 15.1 11.4, 14.5 11.4, 14.5 12.1 L 14.5 13.7 C 14.5 14.3, 13.9 14.3, 13.9 13.7 L 13.9 9.2 C 13.9 8.2, 13.2 7.4, 13.1 6.8 L 13.1 5.0 Z" fill="currentColor" stroke="none" />
  <path d="M 10.6 5.0 C 9.8 5.0, 9.7 6.0, 9.7 6.9 C 8.9 7.5, 8.2 8.6, 8.2 10.4 L 8.2 12.6 C 8.2 13.2, 8.8 13.2, 8.8 12.6 L 8.8 10.4 C 8.8 9.8, 9.4 9.8, 9.4 10.5 L 9.4 11.6 C 9.4 12.2, 10.0 12.2, 10.0 11.6 L 10.0 8.8 C 10.0 7.9, 10.7 7.3, 10.7 6.8 L 10.7 5.0 Z" fill="currentColor" stroke="none" />
  <path d="M 8.4 18.7 C 6.6 18.6, 5.2 19.0, 4.5 19.6 C 3.9 20.1, 4.9 20.6, 6.2 20.5 C 7.4 20.4, 7.6 21.3, 9.2 21.5 C 10.8 21.7, 11.6 21.0, 13.0 21.2 C 14.6 21.5, 16.5 21.7, 17.8 21.0 C 18.6 20.6, 17.9 19.9, 19.1 19.6 C 20.1 19.3, 19.6 18.6, 18.0 18.6 C 16.9 18.6, 16.4 19.0, 15.6 18.8 C 15.3 19.3, 14.7 19.6, 13.9 19.6 L 10.1 19.6 C 9.3 19.6, 8.7 19.3, 8.4 18.7 Z" fill="currentColor" stroke="none" />
  <circle cx="3.7" cy="20.4" r="0.35" fill="currentColor" stroke="none" />
  <circle cx="19.6" cy="20.6" r="0.4" fill="currentColor" stroke="none" />
</svg>