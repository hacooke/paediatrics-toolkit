# Paediatric Material You ("Candy Tonal") — Web Design System Specification

## 1. Design Philosophy & Core Principles

* **Aesthetic Direction:** **Playful Material You (Expressive M3)** adapted for paediatric healthcare web applications. It blends Google Material 3's borderless tonal elevation, oversized squircle geometry, and spring physics with a multi-hue pastel palette that feels warm, reassuring, and approachable for children and parents alike.
* **Tonal Elevation (Zero Harsh Borders):** Depth and hierarchy are achieved strictly through surface color shifts and subtle ambient shadows—never `1px` hard borders or heavy drop shadows.
* **Semantic Colour Coding:** Unlike standard monochrome SaaS UIs, each functional module or category owns a dedicated pastel tonal family (Container fill, Deep Ink text, Medium Accent well, High-Chroma Vivid shape fill, and Soft Tint sub-surface) to aid visual memory and quick scanning.
* **Tactile & Organic Geometry:** Generous corner radii (`24px–28px` for cards, `9999px` pills for buttons/chips), organic decorative background shapes, and bouncy spring transitions.
* **Clinical Trust Meets Warmth:** High contrast between deep tinted ink (`>= 7:1` AAA contrast on pastel containers) and soft tinted backgrounds ensures medical legibility without feeling sterile.

## 2. Color System & Design Tokens

### A. Neutral & Canvas Surfaces

| Token | Hex | Usage |
| --- | --- | --- |
| `--surface-canvas` | `#FFFBF5` | Primary warm cream page background (replaces pure `#FFFFFF`) |
| `--surface-container-low` | `#F7F3EB` | Secondary panels, sidebars, and recessed input wells |
| `--surface-container` | `#FFFFFF` | Elevated sheets, modals, and floating navigation bars |
| `--surface-overlay` | `rgba(38, 32, 46, 0.32)` | Modal backdrop scrim (`backdrop-filter: blur(4px)`) |
| `--ink-primary` | `#231F2B` | Primary headings and body copy (warm deep plum-charcoal) |
| `--ink-secondary` | `#5E586B` | Subtitles, metadata, and helper text |
| `--ink-muted` | `#8E879C` | Placeholders and disabled states |

### B. The 8 "Candy Tonal" Module Palettes

Each functional category owns a matched 5-step tonal ramp built on a unified lightness rhythm:

* **Container Fill (`--bg`):** Pastel surface fill (`-200` scale).
* **Deep Tonal Ink (`--ink`):** High-contrast text, icons, and strokes placed on `--bg`, `--accent`, or `--tint` (`-900` scale).
* **Medium Accent (`--accent`):** Icon wells, badges, and secondary highlights (`-400` scale).
* **Vivid Emphasis (`--vivid`):** Organic decorative blobs, active focus rings, primary action buttons, and chart series (`-600` scale).
* **Soft Tint (`--tint`):** Subtle elevated sub-surfaces, recessed input wells, and page tint washes (`65%` Oklab mix of `--bg` with white).

| Colour Family | Container (`--bg`) | Tonal Ink (`--ink`) | Accent (`--accent`) | Vivid (`--vivid`) | Soft Tint (`--tint`) |
| --- | --- | --- | --- | --- | --- |
| **1. Sunny Yellow** | `#FEF08A` | `#713F12` | `#FACC15` | `#D97706` | `color-mix(in oklab, #FEF08A 65%, white)` |
| **2. Mint Green** | `#BBF7D0` | `#14532D` | `#4ADE80` | `#16A34A` | `color-mix(in oklab, #BBF7D0 65%, white)` |
| **3. Sky Blue** | `#BAE6FD` | `#0C4A6E` | `#38BDF8` | `#0284C7` | `color-mix(in oklab, #BAE6FD 65%, white)` |
| **4. Lavender Purple** | `#E9D5FF` | `#581C87` | `#C084FC` | `#9333EA` | `color-mix(in oklab, #E9D5FF 65%, white)` |
| **5. Bubblegum Pink** | `#FBCFE8` | `#831843` | `#F472B6` | `#DB2777` | `color-mix(in oklab, #FBCFE8 65%, white)` |
| **6. Peach Coral** | `#FED7AA` | `#7C2D12` | `#FB923C` | `#EA580C` | `color-mix(in oklab, #FED7AA 65%, white)` |
| **7. Coral Red** | `#FECACA` | `#7F1D1D` | `#F87171` | `#DC2626` | `color-mix(in oklab, #FECACA 65%, white)` |
| **8. Periwinkle Indigo** | `#C7D2FE` | `#312E81` | `#818CF8` | `#4F46E5` | `color-mix(in oklab, #C7D2FE 65%, white)` |

