/**
 * Tool definitions with Svelte component icons.
 * Used by App.svelte (UI) and routes.ts (routing).
 * Re-exports plain data from tools-data.ts.
 */

import type { Component } from 'svelte';
import { toolsData, type Tone, type BlobPositions } from './tools-data';

import IconMaintenanceFluids from './icons/IconMaintenanceFluids.svelte';
import IconNeonatalJaundice from './icons/IconNeonatalJaundice.svelte';
import IconBpPercentile from './icons/IconBpPercentile.svelte';
import IconGrowthCharts from './icons/IconGrowthCharts.svelte';
import IconParacetamolOverdose from './icons/IconParacetamolOverdose.svelte';
import IconWeightLoss from './icons/IconWeightLoss.svelte';
import IconWetflag from './icons/IconWetflag.svelte';
import WeightLossTool from './tools/WeightLossTool.svelte';
import MaintenanceFluidsTool from './tools/MaintenanceFluidsTool.svelte';
import NeonatalJaundiceTool from './tools/NeonatalJaundiceTool.svelte';
import WetFlagTool from './tools/WetflagTool.svelte';
import BpPercentileTool from './tools/bp-percentile/BpPercentileTool.svelte';
import GrowthChartsTool from './growth/GrowthChartsTool.svelte';

// Re-export plain data
export {
  type Tone,
  type BlobPositions,
  blobPositions,
  type ToolData,
  toolsData,
  toolRoutes,
  type ToolRoute,
  appRoutes,
  type AppRoute,
  pwaShortcutsData,
} from './tools-data';

export { WeightLossTool, MaintenanceFluidsTool, NeonatalJaundiceTool, WetFlagTool, BpPercentileTool, GrowthChartsTool };

export interface ToolConfig {
  id: string;
  title: string;
  subtitle: string;
  tone: Tone;
  blobPos: BlobPositions;
  icon: Component;
  description: string;
  guidelineUrl: string;
  guidelineLabel: string;
}

// Tools with icon components
export const tools: ToolConfig[] = [
  {
    ...toolsData[6],
    icon: IconWetflag,
  },
  {
    ...toolsData[0],
    icon: IconMaintenanceFluids,
  },
  {
    ...toolsData[1],
    icon: IconNeonatalJaundice,
  },
  {
    ...toolsData[2],
    icon: IconBpPercentile,
  },
  {
    ...toolsData[5],
    icon: IconWeightLoss,
  },
  {
    ...toolsData[3],
    icon: IconGrowthCharts,
  },
  {
    ...toolsData[4],
    icon: IconParacetamolOverdose,
  },
];
