import { type Lang } from "@/lib/i18n"
import { CodeBlock, FrameworkCode } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { sonnerDemos } from "@/demos/sonner"
import { getDocsDict, t } from "@/lib/docs-i18n"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function SonnerPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const toastMessage = t(dict, "pages.sonner.example.toastMessage")
  const successMessage = t(dict, "pages.sonner.example.successMessage")
  const errorMessage = t(dict, "pages.sonner.example.errorMessage")
  const warningMessage = t(dict, "pages.sonner.example.warningMessage")
  const infoMessage = t(dict, "pages.sonner.example.infoMessage")
  const defaultLabel = t(dict, "pages.sonner.example.default")
  const successLabel = t(dict, "pages.sonner.example.success")
  const errorLabel = t(dict, "pages.sonner.example.error")
  const warningLabel = t(dict, "pages.sonner.example.warning")
  const infoLabel = t(dict, "pages.sonner.example.info")
  const promiseLoading = t(dict, "pages.sonner.promise.loading")
  const promiseSuccessTemplate = t(dict, "pages.sonner.promise.successTemplate")
  const promiseError = t(dict, "pages.sonner.promise.error")

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">
          {t(dict, "categories.feedback")}
        </p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          Sonner {t(dict, "pages.sonner.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">{t(dict, "pages.sonner.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add sonner -c packages/react" />
      </section>

      {/* Setup */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "pages.sonner.setupTitle")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.sonner.setupDescription")}</p>
        <CodeBlock
          language="tsx"
          code={`// app/layout.tsx
import { Toaster } from "@polyui/react/sonner"

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  )
}`}
        />
      </section>

      {/* Usage */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.usage")}</h2>
        <FrameworkCode
          codes={{
            React: `import { toast } from "sonner"
import { Button } from "@polyui/react/button"

export function ToastExample() {
  return (
    <div className="flex gap-2">
      <Button onClick={() => toast("${toastMessage}")}>${defaultLabel}</Button>
      <Button onClick={() => toast.success("${successMessage}")}>${successLabel}</Button>
      <Button onClick={() => toast.error("${errorMessage}")}>${errorLabel}</Button>
      <Button onClick={() => toast.warning("${warningMessage}")}>${warningLabel}</Button>
      <Button onClick={() => toast.info("${infoMessage}")}>${infoLabel}</Button>
    </div>
  )
}`,
            Vue: `<script setup lang="ts">
import { toast } from "sonner"
import { Button } from "@polyui/vue/button"
</script>

<template>
  <div class="flex gap-2">
    <Button @click="toast('${toastMessage}')">${defaultLabel}</Button>
    <Button @click="toast.success('${successMessage}')">${successLabel}</Button>
    <Button @click="toast.error('${errorMessage}')">${errorLabel}</Button>
    <Button @click="toast.warning('${warningMessage}')">${warningLabel}</Button>
    <Button @click="toast.info('${infoMessage}')">${infoLabel}</Button>
  </div>
</template>`,
            Svelte: `<script lang="ts">
  import { toast } from "sonner"
  import { Button } from "@polyui/svelte/button"
</script>

<div class="flex gap-2">
  <Button onclick={() => toast("${toastMessage}")}>${defaultLabel}</Button>
  <Button onclick={() => toast.success("${successMessage}")}>${successLabel}</Button>
  <Button onclick={() => toast.error("${errorMessage}")}>${errorLabel}</Button>
  <Button onclick={() => toast.warning("${warningMessage}")}>${warningLabel}</Button>
  <Button onclick={() => toast.info("${infoMessage}")}>${infoLabel}</Button>
</div>`,
            Solid: `import { toast } from "sonner"
import { Button } from "@polyui/solid/button"

export function ToastExample() {
  return (
    <div class="flex gap-2">
      <Button onClick={() => toast("${toastMessage}")}>${defaultLabel}</Button>
      <Button onClick={() => toast.success("${successMessage}")}>${successLabel}</Button>
      <Button onClick={() => toast.error("${errorMessage}")}>${errorLabel}</Button>
      <Button onClick={() => toast.warning("${warningMessage}")}>${warningLabel}</Button>
      <Button onClick={() => toast.info("${infoMessage}")}>${infoLabel}</Button>
    </div>
  )
}`,
          }}
        />
      </section>

      {/* Promise */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "pages.sonner.promiseTitle")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.sonner.promiseDescription")}</p>
        <CodeBlock
          language="tsx"
          code={`toast.promise(
  fetch("/api/data").then((r) => r.json()),
  {
    loading: "${promiseLoading}",
    success: (data) => \`${promiseSuccessTemplate}\${data.name}\`,
    error: "${promiseError}",
  }
)`}
        />
      </section>

      {/* Demos */}
      {sonnerDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">Toaster</h3>
        <PropsTable
          props={[
            {
              name: "position",
              type: '"top-left" | "top-center" | "top-right" | "bottom-left" | "bottom-center" | "bottom-right"',
              default: '"bottom-right"',
              description: t(dict, "pages.sonner.props.position"),
            },
            {
              name: "duration",
              type: "number",
              default: "4000",
              description: t(dict, "pages.sonner.props.duration"),
            },
            {
              name: "richColors",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.sonner.props.richColors"),
            },
            {
              name: "expand",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.sonner.props.expand"),
            },
            {
              name: "closeButton",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.sonner.props.closeButton"),
            },
          ]}
        />
      </section>
    </div>
  )
}
