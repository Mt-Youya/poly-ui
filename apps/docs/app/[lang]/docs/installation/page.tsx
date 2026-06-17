import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function InstallationPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  // ── Installation code snippets（静态内容，不属于 demo 文件）──────
  const codeReactInstall = "pnpm add @polyui/react @polyui/core @base-ui/react"
  const codeReactTailwind = `/* app/globals.css */
@import "tailwindcss";
@import "@polyui/tokens/tokens.css";
@import "@polyui/tailwind/preset.css";`
  const codeReactCli = "pnpm dlx shadcn@latest add button -c packages/react"
  const codeReactUsage = `import { Button } from "@polyui/react/button"

export default function App() {
  return <Button variant="default">Hello PolyUI</Button>
}`

  const codeVueInstall = "pnpm add @polyui/vue @polyui/core reka-ui"
  const codeVueUsage = `<script setup>
import { Button } from "@polyui/vue/button"
</script>

<template>
  <Button variant="default">Hello PolyUI</Button>
</template>`

  const codeSvelteInstall = "pnpm add @polyui/svelte @polyui/core bits-ui"
  const codeSvelteUsage = `<script lang="ts">
  import { Button } from "@polyui/svelte/button"
</script>

<Button variant="default">Hello PolyUI</Button>`

  const codeSolidInstall = "pnpm add @polyui/solid @polyui/core @kobalte/core"
  const codeSolidUsage = `import { Button } from "@polyui/solid/button"

export default function App() {
  return <Button variant="default">Hello PolyUI</Button>
}`

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "sections.installation")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">
          {t(dict, "pages.installation.description")}
        </p>
      </div>

      {/* Requirements */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.installation.requirements")}
        </h2>
        <ul className="space-y-2 font-body text-sm text-foreground-muted">
          <li>• Node.js 18+</li>
          <li>• Tailwind CSS v4</li>
          <li>• React 18+ / Vue 3.4+ / Svelte 5+ / SolidJS 1.8+</li>
        </ul>
      </section>

      {/* React */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">React</h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.installation.reactDesc")}</p>

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "pages.installation.reactInstall")}
        </h3>
        <CodeBlock language="bash" code={codeReactInstall} />

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">
          {t(dict, "pages.installation.reactTailwind")}
        </h3>
        <CodeBlock language="css" code={codeReactTailwind} />

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">
          {t(dict, "pages.installation.reactCli")}
        </h3>
        <CodeBlock language="bash" code={codeReactCli} />

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">
          {t(dict, "pages.installation.reactUsage")}
        </h3>
        <CodeBlock language="tsx" code={codeReactUsage} />
      </section>

      {/* Vue */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">Vue</h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.installation.vueDesc")}</p>
        <CodeBlock language="bash" code={codeVueInstall} />
        <div className="mt-4">
          <CodeBlock language="vue" code={codeVueUsage} />
        </div>
      </section>

      {/* Svelte */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">Svelte</h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.installation.svelteDesc")}</p>
        <CodeBlock language="bash" code={codeSvelteInstall} />
        <div className="mt-4">
          <CodeBlock language="svelte" code={codeSvelteUsage} />
        </div>
      </section>

      {/* Solid */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-1">Solid</h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.installation.solidDesc")}</p>
        <CodeBlock language="bash" code={codeSolidInstall} />
        <div className="mt-4">
          <CodeBlock language="tsx" code={codeSolidUsage} />
        </div>
      </section>

      {/* Next steps */}
      <section className="pt-6 border-t border-border">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">
          {t(dict, "pages.installation.nextSteps")}
        </h2>
        <p className="font-body text-sm text-foreground-muted">{t(dict, "pages.installation.nextStepsDesc")}</p>
      </section>
    </div>
  )
}
