/**
 * Plain data for tool definitions - no Svelte component imports.
 * Safe to import in vite.config.ts.
 */

export type Tone = 'yellow' | 'mint' | 'sky' | 'lavender' | 'pink' | 'peach' | 'coral' | 'indigo';

export interface BlobPositions {
  blob1: { top?: string; right?: string; bottom?: string; left?: string };
  blob2: { top?: string; right?: string; bottom?: string; left?: string };
}

export const blobPositions = [
  { blob1: { top: '-16px', right: '-16px' }, blob2: { bottom: '-18px', right: '14px' } },
  { blob1: { top: '-20px', left: '-12px' }, blob2: { bottom: '-22px', right: '10px' } },
  { blob1: { top: '-10px', right: '-24px' }, blob2: { bottom: '-14px', left: '18px' } },
  { blob1: { top: '-24px', right: '8px' }, blob2: { bottom: '-28px', left: '-10px' } },
  { blob1: { top: '-8px', left: '4px' }, blob2: { bottom: '-16px', right: '-8px' } },
  { blob1: { top: '-18px', right: '-20px' }, blob2: { bottom: '-10px', left: '22px' } },
  { blob1: { top: '-14px', left: '-22px' }, blob2: { bottom: '-24px', right: '4px' } },
] as const;

export type BlobPosition = typeof blobPositions[number];

export const toolsData = [
  {
    id: 'maintenance-fluids',
    title: 'Maintenance Fluids',
    subtitle: 'Holliday-Segar',
    tone: 'sky' as Tone,
    blobPos: blobPositions[0],
    description: 'Holliday-Segar method with electrolyte additives.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/ng29',
    guidelineLabel: 'NICE NG29: Intravenous fluid therapy in children',
  },
  {
    id: 'neonatal-jaundice',
    title: 'Neonatal Jaundice',
    subtitle: 'Bilirubin',
    tone: 'yellow' as Tone,
    blobPos: blobPositions[1],
    description: 'Bilirubin thresholds, phototherapy & exchange criteria.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/cg98',
    guidelineLabel: 'NICE CG98: Jaundice in newborn babies under 28 days',
  },
  {
    id: 'bp-percentile',
    title: 'BP Percentile',
    subtitle: 'Age/Height',
    tone: 'pink' as Tone,
    blobPos: blobPositions[2],
    description: 'Age/sex/height-adjusted systolic & diastolic percentiles.',
    guidelineUrl: 'https://www.ahajournals.org/doi/10.1161/HYP.0000000000000065',
    guidelineLabel: 'AAP Clinical Practice Guideline: Screening and Management of High Blood Pressure in Children',
  },
  {
    id: 'growth-charts',
    title: 'Growth Charts',
    subtitle: 'WHO/CDC',
    tone: 'peach' as Tone,
    blobPos: blobPositions[3],
    description: 'WHO/CDC percentiles, z-scores, growth velocity.',
    guidelineUrl: 'https://www.cdc.gov/growthcharts/',
    guidelineLabel: 'CDC Growth Charts / WHO Child Growth Standards',
    dataSource: 'RCPCH UK-WHO Growth Charts LMS parameters',
    dataSourceUrl: 'https://github.com/rcpch/rcpchgrowth-python/tree/v4.6.0/rcpchgrowth/data_tables/uk-who_resources',
  },
  {
    id: 'paracetamol-overdose',
    title: 'Paracetamol OD',
    subtitle: 'Rumack-Matthew',
    tone: 'lavender' as Tone,
    blobPos: blobPositions[4],
    description: 'Rumack-Matthew nomogram, NAC dosing protocols.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/ng232',
    guidelineLabel: 'NICE NG232: Paracetamol overdose',
  },
  {
    id: 'weight-loss',
    title: '% Weight Loss',
    subtitle: 'Newborn',
    tone: 'mint' as Tone,
    blobPos: blobPositions[5],
    description: 'Newborn weight change tracking & clinical thresholds.',
    guidelineUrl: 'https://www.nice.org.uk/guidance/ng75',
    guidelineLabel: 'NICE NG75: Faltering growth',
  },
  {
    id: 'wetflag',
    title: 'WETFLAG',
    subtitle: 'Resuscitation',
    tone: 'coral' as Tone,
    blobPos: blobPositions[6],
    description: 'Paediatric resuscitation drug doses & equipment sizing.',
    guidelineUrl: 'https://www.resus.org.uk/library/2021-resuscitation-guidelines/paediatric-advanced-life-support',
    guidelineLabel: 'Resuscitation Council UK: Paediatric Advanced Life Support',
  },
] as const;

export type ToolData = typeof toolsData[number];

export const toolRoutes = ['tools/maintenance-fluids', 'tools/neonatal-jaundice', 'tools/bp-percentile', 'tools/growth-charts', 'tools/paracetamol-overdose', 'tools/weight-loss', 'tools/wetflag'] as const;
export type ToolRoute = (typeof toolRoutes)[number];

export const appRoutes = [
  { route: 'home' as const, path: '/' },
  { route: 'settings' as const, path: '/settings' },
  ...toolsData.map(t => ({ route: `tools/${t.id}` as const, path: `/tools/${t.id}` })),
] as const;

export type AppRoute = (typeof appRoutes)[number]['route'];

// Plain-data PWA shortcuts for vite.config.ts
export const pwaShortcutsData = toolsData.map(tool => ({
  name: tool.title,
  short_name: tool.subtitle,
  description: tool.description,
  url: `/paediatrics-toolkit/tools/${tool.id}`,
  icons: [{ src: `/paediatrics-toolkit/icons/shortcut-${tool.id}.png`, sizes: '192x192' }],
}));
