<script lang="ts">
  import type { SvelteComponent } from 'svelte';

  interface Props {
    class?: string;
  }
  let { class: className = '' }: Props = $props();
</script>

<svg class="{className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <ellipse cx="4.8" cy="10.2" rx="2.5" ry="3.6" transform="rotate(-10 4.8 10.2)" fill="currentColor" stroke="none" />
  <path d="M 5.2 12.8 C 6.4 19.6, 12.2 20.6, 15.3 15.2" stroke-width="1.5"/>
  <g transform="rotate(14 15.8 10.2)">
    <path d="M 10.5 5.4 Q 15.8 3.2, 21.1 5.4 L 21.1 13.6 Q 15.8 16.2, 10.5 13.6 Z" />
    <path d="M 18.0 4.5 L 18.0 14.5" />
    <path d="M 14.2 11.8 C 14.2 11.8, 12.1 10.4, 12.1 9.0 C 12.1 8.1, 12.8 7.5, 13.4 7.5 C 13.8 7.5, 14.1 7.7, 14.2 8.1 C 14.3 7.7, 14.6 7.5, 15.0 7.5 C 15.6 7.5, 16.3 8.1, 16.3 9.0 C 16.3 10.4, 14.2 11.8, 14.2 11.8 Z" fill="currentColor" stroke="none" />
  </g>
</svg>