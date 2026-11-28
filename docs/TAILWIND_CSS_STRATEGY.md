# Tailwind + CSS Custom Properties Strategy

## Overview

This project uses a **hybrid approach**: Tailwind CSS v4+ for **layout utilities only**, and CSS custom properties (from `src/tokens.css`) for **all design tokens** (colors, typography, spacing, shadows, radii, motion).

## Why Not Full Tailwind?

The design system in `docs/DESIGN_LANGUAGE.md` defines a complete, opinionated token set:

- 6 custom tonal palettes (36 color tokens)
- Custom border radii scale (16/20/28/32/9999px)
- Custom typography scale (2 font families, 7 sizes, 5 line heights, 5 letter spacings)
- Warm plum-tinted shadows (no black shadows)
- Spring physics motion curves

**Zero overlap** with Tailwind defaults. Forcing these into Tailwind config would:
- Bloat `tailwind.config.js` with 100+ custom values
- Require `@apply` or arbitrary values everywhere (`bg-[#FFF3C4]`, `rounded-[28px]`)
- Defeat Tailwind's purpose (constraint-based design system)

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      tokens.css                              │
│  :root { --tone-yellow-bg: #FFF3C4; --radius-lg: 28px; ... }│
│  .tone-yellow { background: var(--tone-yellow-bg); ... }    │
│  .card-base { border-radius: var(--radius-lg); ... }        │
│  .btn-base { ... }                                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      tailwind.config.js                      │
│  corePlugins: {                                              │
│    // Layout ONLY                                           │
│    display: true, flex: true, grid: true, gap: true,        │
│    padding: true, margin: true, width: true, ...            │
│    // Design tokens DISABLED                                │
│    backgroundColor: false, textColor: false,                │
│    borderRadius: false, boxShadow: false,                   │
│    fontFamily: false, fontSize: false, ...                  │
│  }                                                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      app.css                                 │
│  @import 'tailwindcss';  // v4+ syntax                       │
│  @import './tokens.css';                                     │
└─────────────────────────────────────────────────────────────┘
```

## Usage in Components

### Layout → Tailwind Classes
```svelte
<div class="flex flex-col gap-4 p-4 sm:grid sm:grid-cols-2">
  <div class="card-base tone-pink interactive">
    <!-- content -->
  </div>
</div>
```

### Design Tokens → CSS Custom Properties / Utility Classes from tokens.css
```svelte
<!-- Module tone (background + text) -->
<div class="tone-pink">...</div>

<!-- Accent button -->
<button class="btn-base accent-pink">Save</button>

<!-- Card with custom accent -->
<div class="card-base tone-sky" style="--accent: var(--tone-sky-accent);">
  <button class="btn-base" style="background: var(--accent);">Action</button>
</div>

<!-- Direct CSS var (rare, for one-offs) -->
<div style="background: var(--tone-yellow-tint); border-radius: var(--radius-md);">
```

## Available Utility Classes (from tokens.css)

| Category | Classes |
|----------|---------|
| **Layout** | `.flex`, `.flex-col`, `.items-center`, `.justify-center`, `.justify-between`, `.gap-1`–`.gap-8`, `.p-4`–`.p-6`, `.px-4`–`.px-6`, `.py-3`–`.py-4` |
| **Radius** | `.rounded-xl` (32px), `.rounded-lg` (28px), `.rounded-md` (20px), `.rounded-sm` (16px), `.rounded-pill` (9999px) |
| **Shadows** | `.shadow-lift`, `.shadow-float` |
| **Typography** | `.font-display`, `.font-body`, `.text-hero`, `.text-section`, `.text-card`, `.text-body`, `.text-button`, `.text-caption`, `.ink-primary`, `.ink-secondary`, `.ink-muted` |
| **Surfaces** | `.bg-canvas`, `.bg-container-low`, `.bg-container` |
| **Module Tones** | `.tone-yellow`, `.tone-mint`, `.tone-sky`, `.tone-lavender`, `.tone-pink`, `.tone-peach` |
| **Feedback Tones** | `.tone-success`, `.tone-warning`, `.tone-critical` |
| **Accents** | `.accent-yellow`, `.accent-mint`, `.accent-sky`, `.accent-lavender`, `.accent-pink`, `.accent-peach`, `.accent-success`, `.accent-warning`, `.accent-critical` |
| **Interactive** | `.interactive` (hover lift + spring), `.touch-target` (48px min) |
| **Form Base** | `.input-base`, `.btn-base`, `.card-base` |

## Adding New Tokens

1. Add to `src/tokens.css` under `:root`
2. Add utility classes in `tokens.css` if reusable
3. **Do not** add to `tailwind.config.js`

## Tailwind v4 Notes

- Uses `@import 'tailwindcss'` (not `@tailwind base/components/utilities`)
- `tailwind.config.js` still works for `corePlugins` and `theme.extend`
- No `tailwindcss` CLI needed — Vite plugin handles it

## Migration Path (If Needed)

If layout utilities become cumbersome, we can:
1. Drop Tailwind entirely → keep only `tokens.css`
2. Keep `@tailwindcss/forms` for input normalization
3. Zero config change for design tokens (already pure CSS)

## File Reference

- `src/tokens.css` — All design tokens + utility classes
- `tailwind.config.js` — Layout-only plugin config
- `src/app.css` — Imports Tailwind + tokens
- `docs/DESIGN_LANGUAGE.md` — Source of truth for design decisions