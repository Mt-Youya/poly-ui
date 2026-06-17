<script lang="ts">
  import { Slider } from "bits-ui"
  import { cn, sliderVariants } from "@polyui/core"

  const { root, track, range, thumb } = sliderVariants()
  let { value = $bindable([50]), class: className, ...rest } = $props()
</script>

<Slider.Root bind:value class={cn(root(), className)} {...rest}>
  <Slider.Track class={track()}>
    <Slider.Range class={range()} />
  </Slider.Track>
  {#each value as _, index}
    <Slider.Thumb class={thumb()} index={index} />
  {/each}
</Slider.Root>
