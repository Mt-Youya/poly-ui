import { type Lang } from "@/lib/i18n"
import { CodeBlock, FrameworkCode } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { drawerDemos } from "@/demos/drawer"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function DrawerPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  const openDrawer = t(dict, "pages.drawer.example.openDrawer")
  const editProfile = t(dict, "pages.drawer.example.editProfile")
  const makeChanges = t(dict, "pages.drawer.example.makeChanges")
  const makeChangesShort = t(dict, "pages.drawer.example.makeChangesShort")
  const saveChanges = t(dict, "pages.drawer.example.saveChanges")
  const cancelLabel = t(dict, "common.cancel")
  const saveLabel = t(dict, "common.save")
  const openRight = t(dict, "pages.drawer.example.openRight")

  return (
    <div className="space-y-10">
      {/* Header */}
      <div>
        <p className="text-xs font-medium text-foreground-subtle uppercase tracking-widest mb-2">
          {t(dict, "categories.overlay")}
        </p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.drawer.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.drawer.description")}</p>
      </div>

      {/* Installation */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add drawer" />
      </section>

      {/* Section 1: Basic Usage */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.usage")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.drawer.usageDescription")}</p>
        <FrameworkCode
          codes={{
            React: `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@polyui/react/drawer"
import { Button } from "@polyui/react/button"

export function DrawerExample() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">${openDrawer}</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>${editProfile}</DrawerTitle>
          <DrawerDescription>
            ${makeChanges}
          </DrawerDescription>
        </DrawerHeader>
        <div className="px-4 py-2">
          {/* content */}
        </div>
        <DrawerFooter>
          <Button>${saveChanges}</Button>
          <DrawerClose asChild>
            <Button variant="outline">${cancelLabel}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
            Vue: `<script setup lang="ts">
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@polyui/vue/drawer"
import { Button } from "@polyui/vue/button"
</script>

<template>
  <Drawer>
    <DrawerTrigger as-child>
      <Button variant="outline">${openDrawer}</Button>
    </DrawerTrigger>
    <DrawerContent>
      <DrawerHeader>
        <DrawerTitle>${editProfile}</DrawerTitle>
        <DrawerDescription>${makeChangesShort}</DrawerDescription>
      </DrawerHeader>
      <DrawerFooter>
        <Button>${saveLabel}</Button>
        <DrawerClose as-child>
          <Button variant="outline">${cancelLabel}</Button>
        </DrawerClose>
      </DrawerFooter>
    </DrawerContent>
  </Drawer>
</template>`,
            Svelte: `<script lang="ts">
  import {
    Drawer,
    DrawerTrigger,
    DrawerContent,
    DrawerHeader,
    DrawerTitle,
    DrawerDescription,
    DrawerFooter,
    DrawerClose,
  } from "@polyui/svelte/drawer"
  import { Button } from "@polyui/svelte/button"
</script>

<Drawer>
  <DrawerTrigger asChild>
    <Button variant="outline">${openDrawer}</Button>
  </DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>${editProfile}</DrawerTitle>
      <DrawerDescription>${makeChangesShort}</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <Button>${saveLabel}</Button>
      <DrawerClose asChild>
        <Button variant="outline">${cancelLabel}</Button>
      </DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`,
            Solid: `import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
  DrawerClose,
} from "@polyui/solid/drawer"
import { Button } from "@polyui/solid/button"

export function DrawerExample() {
  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">${openDrawer}</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>${editProfile}</DrawerTitle>
          <DrawerDescription>${makeChangesShort}</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>${saveLabel}</Button>
          <DrawerClose asChild>
            <Button variant="outline">${cancelLabel}</Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}`,
          }}
        />
      </section>

      {/* Section 2: Direction */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.drawer.directionTitle")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.drawer.directionDescription")}</p>
        <CodeBlock
          language="tsx"
          code={`<Drawer direction="right">
  <DrawerTrigger asChild>
    <Button>${openRight}</Button>
  </DrawerTrigger>
  <DrawerContent>
    {/* content */}
  </DrawerContent>
</Drawer>`}
        />
      </section>

      {drawerDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      {/* Props */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.props")}</h2>
        <PropsTable
          props={[
            {
              name: "Drawer › direction",
              type: '"bottom" | "top" | "left" | "right"',
              default: '"bottom"',
              description: t(dict, "pages.drawer.props.direction"),
            },
            {
              name: "Drawer › open",
              type: "boolean",
              default: "—",
              description: t(dict, "pages.drawer.props.open"),
            },
            {
              name: "Drawer › onOpenChange",
              type: "(open: boolean) => void",
              default: "—",
              description: t(dict, "pages.drawer.props.onOpenChange"),
            },
            {
              name: "Drawer › shouldScaleBackground",
              type: "boolean",
              default: "false",
              description: t(dict, "pages.drawer.props.shouldScaleBackground"),
            },
          ]}
        />
      </section>
    </div>
  )
}
