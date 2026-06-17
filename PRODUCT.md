# Product

## Register

brand

## Users

**Primary**: Frontend developers and design-system engineers who work across multiple frameworks (React, Vue, Svelte, Solid) on the same product or within the same team. They have watched `shadcn-vue`, `shadcn-svelte`, and `shadcn-solid` diverge in tokens, upgrade cadence, and props contracts, and they are tired of maintaining four drift-prone component sets.

**Secondary**: Engineering leads and frontend architects evaluating whether a shared design-system foundation is feasible for a polyglot frontend team.

**Context**: Evaluating during work hours — GitHub, side tabs, a list of alternatives open. They arrive skeptical. They will close the tab in 10 seconds unless the site shows them something they have not seen before. They are not reading marketing copy; they are looking for proof.

**Job to be done**:

- Understand in seconds whether PolyUI solves the "four diverging shadcn ports" problem.
- Confirm the theming model works before committing (one token file, runtime, no rebuild).
- Find an honest answer to "what does it NOT do" — because hidden constraints surface later as bugs.

## Product Purpose

PolyUI is a cross-framework UI library built on the shadcn philosophy: design tokens and variant recipes are a single source of truth shared across React (Base UI), Vue (Reka UI), Svelte (Bits UI), and Solid (Kobalte). The same props contract, the same visual output, the same accessibility behavior — regardless of which framework renders it.

The site has one goal: convince a skeptical engineer, in under 10 seconds, that a single design system can genuinely span four frameworks and that a single CSS file can retheme everything at runtime.

Success: the engineer clicks "Get started" or pastes the init command into a terminal. Failure: they close the tab thinking "seen this before."

## Brand Personality

**Technical. Confident. Honest.**

- Technical: writes and thinks like a good API. Precise, scannable, no filler. The code examples are the copy.
- Confident: no hedging. States what PolyUI does and does not do in the same voice.
- Honest: surfaces constraints prominently because engineers who find a buried caveat will distrust everything above it.

Voice reference: Turso documentation, Railway.app, Zed editor website. Not Vercel marketing, not Linear feature announcements, not any copy that starts with "We built X because we believe..."

Tone is second-person, present tense. No em dashes. No false superlatives (powerful, seamless, blazing fast).

## Anti-references

**Visual / aesthetic**:

- Vercel-minimal: pure black + white mono, editorial restraint — oversaturated in the dev-tool space by 2026
- VS Code dark theme aesthetic: familiar to the point of invisible
- Acid neon / terminal glow / scanline aesthetics: costuming, not substance
- Rounded-card SaaS grids: icon + heading + body text, repeated — the exact pattern PolyUI's system replaces
- Editorial-magazine aesthetics: display serif italic + tracked uppercase labels — second-order reflex for "elevated dev tool"
- Hero-metric template: big number + small label + gradient accent = SaaS cliché

**Copy / UX**:

- "We're excited to introduce..." — remove entirely
- "Powerful / robust / seamless / cutting-edge" — no measurable meaning
- Features buried under marketing abstractions
- Constraints footnoted instead of headlined

**Strategic**:

- Claiming "compile once, run four frameworks" (PolyUI is NOT Mitosis)
- Over-promising on Charts and other engine-dependent advanced components

## Design Principles

1. **Practice what you preach.** The marketing site itself is built with PolyUI tokens, can be re-themed with a single CSS file override, and runs through a PolyUI component (the Hero demo card). If the site doesn't prove the claim, the claim means nothing.

2. **Show, don't announce.** The Hero demo is interactive. The skeptical engineer can drag a hue slider and watch every token update in real time before reading a word of copy. The demo proves the theming claim; the copy only labels what they already saw.

3. **Honest constraints build more trust than hiding them.** The "Known tradeoffs" section appears prominently, not in a footnote. An engineer who learns PolyUI's limits from the site will trust the library more than one who discovers them in production.

4. **One true source.** Tokens are defined once. Variant recipes are defined once. Props contracts are defined once. The adapter layer is as thin as possible. This principle governs both the library architecture and the site's information hierarchy: every section points back to one central claim.

5. **The site is the first component.** The documentation site is the first real-world PolyUI project. Every page, every interactive element, every theme-aware surface is a live demonstration of what users will build.

## Accessibility & Inclusion

- WCAG AA minimum across all interactive elements; WCAG AAA for body text contrast ratios.
- Reduced motion: all entrance animations and Hero transition effects respect `prefers-reduced-motion`. The live theme-control demo (CSS variable changes) requires no motion and works as-is.
- Dark mode: site ships dark as baseline, light mode is a first-class supported alternative — both demonstrating PolyUI's own theming capability.
- Keyboard navigation: all interactive Hero controls (framework tabs, hue slider, radius slider, theme presets) are fully keyboard accessible.
- No color-only affordances: framework tab active states use both color and a visible indicator.
- Focus rings: use `--ring` token (inherits from primary, amber-copper default) for all focusable elements.
