# Design

## Design Language

**Style family**: Precision Instrument. The physical reference is a Roland synthesizer service manual redesigned by someone who grew up on Figma: precise, warm where it counts, zero decoration for its own sake. Every spacing decision is deliberate. Every shadow has a purpose.

**Color strategy**: Committed. The default amber-copper accent carries ~35% of the dark-mode Hero surface. This is not a neutrals-with-a-hint palette.

**Theme baseline**: Dark. Scene: a skeptical senior engineer, home office, late evening, tab-comparing libraries. Dark is not chosen for aesthetics — it is forced by the scene. Light mode is a fully-supported first-class alternative (and itself a product demonstration of runtime theming).

**Anti-aesthetics (never approach)**:

- VS Code dark (familiar → invisible)
- Vercel-minimal (black + white mono, oversaturated lane)
- Neon / terminal / scanline aesthetics (costume, not substance)
- Glassmorphism as default decoration
- Rounded-card grid: icon + heading + body, repeated

---

## Colors

All color values are expressed as OKLCH channel triplets for use in CSS custom properties. The site consumes these through PolyUI's own token system — never hard-coded hex or rgba.

### Token defaults — Dark mode (site baseline)

```css
:root {
  /* Surfaces */
  --background: oklch(16% 0.008 222); /* deep chromatic graphite */
  --card: oklch(19% 0.006 222);
  --card-elevated: oklch(22% 0.006 222); /* Hero demo card */

  /* Foreground */
  --foreground: oklch(94% 0.005 75); /* warm white, amber-tinted */
  --foreground-muted: oklch(60% 0.008 75);
  --foreground-subtle: oklch(38% 0.006 75);

  /* Primary — amber-copper, hue 55° */
  --primary: oklch(72% 0.18 55);
  --primary-foreground: oklch(15% 0.01 55);

  /* Secondary */
  --secondary: oklch(24% 0.007 222);
  --secondary-foreground: oklch(80% 0.005 75);

  /* Muted */
  --muted: oklch(21% 0.006 222);
  --muted-foreground: oklch(52% 0.008 220);

  /* Accent (hover/interactive highlight) */
  --accent: oklch(26% 0.01 222);
  --accent-foreground: oklch(94% 0.005 75);

  /* Counter-accent — near-complementary to amber, for diff/compare states */
  --counter-accent: oklch(58% 0.22 265); /* indigo-violet */
  --counter-accent-foreground: oklch(96% 0.005 75);

  /* Borders + inputs */
  --border: oklch(28% 0.008 222);
  --input: oklch(28% 0.008 222);
  --ring: oklch(72% 0.18 55); /* focus ring = primary */

  /* Destructive */
  --destructive: oklch(52% 0.22 22);
  --destructive-foreground: oklch(96% 0.005 75);

  /* Radius */
  --radius: 8px;
}
```

### Token defaults — Light mode

```css
:root[data-theme="light"],
.light {
  --background: oklch(97% 0.005 75);
  --card: oklch(100% 0 0);
  --card-elevated: oklch(100% 0 0);

  --foreground: oklch(18% 0.008 222);
  --foreground-muted: oklch(42% 0.008 222);
  --foreground-subtle: oklch(62% 0.006 222);

  --primary: oklch(48% 0.2 55); /* amber darkens in light mode */
  --primary-foreground: oklch(98% 0.002 75);

  --secondary: oklch(92% 0.005 75);
  --secondary-foreground: oklch(28% 0.008 222);

  --muted: oklch(94% 0.004 75);
  --muted-foreground: oklch(55% 0.01 220);

  --accent: oklch(91% 0.005 75);
  --accent-foreground: oklch(18% 0.008 222);

  --counter-accent: oklch(45% 0.22 265);
  --counter-accent-foreground: oklch(98% 0.002 75);

  --border: oklch(88% 0.005 220);
  --input: oklch(88% 0.005 220);
  --ring: oklch(48% 0.2 55);

  --destructive: oklch(50% 0.22 22);
  --destructive-foreground: oklch(98% 0.002 75);
}
```

### Color roles

