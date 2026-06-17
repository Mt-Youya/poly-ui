import type { Dictionary } from "@/lib/i18n"

/* ── ② Architecture：三层架构说明 ─────────────────────────────────
   Layer 1: token.css — CSS 自定义属性
   Layer 2: @polyui/core — variants + cn
   Layer 3: Framework adapters — React / Vue / Svelte / Solid
────────────────────────────────────────────────────────────── */

interface Layer {
  badge: string
  heading: string
  desc: string
  code: string
  isPrimary?: boolean
}

export function ArchitectureSection({ dict }: { dict: Dictionary }) {
  const layers: Layer[] = [
    {
      badge: dict.architecture.layer1badge,
      heading: dict.architecture.layer1heading,
      desc: dict.architecture.layer1desc,
      code: `:root {\n  --primary: oklch(0.72 0.18 55);\n  --radius:  8px;\n}`,
    },
    {
      badge: dict.architecture.layer2badge,
      heading: dict.architecture.layer2heading,
      desc: dict.architecture.layer2desc,
      code: `export const buttonVariants = tv({\n  base: "inline-flex items-center…",\n  variants: { variant: { default: "bg-primary…" } },\n})`,
    },
    {
      badge: dict.architecture.layer3badge,
      heading: dict.architecture.layer3heading,
      desc: dict.architecture.layer3desc,
      code: `import { Button } from "@polyui/react"\n// @polyui/vue · @polyui/svelte · @polyui/solid`,
      isPrimary: true,
    },
  ]

  return (
    <section id="architecture" className="section px-6 md:px-10" aria-labelledby="architecture-heading">
      <p className="font-mono text-xs text-foreground-subtle tracking-[0.06em] uppercase mb-3">
        {dict.architecture.eyebrow}
      </p>
      <h2 id="architecture-heading" className="font-display font-bold text-3xl tracking-[-0.02em] text-foreground mb-3">
        {dict.architecture.heading}
      </h2>
      <p className="prose-width mb-12 font-body text-lg text-foreground-muted leading-relaxed">
        {dict.architecture.sub}
      </p>

      {/* Three-layer stack */}
      <div className="flex flex-col gap-3 max-w-2xl">
        {layers.map((layer, i) => (
          <div
            key={i}
            className="rounded-xl overflow-hidden"
            style={{
              background: layer.isPrimary ? `oklch(from var(--primary) l c h / 0.05)` : `var(--card)`,
              border: layer.isPrimary ? `1px solid oklch(from var(--primary) l c h / 0.25)` : `1px solid var(--border)`,
            }}
          >
            {/* Card header */}
            <div
              className="px-5 py-4"
              style={{
                borderBottom: layer.isPrimary
                  ? `1px solid oklch(from var(--primary) l c h / 0.15)`
                  : `1px solid oklch(from var(--border) l c h / 0.6)`,
              }}
            >
              {/* Badge */}
              <span
                className="inline-block font-mono text-xs rounded-full mb-3 py-[0.15rem] px-[0.65rem]"
                style={{
                  color: layer.isPrimary ? `var(--primary)` : `var(--foreground-muted)`,
                  background: layer.isPrimary ? `oklch(from var(--primary) l c h / 0.1)` : `var(--muted)`,
                  border: layer.isPrimary
                    ? `1px solid oklch(from var(--primary) l c h / 0.3)`
                    : `1px solid var(--border)`,
                }}
              >
                {layer.badge}
              </span>

              {/* Layer heading */}
              <h3 className="font-display font-bold text-base text-foreground mb-[0.4rem]">{layer.heading}</h3>

              {/* Layer description */}
              <p className="font-body text-sm text-foreground-muted leading-[1.55]">{layer.desc}</p>
            </div>

            {/* Code snippet */}
            <pre
              className="font-mono text-xs text-foreground-muted m-0 px-5 py-4 leading-[1.7]"
              style={{
                background: layer.isPrimary ? `oklch(from var(--primary) l c h / 0.03)` : `var(--background)`,
              }}
            >
              <code>{layer.code}</code>
            </pre>
          </div>
        ))}
      </div>

      {/* Footnote */}
      <p className="font-body text-sm text-foreground-subtle max-w-[42rem] mt-6">{dict.architecture.footnote}</p>
    </section>
  )
}
