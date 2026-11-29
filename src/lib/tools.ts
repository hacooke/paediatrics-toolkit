/**
 * Single source of truth for all tool definitions.
 * Used by App.svelte (UI), routes.ts (routing), and vite.config.ts (PWA shortcuts).
 */

import IconMaintenanceFluids from './icons/IconMaintenanceFluids.svelte';
import IconNeonatalJaundice from './icons/IconNeonatalJaundice.svelte';
import IconBpPercentile from './icons/IconBpPercentile.svelte';
import IconGrowthCharts from './icons/IconGrowthCharts.svelte';
import IconParacetamolOverdose from './icons/IconParacetamolOverdose.svelte';
import IconWeightLoss from './icons/IconWeightLoss.svelte';
import IconWetflag from './icons/IconWetflag.svelte';

export type Tone = 'yellow' | 'mint' | 'sky' | 'lavender' | 'pink' | 'peach' | 'coral' | 'indigo';

export interface ToolConfig {
  id: string;
  title: string;
  subtitle: string;
  tone: Tone;
  blobPos: BlobPositions;
  icon: typeof IconMaintenanceFluids;
  description: string;
  guidelineUrl: string;
  guidelineLabel: string;
}

export interface BlobPositions {
  blob1: { top?: string; right?: string; bottom?: string; left?: string };
  blob2: { top?: string; right?: string; bottom?: string; left?: string };
}

// Blob position presets (deterministic variety per tile)
export const blobPositions: BlobPositions[] = [
  { blob1: { top: '-16px', right: '-16px' }, blob2: { bottom: '-18px', right: '14px' } },
  { blob1: { top: '-20px', left: '-12px' }, blob2: { bottom: '-22px', right: '10px' } },
  { blob1: { top: '-10px', right: '-24px' }, blob2: { bottom: '-14px', left: '18px' } },
  { blob1: { top: '-24px', right: '8px' }, blob2: { bottom: '-28px', left: '-10px' } },
  { blob1: { top: '-8px', left: '4px' }, blob2: { bottom: '-16px', right: '-8px' } },
  { blob1: { top: '-18px', right: '-20px' }, blob2: { bottom: '-10px', left: '22px' } },
  { blob1: { top: '-14px', left: '-22px' }, blob2: { bottom: '-24px', right: '4px' } },
];

export const tools: ToolConfig[] = [
  {
    id: 'maintenance-fluids',
    title: 'Maintenance Fluids',
    subtitle: 'Holliday-Segar',
    tone: 'sky',
    blobPos: blobPositions[0],
    icon: IconMaintenanceFluids,
    description: 'Holliday-Segar method with electrolyte additives.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/ng29',
    guidelineLabel: 'NICE NG29: Intravenous fluid therapy in children',
  },
  {
    id: 'neonatal-jaundice',
    title: 'Neonatal Jaundice',
    subtitle: 'Bilirubin',
    tone: 'yellow',
    blobPos: blobPositions[1],
    icon: IconNeonatalJaundice,
    description: 'Bilirubin thresholds, phototherapy & exchange criteria.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/cg98',
    guidelineLabel: 'NICE CG98: Jaundice in newborn babies under 28 days',
  },
  {
    id: 'bp-percentile',
    title: 'BP Percentile',
    subtitle: 'Age/Height',
    tone: 'pink',
    blobPos: blobPositions[2],
    icon: IconBpPercentile,
    description: 'Age/sex/height-adjusted systolic & diastolic percentiles.',
    guidelineUrl: 'https://www.ahajournals.org/doi/10.1161/HYP.0000000000000065',
    guidelineLabel: 'AAP Clinical Practice Guideline: Screening and Management of High Blood Pressure in Children',
  },
  {
    id: 'growth-charts',
    title: 'Growth Charts',
    subtitle: 'WHO/CDC',
    tone: 'peach',
    blobPos: blobPositions[3],
    icon: IconGrowthCharts,
    description: 'WHO/CDC percentiles, z-scores, growth velocity.',
    guidelineUrl: 'https://www.cdc.gov/growthcharts/',
    guidelineLabel: 'CDC Growth Charts / WHO Child Growth Standards',
  },
  {
    id: 'paracetamol-overdose',
    title: 'Paracetamol OD',
    subtitle: 'Rumack-Matthew',
    tone: 'lavender',
    blobPos: blobPositions[4],
    icon: IconParacetamolOverdose,
    description: 'Rumack-Matthew nomogram, NAC dosing protocols.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/ng232',
    guidelineLabel: 'NICE NG232: Paracetamol overdose',
  },
  {
    id: 'weight-loss',
    title: '% Weight Loss',
    subtitle: 'Newborn',
    tone: 'mint',
    blobPos: blobPositions[5],
    icon: IconWeightLoss,
    description: 'Newborn weight change tracking & clinical thresholds.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/ng75',
    guidelineLabel: 'NICE NG75: Faltering growth',
  },
  {
    id: 'wetflag',
    title: 'WETFLAG',
    subtitle: 'Resuscitation',
    tone: 'coral',
    blobPos: blobPositions[6],
    icon: IconWetflag,
    description: 'Paediatric resuscitation drug doses & equipment sizing.',
    guidelineUrl: 'https://www.resus.org.uk/library/2021-resuscitation-guidelines/paediatric-advanced-life-support',
    guidelineLabel: 'Resuscitation Council UK: Paediatric Advanced Life Support',
  },
];

// Derived route paths for router
export const toolRoutes = tools.map(t => `tools/${t.id}`) as const;
export type ToolRoute = (typeof toolRoutes)[number];

// All routes including home and settings
export const appRoutes = [
  { route: 'home' as const, path: '/' },
  { route: 'settings' as const, path: '/settings' },
  ...tools.map(t => ({ route: `tools/${t.id}` as const, path: `/tools/${t.id}` })),
] as const;

export type AppRoute = (typeof appRoutes)[number]['route'];

// PWA shortcuts derived from tools (use tool-specific shortcut icons when available)
export const pwaShortcuts = tools.map(tool => ({
  name: tool.title,
  short_name: tool.subtitle,
  description: tool.description,
  url: `/tools/${tool.id}`,
  icons: [{ src: `/icons/shortcut-${tool.id}.png`, sizes: '192x192' }],
}));