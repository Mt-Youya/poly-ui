# PolyUI Design System — MASTER

> This document governs all visual decisions for the PolyUI marketing site and documentation.
> Every downstream file (components, tokens, pages) reads here first.
> Last updated: 2026-06-15

---

## 0. Design Premise

**The site is the proof.** PolyUI's claim is that one design system works across four frameworks
and one token file controls everything at runtime. The site must _be_ that claim — themeable,
token-driven, framework-agnostic in appearance, and visually precise enough that an engineer
stops and says "they actually mean it."

**Physical object reference**: A Roland synthesizer service manual redesigned by someone who
grew up on Figma. Precision-instrument documentation that is also genuinely beautiful. Every
measurement deliberate. Nothing decorative for its own sake.

**Anti-references** (do not approach):

- VS Code dark theme aesthetic (too familiar, zero surprise)
- Vercel-minimal (pure black + white mono, editorial restraint) — already saturated
- Acid-neon terminal (glow effects, scanlines) — costuming
- Rounded-card SaaS grids (icon + heading + body, repeated) — the exact pattern PolyUI replaces
- Editorial-serif (display italic + tracked uppercase labels) — second-order reflex for "elevated dev tool"

**Color strategy**: Committed. The default amber-copper accent carries ~35% of the hero surface.
Not beige neutrals around the edges — commit to the mood.

---

## 1. Style Family

### Primary: Precision Instrument

Structured grid. Strong typographic hierarchy. Optical depth through shadow choreography
(not glassmorphism). Moments of 3D material credibility — components that look like they
have physical weight. Grain texture on backgrounds at 3–4% opacity.

Visual grammar:

- Rule lines as semantic separators (1px, `--border` token), not decorative chrome
- Component elevation expressed through layered `box-shadow` values, not blur
- Code surfaces recessed (lower `z` appearance) relative to interactive UI
- Framework tabs behave like physical selector switches — pressed state has genuine depth

The 3D/hyperrealism instruction lives in the **Hero card specifically**: the login card
demonstration component should render with directional ambient light — a subtle top-left
highlight and bottom-right shadow that makes it read as a physical card on a desk, not a
flat rectangle. Implement via a composed `box-shadow` stack:

```css
/* Hero card 3D shadow stack — applied to .demo-card */
box-shadow:
  0 0 0 1px oklch(var(--border) / 0.6),
  0 2px 4px oklch(0 0 0 / 0.12),
  0 8px 16px oklch(0 0 0 / 0.18),
  0 24px 48px oklch(0 0 0 / 0.24),
  inset 0 1px 0 oklch(1 0 0 / 0.06); /* top-left ambient highlight */
```

### Alternate: Taut Utility

Fallback if Precision Instrument reads too heavy on mobile or in documentation prose sections.
Same token system, same fonts. Difference: no grain, reduced shadow depth, tighter spacing
rhythm. Use for dense reference pages (API docs, component props tables). Never mix both styles
on the same viewport fold — they should not fight.

---

## 2. Typography

### Font Selection Process (documented per brand.md requirements)

**Three brand-voice words**: precise · inhabitable · unexpected

**Physical object**: The printed manual for a vintage Roland synthesizer — clean extended grotesque
at headlines, sturdy reading body, monospace that looks like it was designed for oscilloscope
readouts.

**Reflex fonts rejected**: IBM Plex Sans, Space Grotesk, Inter, DM Sans, Space Mono — all on
the ban list or first-order category reflexes.

### Chosen Trio

| Role        | Family              | Source       | Reason                                                                                                                                                                                                                       |
| ----------- | ------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Display** | Bricolage Grotesque | Google Fonts | Wide grotesque with mechanical personality; optically strong at 60–120px; irregular enough to be memorable; no one else in dev-tool space is using it as their display voice                                                 |
| **Body**    | Schibsted Grotesk   | Google Fonts | Humanist grotesque with slightly irregular terminals — reads as engineered-by-hand, not system-neutral; handles long documentation prose without fatigue; not on any reject list; almost no dev tool sites use it            |
| **Mono**    | Iosevka             | GitHub / CDN | The type designer's choice for monospace; extreme precision in letter spacing; multiple variants (Term, SS04, etc.); real technical credibility without being "VS Code default"; different from JetBrains Mono and Fira Code |

### Scale

Fluid with `clamp()`. Ratio: **1.333** (perfect fourth). Minimum ratio between adjacent steps: 1.25.

