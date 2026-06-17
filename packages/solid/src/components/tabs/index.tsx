import { splitProps, type ComponentProps } from "solid-js"
import { Tabs as KTabs } from "@kobalte/core/tabs"
import { cn, tabsVariants } from "@polyui/core"

const { list, trigger, content } = tabsVariants()

export const Tabs = KTabs

export function TabsList(props: ComponentProps<typeof KTabs.List>) {
  const [local, rest] = splitProps(props, ["class"])
  return <KTabs.List class={cn(list(), local.class)} {...rest} />
}

export function TabsTrigger(props: ComponentProps<typeof KTabs.Trigger>) {
  const [local, rest] = splitProps(props, ["class"])
  return <KTabs.Trigger class={cn(trigger(), local.class)} {...rest} />
}

export function TabsContent(props: ComponentProps<typeof KTabs.Content>) {
  const [local, rest] = splitProps(props, ["class"])
  return <KTabs.Content class={cn(content(), local.class)} {...rest} />
}
