<script lang="ts">
  import type { SvelteComponent } from 'svelte';

  interface Props {
    class?: string;
  }
  let { class: className = '' }: Props = $props();
</script>

<svg class="{className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <line x1="4.4" y1="3.8" x2="4.4" y2="20.6" stroke-width="0.9" />
  <path d="M 4.4 3.8 C 8.2 2.6, 11.4 5.0, 15.2 3.8 C 17.1 3.2, 18.5 3.4, 19.6 3.8 L 19.6 15.6 C 18.5 15.2, 17.1 15.0, 15.2 15.6 C 11.4 16.8, 8.2 14.4, 4.4 15.6" />
  <g transform="translate(12.0, 9.7) scale(0.54) translate(-12.0, -12.0)">
    <path d="M 6.0 18.6 L 18.0 18.6" stroke-width="1.3" />
    <rect x="6.8" y="16.4" width="10.4" height="2.2" rx="0.4" stroke-width="1.2" />
    <path d="M 6.8 16.4 C 6.8 12.6, 8.2 9.2, 12.0 9.2 C 15.8 9.2, 17.2 12.6, 17.2 16.4" stroke-width="1.2" />
    <path d="M 9.1 14.4 C 9.2 12.6, 10.1 11.2, 11.4 10.8" stroke-width="0.95" />
    <line x1="4.4" y1="13.5" x2="2.6" y2="13.5" stroke-width="1.1" />
    <line x1="6.2" y1="9.6" x2="4.8" y2="8.2" stroke-width="1.1" />
    <line x1="12.0" y1="7.2" x2="12.0" y2="5.4" stroke-width="1.1" />
    <line x1="17.8" y1="9.6" x2="19.2" y2="8.2" stroke-width="1.1" />
    <line x1="19.6" y1="13.5" x2="21.4" y2="13.5" stroke-width="1.1" />
  </g>
</svg>