```css
/* Typography scale — fluid, 4-framework consistent */
--text-xs: clamp(0.69rem, 0.65rem + 0.2vw, 0.75rem); /* 11–12px  label, tag */
--text-sm: clamp(0.81rem, 0.77rem + 0.22vw, 0.875rem); /* 13–14px  caption, meta */
--text-base: clamp(1rem, 0.96rem + 0.22vw, 1.0625rem); /* 16–17px  body */
--text-lg: clamp(1.125rem, 1.05rem + 0.38vw, 1.25rem); /* 18–20px  lead, subhead */
--text-xl: clamp(1.25rem, 1.15rem + 0.5vw, 1.5rem); /* 20–24px  card title */
--text-2xl: clamp(1.5rem, 1.35rem + 0.75vw, 2rem); /* 24–32px  section head */
--text-3xl: clamp(2rem, 1.75rem + 1.25vw, 3rem); /* 32–48px  hero sub */
--text-4xl: clamp(2.75rem, 2.25rem + 2.5vw, 4.5rem); /* 44–72px  hero display */
--text-5xl: clamp(3.5rem, 2.75rem + 3.75vw, 7rem); /* 56–112px section statement */
```

### Type Roles

| Role             | Family              | Weight  | Usage                                                        |
| ---------------- | ------------------- | ------- | ------------------------------------------------------------ |
| `--font-display` | Bricolage Grotesque | 700–800 | Hero headlines, section statements, tab labels at large size |
| `--font-body`    | Schibsted Grotesk   | 400–600 | All prose, UI labels, component descriptions                 |
| `--font-mono`    | Iosevka             | 400–500 | Code blocks, CLI snippets, token.css panel, prop names       |

**Weight contract**: Bricolage at sub-500 looks weak — use 600 minimum. Schibsted at 700+ looks
forced — use 500 maximum for body. Never set mono heavier than 500.

**Line-height**:

- Display: 1.05–1.1 (tight, intentional, not airy)
- Body: 1.6–1.65 (documentation-appropriate)
- Mono: 1.55 (code blocks need air between lines)
- Dark-mode body: add 0.05 to line-height (light text reads lighter)

**Letter-spacing**:

- Display at `--text-4xl` and up: `-0.025em` to `-0.035em` (optically tighten at large scale)
- Uppercase labels: `0.06em` max — only on 2–4 word labels, never body
- Mono: `0` — never track monospace

**Body line length**: 65–72ch hard cap. Documentation prose hits 68ch target.

---

## 3. Color Expression Layer

> **Hard constraint**: All color operates through PolyUI's oklch CSS custom properties.
> This section defines the DEFAULT VALUES for those tokens — not a parallel color system.
> The Hero's live theme controls override these at runtime.

### Default Token Values (Dark Mode — site baseline)

```css
:root {
  /* Background */
  --background: 16% 0.008 222; /* deep chromatic graphite — not pure black */
  --card: 19% 0.006 222; /* cards lift slightly */
  --card-elevated: 22% 0.006 222; /* second-level card (hero demo card) */

  /* Foreground */
  --foreground: 94% 0.005 75; /* warm white — slight amber tint, never pure */
  --foreground-muted: 60% 0.008 75;
  --foreground-subtle: 38% 0.006 75;

  /* Primary accent — amber-copper */
  --primary: 72% 0.18 55; /* the default hue: 55° = amber-copper */
  --primary-foreground: 15% 0.01 55; /* dark text on primary */

  /* Secondary */
  --secondary: 24% 0.007 222;
  --secondary-foreground: 80% 0.005 75;

  /* Muted */
  --muted: 21% 0.006 222;
  --muted-foreground: 52% 0.008 220;

  /* Accent (interactive highlight, hover states) */
  --accent: 26% 0.01 222;
  --accent-foreground: 94% 0.005 75;

  /* Borders */
  --border: 28% 0.008 222;
  --input: 28% 0.008 222;
  --ring: 72% 0.18 55; /* focus ring = primary */

  /* Radius default */
  --radius: 8px;

  /* Destructive */
  --destructive: 52% 0.22 22;
  --destructive-foreground: 96% 0.005 75;

  /* Counter-accent — near-complementary to amber (hue ~265°) */
  /* Use sparingly: "compare" highlights, diff markers, optional info states */
  --counter-accent: 58% 0.22 265; /* indigo-violet */
  --counter-accent-foreground: 96% 0.005 75;
}
```

### Light Mode Token Values

