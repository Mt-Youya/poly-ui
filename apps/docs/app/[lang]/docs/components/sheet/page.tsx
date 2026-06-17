import { type Lang } from "@/lib/i18n"
import { CodeBlock, FrameworkCode } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { sheetDemos } from "@/demos/sheet"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function SheetPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const openDrawer = t(dict, "pages.sheet.example.openDrawer")
  const editProfile = t(dict, "pages.sheet.example.editProfile")
  const makeChanges = t(dict, "pages.sheet.example.makeChanges")
  const save = t(dict, "common.save")
  const formContent = t(dict, "pages.sheet.example.formContent")

  return (
    <div className="space-y-10">
      <div>
        <p className="font-mono text-xs text-primary tracking-widest uppercase mb-3">{t(dict, "categories.overlay")}</p>
        <h1 className="font-display font-bold text-4xl text-foreground tracking-tight mb-3">
          Sheet {t(dict, "pages.sheet.title")}
        </h1>
        <p className="font-body text-lg text-foreground-muted leading-relaxed">{t(dict, "pages.sheet.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="pnpm dlx shadcn@latest add sheet -c packages/react" />
      </section>

      {/* Usage */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">{t(dict, "sections.usage")}</h2>
        <FrameworkCode
          codes={{
            React: `import {
  Sheet, SheetTrigger, SheetContent,
  SheetHeader, SheetTitle, SheetDescription,
  SheetFooter, SheetClose,
} from "@polyui/react/sheet"
import { Button } from "@polyui/react/button"

export function SheetExample() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">${openDrawer}</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>${editProfile}</SheetTitle>
          <SheetDescription>
            ${makeChanges}
          </SheetDescription>
        </SheetHeader>
        <div className="py-4">
          {/* ${formContent} */}
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button>${save}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`,
            Vue: `<script setup lang="ts">
import {
  Sheet, SheetTrigger, SheetContent,
  SheetHeader, SheetTitle, SheetDescription,
  SheetFooter, SheetClose,
} from "@polyui/vue/sheet"
import { Button } from "@polyui/vue/button"
</script>

<template>
  <Sheet>
    <SheetTrigger as-child>
      <Button variant="outline">${openDrawer}</Button>
    </SheetTrigger>
    <SheetContent side="right">
      <SheetHeader>
        <SheetTitle>${editProfile}</SheetTitle>
        <SheetDescription>
          ${makeChanges}
        </SheetDescription>
      </SheetHeader>
      <div class="py-4">
        <!-- ${formContent} -->
      </div>
      <SheetFooter>
        <SheetClose as-child>
          <Button>${save}</Button>
        </SheetClose>
      </SheetFooter>
    </SheetContent>
  </Sheet>
</template>`,
            Svelte: `<script lang="ts">
  import {
    Sheet, SheetTrigger, SheetContent,
    SheetHeader, SheetTitle, SheetDescription,
    SheetFooter, SheetClose,
  } from "@polyui/svelte/sheet"
  import { Button } from "@polyui/svelte/button"
</script>

<Sheet>
  <SheetTrigger asChild>
    <Button variant="outline">${openDrawer}</Button>
  </SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>${editProfile}</SheetTitle>
      <SheetDescription>
        ${makeChanges}
      </SheetDescription>
    </SheetHeader>
    <div class="py-4">
      <!-- ${formContent} -->
    </div>
    <SheetFooter>
      <SheetClose asChild>
        <Button>${save}</Button>
      </SheetClose>
    </SheetFooter>
  </SheetContent>
</Sheet>`,
            Solid: `import {
  Sheet, SheetTrigger, SheetContent,
  SheetHeader, SheetTitle, SheetDescription,
  SheetFooter, SheetClose,
} from "@polyui/solid/sheet"
import { Button } from "@polyui/solid/button"

export function SheetExample() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">${openDrawer}</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>${editProfile}</SheetTitle>
          <SheetDescription>
            ${makeChanges}
          </SheetDescription>
        </SheetHeader>
        <div class="py-4">
          {/* ${formContent} */}
        </div>
        <SheetFooter>
          <SheetClose asChild>
            <Button>${save}</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`,
          }}
        />
      </section>

      {sheetDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="font-display font-bold text-xl text-foreground mb-3">Props</h2>
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mb-2">SheetContent</h3>
        <PropsTable
          props={[
            {
              name: "side",
              type: '"top" | "right" | "bottom" | "left"',
              default: '"right"',
              description: t(dict, "pages.sheet.props.side"),
            },
            {
              name: "showCloseButton",
              type: "boolean",
              default: "true",
              description: t(dict, "pages.sheet.props.showCloseButton"),
            },
            {
              name: "className",
              type: "string",
              description: t(dict, "pages.sheet.props.className"),
            },
          ]}
        />
        <h3 className="font-mono text-xs text-foreground-subtle uppercase tracking-widest mt-6 mb-2">Sheet (Root)</h3>
        <PropsTable
          props={[
            {
              name: "open",
              type: "boolean",
              description: t(dict, "pages.sheet.props.open"),
            },
            {
              name: "onOpenChange",
              type: "(open: boolean) => void",
              description: t(dict, "pages.sheet.props.onOpenChange"),
            },
            {
              name: "defaultOpen",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.sheet.props.defaultOpen"),
            },
          ]}
        />
      </section>
    </div>
  )
}
