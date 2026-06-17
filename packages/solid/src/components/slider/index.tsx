import { splitProps, type ComponentProps } from "solid-js"
import { Slider as KSlider } from "@kobalte/core/slider"
import { cn, sliderVariants } from "@polyui/core"

const { root, track, range, thumb } = sliderVariants()

export function Slider(props: ComponentProps<typeof KSlider> & { class?: string }) {
  const [local, rest] = splitProps(props, ["class", "defaultValue"])

  return (
    <KSlider defaultValue={local.defaultValue ?? [50]} class={cn(root(), local.class)} {...rest}>
      <KSlider.Track class={track()}>
        <KSlider.Fill class={range()} />
        <KSlider.Thumb class={thumb()} />
      </KSlider.Track>
    </KSlider>
  )
}