```css
:root[data-theme="light"] {
  --background: 97% 0.005 75;
  --card: 100% 0 0; /* true white cards on warm-white bg */
  --card-elevated: 100% 0 0;

  --foreground: 18% 0.008 222;
  --foreground-muted: 42% 0.008 222;
  --foreground-subtle: 62% 0.006 222;

  --primary: 48% 0.2 55; /* amber-copper darkens in light mode */
  --primary-foreground: 98% 0.002 75;

  --secondary: 92% 0.005 75;
  --secondary-foreground: 28% 0.008 222;

  --muted: 94% 0.004 75;
  --muted-foreground: 55% 0.01 220;

  --accent: 91% 0.005 75;
  --accent-foreground: 18% 0.008 222;

  --border: 88% 0.005 220;
  --input: 88% 0.005 220;
  --ring: 48% 0.2 55;
}
```

### Why Amber-Copper (hue 55°)

1. **Category-reflex rejection**: Developer tools default to blue (220°), purple (270°), or teal
   (185°). Amber is the exact opposite of the reflex.
2. **Precision instrument credibility**: Brass, machined copper, oscilloscope amber — all read as
   "this was built by someone who makes precision things."
3. **3D depth**: Amber against deep graphite creates genuine perceived depth. Blue on dark looks
   flat; amber on dark looks like it's emitting light.
4. **Hue sweep demo value**: The Hero's hue slider starts at 55°. Dragging it across the full
   circle shows the most dramatic range _because_ amber is far from every other developer tool
   default. Every stop looks intentional, not like a minor tweak.
5. **Trust signal**: Choosing an unexpected accent says "we thought about this." Engineers notice.

### Accent Mood: Committed

Amber-copper carries ~35% of the dark-mode hero surface. The code panel's syntax highlighting
`--primary` tokens glow amber. The framework-tab active state uses `--primary`. The hue slider
thumb is `--primary`. This is not a neutral-with-a-hint palette — the accent is present and
intentional.

---

## 4. Spacing & Radius Scale

### Spacing

Base unit: **4px (0.25rem)**. Scale uses deliberate jumps — no uniform step everywhere.

```
4   →  8   →  12   →  16   →  24   →  32   →  40   →  48
64  →  80   →  96   →  128  →  160  →  192  →  256
```

**Rhythm rules**:

- Component internal padding: 12–16px (tight, precision-instrument density)
- Card padding: 24px
- Section internal gaps: 48–64px
- Section separators (vertical): 96–128px
- Hero section vertical padding: 128–160px — the hero breathes

**Tailwind v4 custom spacing tokens** (add to `@theme`):

```css
@theme {
  --spacing-section: clamp(6rem, 8vw, 10rem); /* 96–160px */
  --spacing-component: clamp(1.25rem, 2vw, 2rem); /* 20–32px */
  --spacing-tight: 0.75rem; /* 12px — dense UI labels */
}
```

### Radius Scale

Maps directly to PolyUI's `--radius` foundation token. `--radius` is the base (default 8px).
All other radii derive from it.

```css
--radius-xs: calc(var(--radius) * 0.5); /* 4px  — tags, chips */
--radius-sm: calc(var(--radius) * 0.75); /* 6px  — inputs, selects */
--radius: 8px; /* base — buttons, cards */
--radius-lg: calc(var(--radius) * 1.5); /* 12px — modals, dialogs */
--radius-xl: calc(var(--radius) * 2); /* 16px — hero demo card */
--radius-2xl: calc(var(--radius) * 3); /* 24px — hero outer container */
--radius-full: 9999px; /* pills, avatars */
```

The Hero's radius slider adjusts `--radius` between 0px (sharp) and 16px (rounded).
All derived tokens follow automatically. Ship the `calc()` relationships — don't hardcode
individual sizes.

---

## 5. Motion Baseline

### Governing principle

The Hero interaction (tab switching, theme controls, token.css panel) is where motion earns
its keep. Everywhere else, motion should be invisible — felt, not seen.

The CSS variable changes that drive live theming have **NO transition**. That is the product
demonstration: zero-rebuild, instantaneous. Do not add `transition: color 200ms` to the demo
component. The speed IS the point.

### Easing Function

One easing function for everything:

```css
--ease-out: cubic-bezier(0.16, 1, 0.3, 1); /* ease-out-expo */
```

No bounce. No elastic. No spring. Never `ease-in-out` for UI — it reads as hesitation.

