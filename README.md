# Paediatrics Toolkit

**Clinical calculation tools for paediatric care** — built as a Progressive Web App (PWA) for offline use on mobile and desktop.

## Purpose

Provides fast, reliable, guideline-based calculators for common paediatric clinical decisions. Designed for clinicians at the bedside — works offline, no login, no data leaves the device.

## Tools Included

| Tool | Clinical Use |
|------|--------------|
| **Maintenance Fluids** | Holliday-Segar formula for daily fluid requirements |
| **Neonatal Jaundice** | Bilirubin thresholds, phototherapy & exchange transfusion criteria (NICE/RCUK) |
| **BP Percentile** | Age/sex/height-adjusted blood pressure percentiles (AAP 2017) |
| **Growth Charts** | WHO/CDC percentiles, z-scores, growth velocity tracking |
| **Paracetamol Overdose** | Rumack-Matthew nomogram, NAC dosing protocols (TOXBASE) |
| **Percentage Weight Loss** | Newborn weight change tracking with clinical thresholds |
| **WETFLAG** | Paediatric resuscitation drug doses & equipment sizing |

## Tech Stack

- **Svelte 5** + TypeScript + Vite
- **Tailwind CSS v4** (layout only) + custom design tokens (`src/tokens.css`)
- **Dexie/IndexedDB** for local history storage
- **Vite PWA** (Workbox) for offline-first caching
- **Custom router** (no SvelteKit)

## Quick Start

```bash
npm install
npm run dev -- --port 0    # auto-picks free port
npm run build              # production build to dist/
npm run preview            # serve production build
```

## Design System

- **8 "Candy Tonal" palettes** — each tool owns a pastel colour family for visual recognition
- **Clinical feedback tones** (success/warning/critical) kept separate from categorical tones
- **Tonal elevation** — no hard borders, depth via colour shifts and warm shadows
- **Touch targets ≥ 48px** — usable one-handed on mobile

See [`docs/DESIGN_LANGUAGE.md`](docs/DESIGN_LANGUAGE.md) and [`docs/TAILWIND_CSS_STRATEGY.md`](docs/TAILWIND_CSS_STRATEGY.md).

## Project Structure

```
src/
├── lib/              # Tool components (one per calculator)
├── routes.ts         # Client-side router
├── stores/toolStore.ts  # Dexie/IndexedDB persistence
└── tokens.css        # All design tokens + utility classes
docs/
├── DESIGN_LANGUAGE.md           # Full design specification
├── TAILWIND_CSS_STRATEGY.md     # CSS architecture
├── specs/
│   ├── global_design_architecture_specification.md
│   └── tools/                   # Clinical spec per tool
```

## PWA Features

- Installable on iOS/Android/desktop
- Full offline support (service worker caches all assets)
- Auto-updates on new deployment
- App shortcuts for each tool (home screen quick access)

## Data Privacy

- **No network requests** for calculations
- **All history stored locally** in IndexedDB (Dexie)
- **No analytics, no tracking, no accounts**
- Clear data per-tool or globally via Settings

## Clinical Disclaimer

> This toolkit is a clinical reference aid, not a substitute for clinical judgement. Always verify calculations against local guidelines and consult seniors for complex cases. The authors accept no liability for clinical decisions made using this tool.

## License

GPLv3 — see [LICENSE](LICENSE)