| Token              | Role                   | Usage                                              |
| ------------------ | ---------------------- | -------------------------------------------------- |
| `--background`     | Page substrate         | `<body>`, page-level fills                         |
| `--card`           | Elevated surface       | Standard cards, panels, nav                        |
| `--card-elevated`  | High-elevation surface | Hero demo card only                                |
| `--primary`        | Brand amber-copper     | Buttons, active tabs, focus rings, key UI elements |
| `--secondary`      | Subtle container       | Secondary buttons, tag backgrounds                 |
| `--muted`          | Suppressed surface     | Code panel backgrounds, disabled states            |
| `--accent`         | Interactive hover fill | Hover states on items, selected rows               |
| `--counter-accent` | Near-complementary     | Diff indicators, compare highlights (rare)         |
| `--border`         | Dividers               | All rule lines, card outlines                      |
| `--ring`           | Focus indicator        | All focusable elements via `outline`               |
| `--destructive`    | Error / danger         | Error states, destructive actions                  |

### Color rules

- Every color property must use `oklch(var(--token))` or `oklch(var(--token) / <alpha>)`. Never hex, rgb(), or hsl().
- Chroma must approach 0 as lightness approaches 0 or 100.
- No neutral may have chroma 0 — all neutrals carry minimum chroma 0.005 toward the brand hue.
- Background grain texture (noise SVG at 3–4% opacity, dark mode only) adds physical substrate credibility. Remove in light mode.

---

## Typography

### Fonts

| Role             | Family              | Weights       | Source             |
| ---------------- | ------------------- | ------------- | ------------------ |
| `--font-display` | Bricolage Grotesque | 600, 700, 800 | Google Fonts       |
| `--font-body`    | Schibsted Grotesk   | 400, 500      | Google Fonts       |
| `--font-mono`    | Iosevka             | 400, 500      | Google Fonts / CDN |

**Selection rationale**:

- Bricolage Grotesque: wide grotesque with mechanical personality; optically strong at large scales; not used by any significant developer tool brand.
- Schibsted Grotesk: humanist grotesque with slightly irregular terminals — reads as hand-engineered, not system-neutral; handles long documentation prose without fatigue.
- Iosevka: type designer's choice for monospace; extreme optical precision; not the VS Code default; multiple optical variants.

**Banned fonts** (training-data reflexes): IBM Plex Sans, IBM Plex Mono, Space Grotesk, Space Mono, Inter, DM Sans, JetBrains Mono, Fira Code, Instrument Sans.

### Type scale

Fluid, modular scale at ratio 1.333 (perfect fourth). All heading sizes use `clamp()`. Minimum ratio between adjacent steps: 1.25.

```css
--text-xs: clamp(0.69rem, 0.65rem + 0.2vw, 0.75rem); /* 11–12px */
--text-sm: clamp(0.81rem, 0.77rem + 0.22vw, 0.875rem); /* 13–14px */
--text-base: clamp(1rem, 0.96rem + 0.22vw, 1.0625rem); /* 16–17px */
--text-lg: clamp(1.125rem, 1.05rem + 0.38vw, 1.25rem); /* 18–20px */
--text-xl: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem); /* 20–24px */
--text-2xl: clamp(1.5rem, 1.35rem + 0.75vw, 2rem); /* 24–32px */
--text-3xl: clamp(2rem, 1.75rem + 1.25vw, 3rem); /* 32–48px */
--text-4xl: clamp(2.75rem, 2.25rem + 2.5vw, 4.5rem); /* 44–72px */
--text-5xl: clamp(3.5rem, 2.75rem + 3.75vw, 7rem); /* 56–112px */
```

### Type rules

- Body line length: 65–72ch hard cap. Documentation prose targets 68ch.
- Display (`--text-4xl` and up): letter-spacing `-0.025em` to `-0.035em`.
- Body: never track. Never set Schibsted Grotesk above weight 500.
- Mono: letter-spacing `0`. Never track monospace. Never exceed weight 500.
- Uppercase labels: `letter-spacing: 0.06em` max — only on 2–4 word short labels.
- Dark mode body: add 0.05 to `line-height` (light text reads lighter, needs air).
- Line-height: Display 1.05–1.1 | Body 1.6–1.65 | Mono 1.55.

### Type roles