### Duration Scale

```css
--duration-instant: 80ms; /* tab indicator slide, active state switch */
--duration-fast: 150ms; /* code panel cross-fade, button press */
--duration-base: 240ms; /* page element entrance, tooltip */
--duration-deliberate: 400ms; /* section reveals, hero entrance stagger */
--duration-slow: 600ms; /* first paint choreography only */
```

### Motion Rules

**Hero interactions**:

- Framework tab switch: indicator slides (`--duration-instant`), code panel cross-fades at
  `--duration-fast`. NEVER slide code content — cross-fade opacity only.
- Theme control drag: CSS vars update at 0ms (native). The token.css panel text updates with a
  `--duration-fast` cross-fade.
- Dark/light toggle: `--duration-base` fade on `background-color` of the demo card wrapper.
  The component inside does not transition — it just changes.

**Page entrance** (first load only):

- Hero display headline: stagger 3 lines, each `translateY(24px) opacity(0)` → natural,
  `--duration-deliberate`, 80ms delay between lines.
- Hero demo card: `scale(0.97) opacity(0)` → natural, `--duration-slow`, delayed 200ms after
  headline completes.
- No other entrance animations. One orchestrated sequence; nothing else moves on scroll.

**Scroll reveals** (documentation sections):

- `opacity(0) translateY(16px)` → natural. `--duration-base`. Trigger at 15% in-view.
- No cascading stagger on card grids — too much motion, reads as template.

**Banned motion**:

- Parallax on any element (performance, vestibular, and it reads as 2019)
- `height` or `width` transitions (animate `grid-template-rows` instead)
- Entrance animations on every section (reserve for Hero only)

---

## 6. Surface Treatments

### Background Grain

A subtle noise texture at 3–4% opacity over the dark background. Applied via CSS:

```css
.grain-overlay::after {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9999;
  opacity: 0.035;
  background-image: url("data:image/svg+xml,..."); /* SVG noise filter */
  background-size: 200px 200px;
}
```

This is the single 3D/hyperrealism technique on non-hero surfaces. It adds physical substrate
credibility — the screen feels like it has grain rather than emitting pure digital light.
Remove it in light mode (grain reads as dirty on light backgrounds).

### Code Surfaces

Code panels (token.css display, framework code blocks) use a surface recessed below the
card level:

```css
background: oklch(var(--background)); /* same as page bg — feels inset */
border: 1px solid oklch(var(--border) / 0.7);
border-radius: var(--radius-sm);
```

Never use a lighter background for code — the convention is that code is raw material,
not elevated content.

### Elevation Hierarchy

| Level | Usage               | Treatment                                                    |
| ----- | ------------------- | ------------------------------------------------------------ |
| 0     | Page background     | `--background` token                                         |
| 1     | Cards, panels       | `--card` token + `box-shadow: 0 1px 3px oklch(0 0 0 / 0.15)` |
| 2     | Hero demo card      | `--card-elevated` + full 3D shadow stack (see §1)            |
| 3     | Dropdowns, tooltips | `--card` + `box-shadow: 0 8px 24px oklch(0 0 0 / 0.3)`       |
| 4     | Modals              | `--card` + `box-shadow: 0 24px 64px oklch(0 0 0 / 0.45)`     |

---

## 7. UX Copy Voice

### Tone: Technical, Confident, Honest

Modeled on: Turso docs, Railway.app, Zed editor website. NOT: Vercel marketing, Stripe
ecosystem boilerplate, Linear feature announcements.

**The voice writes like a good API**: precise, scannable, no noise. It acknowledges trade-offs
because engineers respect honesty more than polish.

### Principles

1. **Show, don't announce.** The demo proves the claim. Copy labels the claim. Never restates
   what the demo already shows.
2. **No false superlatives.** Not "powerful", not "seamless", not "blazing fast". None of these
   are measurable.
3. **Honest about scope.** The site surfaces the "honest boundaries" prominently — because an
   engineer who finds the caveat buried in a footnote will trust nothing else.
4. **Dry humor about pain points is allowed.** "Tired of maintaining four identical button
   components?" is voice. "Revolutionizing the component ecosystem" is not.
5. **Second-person, present tense.** Not "PolyUI allows developers to..." — "You write once."
6. **No em dashes.** Use commas, colons, semicolons, or periods.

### Vocabulary

