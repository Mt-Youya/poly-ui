import { type Lang } from "@/lib/i18n"
import { CodeBlock, FrameworkCode } from "@/components/docs/CodeBlock"
import { PropsTable } from "@/components/docs/PropsTable"
import { DemoSection } from "@/components/docs/DemoSection"
import { getDocsDict, t } from "@/lib/docs-i18n"
import { kbdDemos } from "@/demos/kbd"

interface Props {
  params: Promise<{ lang: Lang }>
}

export default async function KbdPage({ params }: Props) {
  const { lang } = await params
  const dict = getDocsDict(lang)

  return (
    <div className="space-y-10">
      <div>
        <p className="text-sm font-medium text-muted-foreground mb-1">{t(dict, "categories.base")}</p>
        <h1 className="text-3xl font-bold tracking-tight">{t(dict, "pages.kbd.title")}</h1>
        <p className="mt-2 text-muted-foreground">{t(dict, "pages.kbd.description")}</p>
      </div>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.installation")}</h2>
        <CodeBlock language="bash" code="npx polyui add kbd" />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "sections.usage")}</h2>
        <p className="text-sm text-muted-foreground">{t(dict, "pages.kbd.usageDescription")}</p>
        <FrameworkCode
          codes={{
            React: `import { Kbd, KbdGroup } from "@polyui/react/kbd"

export function Example() {
  return (
    <div className="flex items-center gap-3">
      {/* Single key */}
      <Kbd>⌘K</Kbd>

      {/* Key combination */}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>S</Kbd>
      </KbdGroup>

      {/* Three-key shortcut */}
      <KbdGroup>
        <Kbd>⇧</Kbd>
        <Kbd>⌘</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </div>
  )
}`,
            Vue: `<script setup lang="ts">
import { Kbd, KbdGroup } from "@polyui/vue/kbd"
</script>

<template>
  <div class="flex items-center gap-3">
    <!-- Single key -->
    <Kbd>⌘K</Kbd>

    <!-- Key combination -->
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <Kbd>S</Kbd>
    </KbdGroup>

    <!-- Three-key shortcut -->
    <KbdGroup>
      <Kbd>⇧</Kbd>
      <Kbd>⌘</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  </div>
</template>`,
            Svelte: `<script lang="ts">
  import { Kbd, KbdGroup } from "@polyui/svelte/kbd"
</script>

<div class="flex items-center gap-3">
  <!-- Single key -->
  <Kbd>⌘K</Kbd>

  <!-- Key combination -->
  <KbdGroup>
    <Kbd>Ctrl</Kbd>
    <Kbd>S</Kbd>
  </KbdGroup>

  <!-- Three-key shortcut -->
  <KbdGroup>
    <Kbd>⇧</Kbd>
    <Kbd>⌘</Kbd>
    <Kbd>P</Kbd>
  </KbdGroup>
</div>`,
            Solid: `import { Kbd, KbdGroup } from "@polyui/solid/kbd"

export function Example() {
  return (
    <div class="flex items-center gap-3">
      {/* Single key */}
      <Kbd>⌘K</Kbd>

      {/* Key combination */}
      <KbdGroup>
        <Kbd>Ctrl</Kbd>
        <Kbd>S</Kbd>
      </KbdGroup>

      {/* Three-key shortcut */}
      <KbdGroup>
        <Kbd>⇧</Kbd>
        <Kbd>⌘</Kbd>
        <Kbd>P</Kbd>
      </KbdGroup>
    </div>
  )
}`,
          }}
        />
      </section>

      {kbdDemos.map((demo) => (
        <DemoSection key={demo.id} demo={demo} dict={dict} />
      ))}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.kbd.propsHeadingKbd")}</h2>
        <PropsTable
          props={[
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.kbd.props.kbdClassName"),
            },
            {
              name: "children",
              type: "React.ReactNode",
              default: "—",
              description: t(dict, "pages.kbd.props.kbdChildren"),
            },
          ]}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">{t(dict, "pages.kbd.propsHeadingKbdGroup")}</h2>
        <PropsTable
          props={[
            {
              name: "className",
              type: "string",
              default: "—",
              description: t(dict, "pages.kbd.props.kbdGroupClassName"),
            },
            {
              name: "children",
              type: "React.ReactNode",
              default: "—",
              description: t(dict, "pages.kbd.props.kbdGroupChildren"),
            },
          ]}
        />
      </section>
    </div>
  )
}