| Element           | Font                | Weight | Size                                   |
| ----------------- | ------------------- | ------ | -------------------------------------- |
| Hero headline     | Bricolage Grotesque | 800    | `--text-4xl` or `--text-5xl`           |
| Section statement | Bricolage Grotesque | 700    | `--text-3xl`                           |
| Section heading   | Bricolage Grotesque | 700    | `--text-2xl`                           |
| Component title   | Schibsted Grotesk   | 500    | `--text-xl`                            |
| Body prose        | Schibsted Grotesk   | 400    | `--text-base`                          |
| UI labels         | Schibsted Grotesk   | 500    | `--text-sm`                            |
| Framework tabs    | Iosevka             | 500    | `--text-sm`                            |
| Code blocks       | Iosevka             | 400    | `--text-sm`                            |
| Token.css panel   | Iosevka             | 400    | `--text-xs`                            |
| Meta labels       | Schibsted Grotesk   | 500    | `--text-xs`, uppercase, tracked 0.06em |

---

## Spacing

Base unit: 4px (0.25rem). Deliberate rhythm — never uniform padding throughout.

### Scale

```
4px   8px   12px   16px   24px   32px   40px   48px
64px  80px  96px   128px  160px  192px  256px
```

### Rhythm rules

| Context                       | Value                       |
| ----------------------------- | --------------------------- |
| Component internal padding    | 12–16px (precision density) |
| Card padding                  | 24px                        |
| Section internal gaps         | 48–64px                     |
| Section vertical separators   | 96–128px                    |
| Hero section vertical padding | 128–160px                   |

### Custom properties (Tailwind v4 `@theme`)

```css
@theme {
  --spacing-section: clamp(6rem, 8vw, 10rem); /* 96–160px */
  --spacing-component: clamp(1.25rem, 2vw, 2rem); /* 20–32px */
  --spacing-tight: 0.75rem; /* 12px — dense UI labels */
}
```

---

## Border Radius

`--radius` (8px default) is the root token. All other radii derive from it via `calc()`. Never hardcode individual radius sizes.

```css
--radius-xs: calc(var(--radius) * 0.5); /* 4px  — tags, chips */
--radius-sm: calc(var(--radius) * 0.75); /* 6px  — inputs, selects */
--radius: 8px; /* base — buttons, cards */
--radius-lg: calc(var(--radius) * 1.5); /* 12px — modals, dialogs */
--radius-xl: calc(var(--radius) * 2); /* 16px — Hero demo card */
--radius-2xl: calc(var(--radius) * 3); /* 24px — Hero outer container */
--radius-full: 9999px; /* pills, avatars */
```

The Hero's radius slider adjusts `--radius` between 0px and 16px. All derived tokens follow automatically.

---

## Elevation & Shadows

Elevation is expressed through layered `box-shadow` stacks, not blur or opacity. Code surfaces are recessed (darker background, never lighter).

| Level | Usage                  | Shadow                            |
| ----- | ---------------------- | --------------------------------- |
| 0     | Page background        | none                              |
| 1     | Standard cards, panels | `0 1px 3px oklch(0 0 0 / 0.15)`   |
| 2     | Hero demo card         | Full 3D stack (below)             |
| 3     | Dropdowns, tooltips    | `0 8px 24px oklch(0 0 0 / 0.30)`  |
| 4     | Modals                 | `0 24px 64px oklch(0 0 0 / 0.45)` |

**Hero card 3D shadow stack (Level 2)**:

```css
box-shadow:
  0 0 0 1px oklch(var(--border) / 0.6),
  0 2px 4px oklch(0 0 0 / 0.12),
  0 8px 16px oklch(0 0 0 / 0.18),
  0 24px 48px oklch(0 0 0 / 0.24),
  inset 0 1px 0 oklch(1 0 0 / 0.06);
```

This gives the demo card genuine directional weight — it reads as a physical object on a desk, not a flat rectangle.

**Code panels**: background `oklch(var(--background))` (same as page, visually recessed) + `1px solid oklch(var(--border) / 0.7)`. Never use a lighter background for code.

---

## Motion

### Governing principle

The CSS variable changes that drive live theming have **zero transition time**. The instantaneous update is the product demonstration. Do not add `transition: color 200ms` to the demo component.

