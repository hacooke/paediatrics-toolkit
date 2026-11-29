<script lang="ts">
  import type { SvelteComponent } from 'svelte';

  interface Props {
    class?: string;
  }
  let { class: className = '' }: Props = $props();
</script>

<svg class="{className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M 3.5 5.2 L 3.5 20.5 L 18.8 20.5" stroke-width="0.68" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 2.5 6.3 L 3.5 5.2 L 4.5 6.3" stroke-width="0.68" stroke-linecap="round" stroke-linejoin="round" />
  <path d="M 17.7 19.5 L 18.8 20.5 L 17.7 21.5" stroke-width="0.68" stroke-linecap="round" stroke-linejoin="round" />
  <g transform="translate(2.8, 6.12) scale(0.7)" fill="currentColor" stroke="none">
    <path d="M 6.8 15.0 C 6.8 13.1, 8.9 12.6, 12.0 12.2 C 12.9 11.9, 13.4 10.6, 13.4 8.2 C 12.2 7.5, 11.8 6.1, 12.4 4.9 C 13.1 3.6, 14.9 3.3, 16.3 4.0 C 17.5 4.6, 18.0 5.6, 18.2 6.3 C 19.0 6.5, 19.4 7.3, 19.0 8.1 C 18.6 8.8, 17.5 9.1, 16.0 9.0 L 15.7 19.8 Q 15.7 20.4, 15.1 20.4 L 14.6 20.4 Q 14.0 20.4, 14.0 19.8 L 13.9 16.9 L 13.3 16.9 L 13.2 19.8 Q 13.2 20.4, 12.6 20.4 L 12.2 20.4 Q 11.7 20.4, 11.7 19.8 L 11.7 16.8 L 11.0 16.8 L 10.9 19.8 Q 10.9 20.4, 10.4 20.4 L 10.0 20.4 Q 9.5 20.4, 9.5 19.8 L 9.5 16.9 L 9.0 16.9 L 8.9 19.8 Q 8.9 20.4, 8.3 20.4 L 7.9 20.4 Q 7.4 20.4, 7.4 19.8 C 7.4 17.8, 6.8 16.4, 6.8 15.0 Z" />
    <path d="M 12.3 5.5 Q 10.5 4.9 9.7 5.8 Q 10.5 6.9 12.2 6.6 Z" />
    <path d="M 16.2 4.3 Q 17.4 2.7 18.7 2.8 Q 18.8 4.2 17.3 5.2 Z" />
    <line x1="13.5" y1="4.1" x2="12.9" y2="2.8" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" />
    <circle cx="12.8" cy="2.6" r="0.65" />
    <line x1="15.0" y1="3.9" x2="15.0" y2="2.5" stroke="currentColor" stroke-width="0.85" stroke-linecap="round" />
    <circle cx="15.0" cy="2.3" r="0.65" />
    <path d="M 13.7 8.7 L 13.1 8.9 L 13.7 9.2 L 13.0 9.4 L 13.6 9.7 L 12.9 10.0 L 13.5 10.3 L 12.7 10.6 L 13.3 10.9 L 12.5 11.2 L 13.1 11.5" fill="none" stroke="currentColor" stroke-width="0.45" stroke-linecap="round" stroke-linejoin="round" />
    <path d="M 7.1 14.3 Q 5.8 13.9 5.3 15.0" fill="none" stroke="currentColor" stroke-width="0.8" stroke-linecap="round" />
    <ellipse cx="5.0" cy="15.6" rx="0.55" ry="0.9" transform="rotate(22 5.0 15.6)" />
  </g>
</svg>