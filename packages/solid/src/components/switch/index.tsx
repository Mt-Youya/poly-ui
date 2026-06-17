import { splitProps, type ComponentProps } from "solid-js"
import { Switch as KSwitch } from "@kobalte/core/switch"
import { cn, switchVariants } from "@polyui/core"

const { root, thumb } = switchVariants()

export function Switch(props: ComponentProps<typeof KSwitch> & { class?: string }) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <KSwitch {...rest}>
      <KSwitch.Input />
      <KSwitch.Control class={cn(root(), local.class)}>
        <KSwitch.Thumb class={thumb()} />
      </KSwitch.Control>
    </KSwitch>
  )
}
