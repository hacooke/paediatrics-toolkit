# Agent Instructions

## Dev Server Port
```bash
npm run dev -- --port 0
```
Vite auto-assigns a free port.

## Validation Commands (run after making changes)

```bash
# Full lint — type-check, CSS, JS (fails on warnings, unused imports, loose types, XSS, missing keys)
npm run lint

# Or individually:
npm run check:strict   # Svelte + TS strict check
npm run lint:css       # Stylelint (Tailwind, CSS syntax)
npm run lint:js        # ESLint (unused vars, XSS, explicit any, etc.)

# Production build — verifies no build errors
npm run build
```

**All must pass.** CI runs `npm run lint` + `npm run build` on every push/PR.

## Key Reference Files

| Area | File |
|------|------|
| Design system (colors, tokens, rules) | `docs/DESIGN_LANGUAGE.md` |
| CSS/Tailwind architecture | `docs/TAILWIND_CSS_STRATEGY.md` |
| Global architecture | `docs/specs/global_design_architecture_specification.md` |
| Tool specifications | `docs/specs/tools/*.md` (7 tools) |
