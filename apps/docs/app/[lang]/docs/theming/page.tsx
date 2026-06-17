import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function ThemingPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const cBg = t(dict, "pages.theming.code.commentBackground")
  const cFg = t(dict, "pages.theming.code.commentForeground")
  const cPrimary = t(dict, "pages.theming.code.commentPrimary")
  const cAmber = t(dict, "pages.theming.code.commentAmber")
  const cBorder = t(dict, "pages.theming.code.commentBorder")
  const cRadius = t(dict, "pages.theming.code.commentRadius")
  const cBlueTheme = t(dict, "pages.theming.code.commentBlueTheme")
  const cLargerRadius = t(dict, "pages.theming.code.commentLargerRadius")
  const cLLabel = t(dict, "pages.theming.code.commentLLabel")
  const cCLabel = t(dict, "pages.theming.code.commentCLabel")
  const cHLabel = t(dict, "pages.theming.code.commentHLabel")
  const cAlpha = t(dict, "pages.theming.code.commentAlpha")
  const cUsageExample = t(dict, "pages.theming.code.commentUsageExample")

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.theming.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.theming.description")}
        </p>
      </div>

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.theming.baseTokensHeading")}
        </h2>
        <CodeBlock
          language="css"
          code={`:root {
  /* ${cBg} */
  --background:       oklch(0.16 0.008 222);
  --card:             oklch(0.19 0.006 222);

  /* ${cFg} */
  --foreground:       oklch(0.94 0.005 75);
  --foreground-muted: oklch(0.60 0.008 75);

  /* ${cPrimary} */
  --primary:          oklch(0.72 0.18 55);   /* ${cAmber} */
  --primary-foreground: oklch(0.15 0.01 55);

  /* ${cBorder} */
  --border:           oklch(0.28 0.008 222);
  --ring:             oklch(0.72 0.18 55);

  /* ${cRadius} */
  --radius:           8px;
}`}
        />
      </section>

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.theming.overrideTokensHeading")}
        </h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.theming.overrideTokensDesc")}</p>
        <CodeBlock
          language="css"
          code={`/* ${cBlueTheme} */
:root {
  --primary: oklch(0.60 0.22 260);
  --primary-foreground: oklch(0.98 0.002 260);
  --ring: oklch(0.60 0.22 260);
}

/* ${cLargerRadius} */
:root {
  --radius: 12px;
}`}
        />
      </section>

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.theming.lightThemeHeading")}
        </h2>
        <CodeBlock
          language="css"
          code={`[data-theme="light"] {
  --background:       oklch(0.97 0.005 75);
  --foreground:       oklch(0.18 0.008 222);
  --primary:          oklch(0.48 0.20 55);
  --primary-foreground: oklch(0.98 0.002 75);
  --border:           oklch(0.88 0.005 220);
}`}
        />
        <p className="font-body text-xs text-foreground-subtle mt-3">{t(dict, "pages.theming.lightThemeNote")}</p>
      </section>

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "pages.theming.oklchHeading")}</h2>
        <p className="font-body text-sm text-foreground-muted leading-relaxed mb-4">
          {t(dict, "pages.theming.oklchDesc")}
        </p>
        <CodeBlock
          language="css"
          code={`/* oklch(lightness chroma hue) */
--primary: oklch(0.72 0.18 55);
/*               ^L    ^C   ^H
   ${cLLabel}
   ${cCLabel}
   ${cHLabel}
*/

/* ${cAlpha} */
background: oklch(from var(--primary) l c h / 0.1);`}
        />
      </section>

      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.theming.motionTokensHeading")}
        </h2>
        <CodeBlock
          language="css"
          code={`:root {
  --ease-out:            cubic-bezier(0.16, 1, 0.3, 1);
  --duration-instant:    80ms;
  --duration-fast:       150ms;
  --duration-base:       240ms;
  --duration-deliberate: 400ms;
  --duration-slow:       600ms;
}

/* ${cUsageExample} */
.btn {
  transition: background var(--duration-fast) var(--ease-out);
}`}
        />
      </section>
    </div>
  )
}