One easing function for everything:

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1); /* ease-out-expo */
```

No bounce. No elastic. No spring. No `ease-in-out`.

### Duration scale

```css
--duration-instant: 80ms; /* tab indicator slide, active state switch */
--duration-fast: 150ms; /* code panel cross-fade, button press */
--duration-base: 240ms; /* element entrance, tooltip */
--duration-deliberate: 400ms; /* section reveals, Hero entrance stagger */
--duration-slow: 600ms; /* first-paint choreography only */
```

### Motion rules

**Hero tab switch**: indicator slides at `--duration-instant`; code panel cross-fades at `--duration-fast`. Never slide code content — opacity only.

**Hero token.css panel**: text cross-fades at `--duration-fast` when tokens update. The demo component itself does NOT transition.

**Page entrance** (first load, once only): Hero headline staggers 3 lines, each `translateY(24px) opacity(0)` → natural, `--duration-deliberate`, 80ms delay between lines. Hero demo card: `scale(0.97) opacity(0)` → natural, `--duration-slow`, 200ms delay after headline.

**Scroll reveals** (documentation sections): `opacity(0) translateY(16px)` → natural, `--duration-base`, trigger at 15% in-view. No cascading stagger on repeated elements.

**Banned motion**: parallax, `height`/`width` transitions (use `grid-template-rows`), entrance animations beyond the Hero, bounce/elastic/spring curves.

**Reduced motion**: all entrance and transition animations wrap in `@media (prefers-reduced-motion: no-preference)`. The live demo controls work without motion.

---

## Components

### Framework Tab (Hero signature interaction)

- Active state: `background: oklch(var(--primary) / 0.15)`, `border: 1px solid oklch(var(--primary) / 0.4)`
- Label: `font-family: var(--font-mono)`, `font-size: var(--text-sm)` — mono signals "code-level"
- Indicator: absolutely positioned sliding `<span>`, `--duration-instant`
- Keyboard: arrow keys navigate tabs, Enter/Space activates

### Code Panel

- Surface: `oklch(var(--background))` — visually recessed
- Syntax coloring: `--primary` for keywords/imports, `--foreground-muted` for structure, `--foreground` for values
- Line numbers: `--foreground-subtle`, `var(--font-mono)`, `var(--text-xs)`
- Content transitions: opacity cross-fade only, never slide

### Theme Controls (Hero sliders + presets)

- Sliders: PolyUI Slider component; thumb uses `--primary` fill; track uses `--muted`
- Preset color swatches: 32×32px circles, `border-radius: var(--radius-full)`, active swatch gets `outline: 2px solid var(--ring)` offset 2px
- Dark/light toggle: PolyUI Switch component

### Hero Demo Card

- Renders a login form (email + password inputs, submit button, "forgot password" link)
- Uses PolyUI Card, Input, Button, Label — the site eats its own dog food
- Elevation: Level 2 shadow stack
- Border-radius: `var(--radius-xl)`
- Updates in real time when theme controls change — no transitions on the component itself

### Navigation

- PolyUI-themed; no glassmorphism
- Background: `oklch(var(--background) / 0.92)` + `backdrop-filter: blur(12px)` — purposeful blur for scroll context, not decoration
- Border-bottom: `1px solid oklch(var(--border) / 0.5)`

---

## Surface Treatments

### Background grain (dark mode only)

Noise SVG at 3–4% opacity via a fixed `::after` pseudo-element on `<body>`. Adds physical substrate credibility without depth affectation. Remove entirely in light mode.

### Border conventions

- Rule separators: `1px solid oklch(var(--border))` — never colored accent stripes
- `border-left`/`border-right` > 1px as colored accent: banned. Use background tints or nothing.

---

## Copy Voice (quick reference)

Tone: Technical, confident, honest. Modeled on Turso/Railway/Zed — not Vercel marketing.

- Second-person, present tense
- No em dashes anywhere
- No false superlatives: powerful, seamless, blazing fast, cutting-edge
- Show, don't announce: the demo proves the claim; copy only labels it
- Honest constraints are headlined, not footnoted

Key microcopy:

- Hero headline: `Same component. Four frameworks.`
- Hero sub: `One token file. Change it at runtime. No rebuild.`
- Honest edge: `Charts use each framework's best engine — tokens stay consistent.`