### C. Clinical & System Feedback States

Dedicated strictly to clinical threshold alerts, validation banners, and system status—kept distinct from the 8 categorical module palettes above:

* **Success / Normal Range:** Container `#DCFCE7` | Ink `#14532D` | Accent `#22C55E`
* **Warning / Borderline:** Container `#FEF3C7` | Ink `#78350F` | Accent `#F59E0B`
* **Critical / Emergency:** Container `#FEE2E2` | Ink `#7F1D1D` | Accent `#EF4444`

## 3. Typography & Hierarchy

Pair a rounded, friendly geometric display typeface with a highly legible humanist sans-serif for medical instructions and body copy.

* **Display / Headings Font:** `'Fredoka', 'Nunito', 'Quicksand', system-ui, sans-serif` (Weights: `600`, `700`)
* **Body / UI Font:** `'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif` (Weights: `400`, `500`, `600`, `700`)

| Role | Font Family | Size (Desktop / Mobile) | Weight | Line Height | Letter Spacing |
| --- | --- | --- | --- | --- | --- |
| **Hero / Page Title** | Display | `2.25rem` / `1.75rem` | `700` | `1.15` | `-0.02em` |
| **Section Heading** | Display | `1.5rem` / `1.25rem` | `600` | `1.25` | `-0.01em` |
| **Card / Tile Title** | Display | `1.125rem` / `1.05rem` | `600` | `1.25` | `0em` |
| **Body Copy** | Body | `1rem` / `0.95rem` | `400` | `1.55` | `0em` |
| **Button / Pill Label** | Body | `0.9375rem` | `700` | `1.0` | `0.01em` |
| **Caption / Badge** | Body | `0.75rem` | `700` | `1.2` | `0.03em` |

## 4. Shape, Spacing & Elevation

### Border Radii Scale

* **Hero Containers / Modals / Drawers:** `32px` (`--radius-xl`)
* **Standard Feature Cards / Module Tiles:** `28px` (`--radius-lg`)
* **Icon Wells / Inner Sub-cards:** `20px–24px` (`--radius-md`)
* **Form Inputs / Text Areas:** `16px` (`--radius-sm`)
* **Buttons, Badges, Tags & Chips:** `9999px` (`--radius-pill`)

### Spacing Scale (8pt Base Grid)

* **Component Internal Padding:** `20px` (compact) to `28px` (spacious)
* **Grid / Card Gap:** `16px` (mobile) to `24px` (desktop)
* **Section Vertical Rhythm:** `48px` to `72px`

### Elevation & Shadows (Soft Tinted Ambient)

Avoid pure black shadows (`rgba(0,0,0,...)`). Use warm, low-opacity plum-tinted elevation only on floating elements:

* **Flat Tonal Card (Default):** `box-shadow: none;` (relies on pastel surface contrast against `--surface-canvas`).
* **Hover / Interactive Lift:** `box-shadow: 0 12px 24px -6px rgba(35, 31, 43, 0.08);`
* **Floating Header / Modal / Sheet:** `box-shadow: 0 20px 40px -12px rgba(35, 31, 43, 0.14);`

## 5. Iconography & Decorative Motifs

* **Stroke Weight & Caps:** Custom or rounded icon sets (e.g., *Lucide* or *Solar Rounded* at `1.5px–2.5px` stroke width) with `stroke-linecap="round"` and `stroke-linejoin="round"`.
* **Two-Tone Friendly Illustration Style:** Icons inside feature tiles sit inside a `48px–64px` squircle (`border-radius: 20px–24px`) filled with the module's `--accent` token (or `--tint` on white/neutral cards), rendered in the module's `--ink` color via `currentColor`.
* **Organic Background Blobs:** Feature tiles and hero containers may include 1–2 subtle organic circular or blob shapes (positioned off-edge with `overflow: hidden`) filled with the module's `--vivid` token (at low-to-moderate opacity or clipped behind content) to create depth and playfulness without cluttering text.
* **Tonal Sub-Surfaces:** Nested panels, readouts, or input wells inside a colored container should step down to `--tint` (or `--surface-container` white) rather than introducing borders.

