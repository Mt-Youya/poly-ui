import { type Lang } from "@/lib/i18n"
import { CodeBlock } from "@/components/docs/CodeBlock"
import { FrameworkCode } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { dialogDemos } from "@/demos/dialog"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function DialogPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const openDialogLabel = t(dict, "common.openDialog")
  const cancelLabel = t(dict, "common.cancel")
  const deleteLabel = t(dict, "common.delete")
  const confirmDeleteLabel = t(dict, "pages.dialog.example.confirmDelete")
  const deleteWarningLabel = t(dict, "pages.dialog.example.deleteWarning")
  const irreversibleLabel = t(dict, "pages.dialog.example.irreversible")
  const openLabel = t(dict, "pages.dialog.example.open")

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.overlay")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          {t(dict, "pages.dialog.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">{t(dict, "pages.dialog.description")}</p>
      </div>

      {/* Install */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add dialog -c packages/react" />
      </section>

      {/* Usage */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.usage")}</h2>
        <FrameworkCode
          codes={{
            React: `import {
  Dialog, DialogContent, DialogHeader,
  DialogTitle, DialogDescription, DialogFooter
} from "@polyui/react/dialog"
import { Button } from "@polyui/react/button"

export function DeleteConfirm() {
  return (
    <Dialog>
      <Button>${openDialogLabel}</Button>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>${confirmDeleteLabel}</DialogTitle>
          <DialogDescription>
            ${deleteWarningLabel}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline">${cancelLabel}</Button>
          <Button variant="destructive">${deleteLabel}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}`,
            Vue: `<script setup>
import { Dialog, DialogContent, DialogHeader,
         DialogTitle, DialogDescription } from "@polyui/vue/dialog"
import { ref } from "vue"
const open = ref(false)
</script>

<template>
  <button @click="open = true">${openLabel}</button>
  <Dialog v-model:open="open">
    <DialogContent>
      <DialogHeader>
        <DialogTitle>${confirmDeleteLabel}</DialogTitle>
        <DialogDescription>${irreversibleLabel}</DialogDescription>
      </DialogHeader>
    </DialogContent>
  </Dialog>
</template>`,
            Svelte: `<script lang="ts">
  import { Dialog, DialogContent, DialogTitle } from "@polyui/svelte/dialog"
  let open = $state(false)
</script>

<button onclick={() => open = true}>${openLabel}</button>
<Dialog bind:open>
  <DialogContent>
    <DialogTitle>${confirmDeleteLabel}</DialogTitle>
  </DialogContent>
</Dialog>`,
            Solid: `import { createSignal } from "solid-js"
import { Dialog, DialogContent, DialogTitle } from "@polyui/solid/dialog"

export function DeleteConfirm() {
  const [open, setOpen] = createSignal(false)
  return (
    <>
      <button onClick={() => setOpen(true)}>${openLabel}</button>
      <Dialog open={open()} onOpenChange={setOpen}>
        <DialogContent>
          <DialogTitle>${confirmDeleteLabel}</DialogTitle>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
          }}
        />
      </section>

      {/* Controlled */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.controlled")}</h2>
        <p className="font-body text-sm text-foreground-muted mb-4">{t(dict, "pages.dialog.controlledDesc")}</p>
        <CodeBlock
          language="tsx"
          code={`const [open, setOpen] = useState(false)

<Dialog open={open} onOpenChange={setOpen}>
  <Button onClick={() => setOpen(true)}>
    ${openLabel}
  </Button>
  <DialogContent>
    {/* ... */}
  </DialogContent>
</Dialog>`}
        />
      </section>

      {dialogDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section>
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">Dialog</h3>
        <PropsTable
          props={[
            { name: "open", type: "boolean", description: t(dict, "pages.dialog.props.open") },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: t(dict, "pages.dialog.props.onOpenChange"),
            },
            {
              name: "defaultOpen",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.dialog.props.defaultOpen"),
            },
            {
              name: "modal",
              type: "boolean",
              default: "true",
              description: t(dict, "pages.dialog.props.modal"),
            },
          ]}
        />

        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">DialogContent</h3>
        <PropsTable
          props={[
            { name: "className", type: "string", description: t(dict, "pages.dialog.props.className") },
            {
              name: "showCloseButton",
              type: "boolean",
              default: "true",
              description: t(dict, "pages.dialog.props.showCloseButton"),
            },
            {
              name: "onEscapeKeyDown",
              type: "(e: KeyboardEvent) => void",
              description: t(dict, "pages.dialog.props.onEscapeKeyDown"),
            },
            {
              name: "onPointerDownOutside",
              type: "(e: PointerEvent) => void",
              description: t(dict, "pages.dialog.props.onPointerDownOutside"),
            },
          ]}
        />
      </section>
    </div>
  )
}
