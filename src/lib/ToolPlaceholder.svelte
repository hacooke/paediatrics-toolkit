<script lang="ts">
  import type { ToolConfig } from './tools';

  interface Props {
    tool: ToolConfig;
  }

  let { tool }: Props = $props();
</script>

<div data-tone={tool.tone} class="rounded-lg p-6 text-center">
  <h3 class="font-display text-card mb-2">{tool.title}</h3>
  <p class="text-body opacity-80 mb-4">{tool.description}</p>
  <p class="text-caption opacity-70">
    Guideline: <a href={tool.guidelineUrl} target="_blank" rel="noopener noreferrer" class="underline hover:no-underline">{tool.guidelineLabel}</a>
  </p>
</div>