| ✗ Avoid               | ✓ Use instead                |
| --------------------- | ---------------------------- |
| powerful / robust     | specific capability claim    |
| seamlessly integrates | works with X                 |
| ecosystem             | framework, library, tool     |
| leverage              | use                          |
| out-of-the-box        | included, built-in           |
| blazing fast          | specific measurement or omit |
| modern / cutting-edge | omit entirely                |
| exciting to announce  | omit entirely                |

### Microcopy Templates

```
Hero headline:    Same component. Four frameworks.
Hero sub:         One token file. Change it at runtime. No rebuild.
Tab label hint:   [Switch the tab. The code changes. The component doesn't.]
Honest edge note: "Charts use each framework's best engine — tokens stay consistent."
CTA primary:      Get started
CTA secondary:    Browse components
CLI block label:  Add to your project
```

### Section Voice Examples

```
Features section:
  Not: "PolyUI brings powerful cross-framework consistency to your design system."
  Yes: "Same props. Same styles. Same behavior. React, Vue, Svelte, Solid."

Theming section:
  Not: "Our flexible theming system gives you complete control."
  Yes: "Override one file. Everything updates. No build step."

Honest section (trust-building):
  Not: "PolyUI supports all component types across all frameworks."
  Yes: "Logic is per-framework — we just make that layer as thin as possible.
        Charts use the best engine per framework; tokens and visuals stay in sync."
```

---

## 8. Component Expression Guidelines

### On PolyUI vs shadcn

All components on this site render through PolyUI (Base UI foundation). The site is the
proof of concept — using vanilla shadcn here would be a contradiction.

When implementing components:

- Import from `@polyui/*`, not `@/components/ui/*`
- The Hero demo card IS a PolyUI Card component — it self-documents
- Form controls in the theme panel are PolyUI Slider, PolyUI Switch, PolyUI Select

### Framework Tab Component

The framework selector (React / Vue / Svelte / Solid) is the signature interaction. Implement
as a PolyUI Tabs component with:

- Active tab: `background: oklch(var(--primary) / 0.15)`, `border: 1px solid oklch(var(--primary) / 0.4)`
- Tab label: `font-family: var(--font-mono)`, `font-size: var(--text-sm)` — mono signals "this is code-level"
- Indicator: sliding underline (absolute positioned `<span>`), `--duration-instant` ease

### Code Panel

The code panel (right side of Hero) is:

- Surface: `oklch(var(--background))` — recessed
- Syntax tokens: `--primary` for imports/keywords, `--foreground-muted` for structure, `--foreground` for values
- No copy button animation — copying code should feel instantaneous and obvious
- Line numbers: `--foreground-subtle`, `font-family: var(--font-mono)`, `font-size: var(--text-xs)`

---

## 9. Implementation Checklist

Before shipping any page:

- [ ] All colors use `oklch(var(--token))` — no hex, no rgb(), no hsl()
- [ ] Fonts loaded via `next/font` with `font-display: swap`
- [ ] Body line length capped at 72ch in prose sections
- [ ] No `border-left` accent stripes on any card
- [ ] No gradient text anywhere on the page
- [ ] Code content cross-fades — never slides
- [ ] CSS variable changes have no transition on the demo component
- [ ] Hero card uses full 3D shadow stack (§1), not `box-shadow: 0 2px 8px rgba(0,0,0,0.1)`
- [ ] `--radius` and all derived tokens are `calc()` relationships, not hardcoded values
- [ ] Site itself is themeable (the live theme controls affect the site chrome too, not just the demo)
- [ ] Honest boundaries section exists and is not buried
- [ ] Hero demo has a visible affordance that tabs are interactive (not just static labels)
- [ ] `noscript` fallback exists for Hero demo (static code panel, no tab switching)

---

## 10. File Conventions

```
design-system/
  MASTER.md           ← this file
  tokens/
    base.css          ← default dark-mode token values (§3)
    light.css         ← light-mode token overrides (§3)
    typography.css    ← font-face declarations, type scale vars (§2)
    motion.css        ← duration + easing vars (§5)
    spacing.css       ← spacing + radius vars (§4)
  fonts/
    bricolage-grotesque.css   ← @font-face or next/font config
    schibsted-grotesk.css
    iosevka.css
  reference/
    polyui-token-demo.html    ← seed asset (existing, do not overwrite)
```

All token files are imported once, at the root layout. The PolyUI theme context wraps the
entire app at `app/layout.tsx`. Theme overrides (hue, radius, dark/light) update CSS vars
on `:root` — no component tree re-renders.