## 6. Motion & Micro-Interactions

* **Spring Physics Curve:** `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);`
* **Smooth Deceleration Curve:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1);`
* **Interactive Tile / Button States:**
* **Hover:** `transform: translateY(-3px) scale(1.015);` over `280ms var(--ease-spring)`.
* **Active / Press:** `transform: scale(0.96);` over `120ms ease-out`.


* **Focus Accessibility:** `outline: 3px solid var(--vivid); outline-offset: 3px;` (must never be removed).

## 7. Ready-to-Use CSS Custom Properties (`tokens.css`)

```css
:root {
  /* Fonts */
  --font-display: 'Fredoka', 'Nunito', system-ui, sans-serif;
  --font-body: 'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif;

  /* Base Surfaces & Ink */
  --surface-canvas: #FFFBF5;
  --surface-container-low: #F7F3EB;
  --surface-container: #FFFFFF;
  --surface-overlay: rgba(38, 32, 46, 0.32);
  --ink-primary: #231F2B;
  --ink-secondary: #5E586B;
  --ink-muted: #8E879C;

  /* 1. Sunny Yellow */
  --tone-yellow-bg: #FEF08A;
  --tone-yellow-ink: #713F12;
  --tone-yellow-accent: #FACC15;
  --tone-yellow-vivid: #D97706;
  --tone-yellow-tint: color-mix(in oklab, #FEF08A 65%, white);

  /* 2. Mint Green */
  --tone-mint-bg: #BBF7D0;
  --tone-mint-ink: #14532D;
  --tone-mint-accent: #4ADE80;
  --tone-mint-vivid: #16A34A;
  --tone-mint-tint: color-mix(in oklab, #BBF7D0 65%, white);

  /* 3. Sky Blue */
  --tone-sky-bg: #BAE6FD;
  --tone-sky-ink: #0C4A6E;
  --tone-sky-accent: #38BDF8;
  --tone-sky-vivid: #0284C7;
  --tone-sky-tint: color-mix(in oklab, #BAE6FD 65%, white);

  /* 4. Lavender Purple */
  --tone-lavender-bg: #E9D5FF;
  --tone-lavender-ink: #581C87;
  --tone-lavender-accent: #C084FC;
  --tone-lavender-vivid: #9333EA;
  --tone-lavender-tint: color-mix(in oklab, #E9D5FF 65%, white);

  /* 5. Bubblegum Pink */
  --tone-pink-bg: #FBCFE8;
  --tone-pink-ink: #831843;
  --tone-pink-accent: #F472B6;
  --tone-pink-vivid: #DB2777;
  --tone-pink-tint: color-mix(in oklab, #FBCFE8 65%, white);

  /* 6. Peach Coral */
  --tone-peach-bg: #FED7AA;
  --tone-peach-ink: #7C2D12;
  --tone-peach-accent: #FB923C;
  --tone-peach-vivid: #EA580C;
  --tone-peach-tint: color-mix(in oklab, #FED7AA 65%, white);

  /* 7. Coral Red */
  --tone-coral-bg: #FECACA;
  --tone-coral-ink: #7F1D1D;
  --tone-coral-accent: #F87171;
  --tone-coral-vivid: #DC2626;
  --tone-coral-tint: color-mix(in oklab, #FECACA 65%, white);

  /* 8. Periwinkle Indigo */
  --tone-indigo-bg: #C7D2FE;
  --tone-indigo-ink: #312E81;
  --tone-indigo-accent: #818CF8;
  --tone-indigo-vivid: #4F46E5;
  --tone-indigo-tint: color-mix(in oklab, #C7D2FE 65%, white);

  /* Clinical & System Feedback States */
  --feedback-success-bg: #DCFCE7;
  --feedback-success-ink: #14532D;
  --feedback-success-accent: #22C55E;

  --feedback-warning-bg: #FEF3C7;
  --feedback-warning-ink: #78350F;
  --feedback-warning-accent: #F59E0B;

  --feedback-critical-bg: #FEE2E2;
  --feedback-critical-ink: #7F1D1D;
  --feedback-critical-accent: #EF4444;

  /* Geometry & Motion */
  --radius-xl: 32px;
  --radius-lg: 28px;
  --radius-md: 20px;
  --radius-sm: 16px;
  --radius-pill: 9999px;
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --shadow-lift: 0 12px 24px -6px rgba(35, 31, 43, 0.08);
  --shadow-float: 0 20px 40px -12px rgba(35, 31, 43, 0.14);
}

/* Scoped Tonal Aliases (apply data-tone="<family>" to any container) */
[data-tone="yellow"]   { --bg: var(--tone-yellow-bg);   --ink: var(--tone-yellow-ink);   --accent: var(--tone-yellow-accent);   --vivid: var(--tone-yellow-vivid);   --tint: var(--tone-yellow-tint); }
[data-tone="mint"]     { --bg: var(--tone-mint-bg);     --ink: var(--tone-mint-ink);     --accent: var(--tone-mint-accent);     --vivid: var(--tone-mint-vivid);     --tint: var(--tone-mint-tint); }
[data-tone="sky"]      { --bg: var(--tone-sky-bg);      --ink: var(--tone-sky-ink);      --accent: var(--tone-sky-accent);      --vivid: var(--tone-sky-vivid);      --tint: var(--tone-sky-tint); }
[data-tone="lavender"] { --bg: var(--tone-lavender-bg); --ink: var(--tone-lavender-ink); --accent: var(--tone-lavender-accent); --vivid: var(--tone-lavender-vivid); --tint: var(--tone-lavender-tint); }
[data-tone="pink"]     { --bg: var(--tone-pink-bg);     --ink: var(--tone-pink-ink);     --accent: var(--tone-pink-accent);     --vivid: var(--tone-pink-vivid);     --tint: var(--tone-pink-tint); }
[data-tone="peach"]    { --bg: var(--tone-peach-bg);    --ink: var(--tone-peach-ink);    --accent: var(--tone-peach-accent);    --vivid: var(--tone-peach-vivid);    --tint: var(--tone-peach-tint); }
[data-tone="coral"]    { --bg: var(--tone-coral-bg);    --ink: var(--tone-coral-ink);    --accent: var(--tone-coral-accent);    --vivid: var(--tone-coral-vivid);    --tint: var(--tone-coral-tint); }
[data-tone="indigo"]   { --bg: var(--tone-indigo-bg);   --ink: var(--tone-indigo-ink);   --accent: var(--tone-indigo-accent);   --vivid: var(--tone-indigo-vivid);   --tint: var(--tone-indigo-tint); }

```

## 8. Implementation Rules for Agents

1. **Never hardcode palette hex values in component templates or data models.** Assign a semantic tone identifier (`yellow`, `mint`, `sky`, `lavender`, `pink`, `peach`, `coral`, `indigo`) via `data-tone` on the parent container and consume local `--bg`, `--ink`, `--accent`, `--vivid`, and `--tint` variables inside stylesheets.
2. **Never use pure `#000000` or pure `#FFFFFF` as the main page canvas**; always ground the page in `--surface-canvas` (`#FFFBF5`) so pastel containers pop gently.
3. **Avoid `1px solid` borders on cards and buttons.** Separate elements using tonal fill shifts (`--bg` vs. `--tint` vs. `--surface-canvas`) and generous spacing (`16px–24px` gaps).
4. **Match text/icon color to the container's tonal family.** Never place generic gray text inside a colored Candy Tonal card—use that card's scoped `--ink` token.
5. **Never conflate categorical tones with clinical severity.** Even when a module uses `coral` or `mint` as its category theme, clinical status callouts and threshold alerts must strictly use `--feedback-success-*`, `--feedback-warning-*`, or `--feedback-critical-*`.
6. **Enforce pill shapes (`9999px`) on all interactive buttons, tags, and filter chips**, and `28px` squircle corners on content cards.
7. **Keep touch and click targets generous** (`min-height: 48px` for buttons/inputs) to support parents navigating one-handed and older children interacting directly.s generous** (`min-height: 48px` for buttons/inputs) to support parents navigating one-handed and older children interacting directly.
