import type { Dictionary } from "@/lib/i18n"

/* ── Gallery Section ──────────────────────────────────────────────
   Displays the full component catalogue grouped into:
   Group 1: Primitives
   Group 2: Composite components
   Group 3: Advanced (engine-agnostic)
   Group 4: Visual parity components
────────────────────────────────────────────────────────────────── */

const PRIMITIVES = [
  "Button",
  "Input",
  "Label",
  "Badge",
  "Card",
  "Checkbox",
  "Radio",
  "Switch",
  "Select",
  "Textarea",
  "Separator",
  "Avatar",
  "Tooltip",
  "Progress",
  "Slider",
  "Skeleton",
]

const COMPOSITES = [
  "Dialog",
  "Dropdown Menu",
  "Popover",
  "Sheet",
  "Tabs",
  "Accordion",
  "Alert",
  "Alert Dialog",
  "Command",
  "Context Menu",
  "Hover Card",
  "Menubar",
  "Navigation Menu",
  "Scroll Area",
  "Toggle",
  "Toggle Group",
  "Table (basic)",
]

export function GallerySection({ dict }: { dict: Dictionary }) {
  return (
    <section id="gallery" className="section px-6 md:px-10" aria-labelledby="gallery-heading">
      {/* Eyebrow */}
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">
        {dict.gallery.eyebrow}
      </p>

      {/* Heading */}
      <h2 id="gallery-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.gallery.heading}
      </h2>

      {/* Subtitle */}
      <p className="prose-width mb-12 font-body text-lg text-foreground-muted leading-relaxed">{dict.gallery.sub}</p>

      <div className="flex flex-col gap-10 max-w-4xl">
        {/* ── Group 1: Primitives ───────────────────────────────── */}
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-3">{dict.gallery.group1}</h3>
          <div className="flex flex-wrap gap-2">
            {PRIMITIVES.map((name) => (
              <span
                key={name}
                className="font-body text-sm text-foreground-muted bg-muted rounded-xs border border-border py-1 px-3"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* ── Group 2: Composite components ─────────────────────── */}
        <div>
          <h3 className="font-display font-bold text-lg text-foreground mb-3">{dict.gallery.group2}</h3>
          <div className="flex flex-wrap gap-2">
            {COMPOSITES.map((name) => (
              <span
                key={name}
                className="font-body text-sm text-foreground-muted bg-muted rounded-xs border border-border py-1 px-3"
              >
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* ── Group 3: Advanced ─────────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="font-display font-bold text-lg text-foreground">{dict.gallery.group3}</h3>
            <span className="font-mono text-xs text-primary bg-primary/10 rounded-full border border-primary/30 py-[0.15rem] px-[0.65rem]">
              {dict.gallery.group3badge}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {dict.gallery.advanced.map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between rounded-lg px-4 py-3 bg-card border border-border"
              >
                <div>
                  <p className="font-display font-semibold text-base text-foreground">{item.name}</p>
                  {item.note && <p className="font-body text-xs text-foreground-subtle mt-[0.1rem]">{item.note}</p>}
                </div>
                <span className="font-mono text-xs text-primary bg-primary/[0.08] rounded-xs whitespace-nowrap py-[0.15rem] px-[0.65rem]">
                  {item.engine}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Group 4: Visual parity components ─────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-3">
            <h3 className="font-display font-bold text-lg text-foreground">{dict.gallery.group4}</h3>
            <span className="font-mono text-xs text-foreground-subtle bg-muted rounded-full border border-border py-[0.15rem] px-[0.65rem]">
              {dict.gallery.group4badge}
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {dict.gallery.visualParity.map((item) => (
              <div
                key={item.name}
                className="flex items-start justify-between rounded-lg px-4 py-3 border border-border bg-card"
              >
                <div>
                  <p className="font-display font-semibold text-base text-foreground">{item.name}</p>
                  {item.note && <p className="font-body text-xs text-foreground-subtle mt-[0.1rem]">{item.note}</p>}
                </div>
                <span className="font-mono text-xs text-foreground-subtle bg-muted rounded-xs whitespace-nowrap py-[0.15rem] px-[0.65rem]">
                  {item.engine}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="font-body text-xs text-foreground-subtle mt-2">
          {dict.gallery.footerNote}{" "}
          <a href="#honest" className="text-primary">
            {dict.gallery.footerNoteLink}
          </a>
          .
        </p>
      </div>
    </section>
  )
}
