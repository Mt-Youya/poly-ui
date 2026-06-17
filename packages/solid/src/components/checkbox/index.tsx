import { splitProps, type ComponentProps } from "solid-js"
import { Checkbox as KCheckbox } from "@kobalte/core/checkbox"
import { Check } from "lucide-solid"
import { cn, checkboxVariants } from "@polyui/core"

export function Checkbox(props: ComponentProps<typeof KCheckbox> & { class?: string }) {
  const [local, rest] = splitProps(props, ["class"])
  return (
    <KCheckbox {...rest}>
      <KCheckbox.Input />
      <KCheckbox.Control class={cn(checkboxVariants(), local.class)}>
        <KCheckbox.Indicator class="flex items-center justify-center text-current">
          <Check class="h-3.5 w-3.5" />
        </KCheckbox.Indicator>
      </KCheckbox.Control>
    </KCheckbox>
  )
}
