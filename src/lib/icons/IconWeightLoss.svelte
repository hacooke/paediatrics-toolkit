<script lang="ts">
  import type { SvelteComponent } from 'svelte';

  interface Props {
    class?: string;
  }
  let { class: className = '' }: Props = $props();
</script>

<svg class="{className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M 6.2 14.6 L 5.5 17.8 C 5.3 18.6, 5.9 19.3, 6.8 19.3 L 17.2 19.3 C 18.1 19.3, 18.7 18.6, 18.5 17.8 L 17.8 14.6" />
  <path d="M 8.6 16.4 C 10.6 15.6, 13.4 15.6, 15.4 16.4 C 15.7 16.5, 15.8 16.8, 15.7 17.1 L 15.1 18.1 C 15.0 18.3, 14.7 18.4, 14.4 18.3 C 12.8 17.8, 11.2 17.8, 9.6 18.3 C 9.3 18.4, 9.0 18.3, 8.9 18.1 L 8.3 17.1 C 8.2 16.8, 8.3 16.5, 8.6 16.4 Z" stroke-width="0.7" />
  <line x1="9.6" y1="16.1" x2="9.8" y2="16.6" stroke-width="0.6" />
  <line x1="10.8" y1="15.9" x2="10.9" y2="16.4" stroke-width="0.6" />
  <line x1="12.0" y1="15.8" x2="12.0" y2="16.3" stroke-width="0.6" />
  <line x1="13.2" y1="15.9" x2="13.1" y2="16.4" stroke-width="0.6" />
  <line x1="14.4" y1="16.1" x2="14.2" y2="16.6" stroke-width="0.6" />
  <polygon points="11.75,17.9 12.0,16.55 12.25,17.9" fill="currentColor" stroke="none" />
  <path d="M 4.4 12.1 C 3.2 12.1, 3.2 13.4, 4.4 13.9 C 5.6 14.4, 7.0 14.6, 8.6 14.6 L 15.4 14.6 C 17.0 14.6, 18.4 14.4, 19.6 13.9 C 20.8 13.4, 20.8 12.1, 19.6 12.1 C 19.0 12.1, 18.4 12.5, 17.6 12.8 C 16.8 13.1, 15.8 13.2, 14.6 13.2 L 8.8 13.2 C 7.4 13.2, 6.4 12.8, 5.4 12.3 C 5.0 12.1, 4.7 12.1, 4.4 12.1 Z" />
  <path d="M 10.4 8.3 C 13.2 7.6, 16.6 8.0, 18.4 9.4 C 19.4 10.2, 19.6 11.2, 19.3 12.1" />
  <path d="M 14.4 8.0 C 15.1 10.0, 14.3 12.0, 12.1 13.2" />
  <g transform="translate(7.4, 9.4) rotate(-38)">
    <path d="M -2.7 1.3 C -3.3 1.3, -3.3 0.2, -2.7 0.2 C -3.0 -1.5, -1.7 -3.1, 0.0 -3.1 C 1.7 -3.1, 3.0 -1.5, 2.7 0.2 C 3.3 0.2, 3.3 1.3, 2.7 1.3 C 2.2 2.7, 1.1 3.3, 0.0 3.3 C -1.1 3.3, -2.2 2.7, -2.7 1.3 Z" />
    <path d="M -0.8 -2.3 C -1.3 -2.9, -1.3 -3.7, -0.9 -4.3" />
    <path d="M 0.1 -2.4 C -0.3 -3.0, -0.3 -3.8, 0.1 -4.3" />
    <circle cx="-1.1" cy="-0.2" r="0.32" fill="currentColor" stroke="none" />
    <circle cx="1.1" cy="-0.2" r="0.32" fill="currentColor" stroke="none" />
    <path d="M -0.8 1.1 C -0.4 1.7, 0.4 1.7, 0.8 1.1" />
  </g>
</svg>