export const SliderDefault = `<script lang="ts">
  import { Slider } from "@polyui/svelte/slider"
</script>
<div class="flex flex-col gap-6 w-full max-w-sm">
  <div class="space-y-2">
    <Slider defaultValue={[40]} />
  </div>
</div>`

export const SliderRange = `<script lang="ts">
  import { Slider } from "@polyui/svelte/slider"
</script>
<div class="flex flex-col gap-6 w-full max-w-sm">
  <div class="space-y-2">
    <Slider defaultValue={[20, 70]} />
  </div>
</div>`

export const SliderDisabled = `<script lang="ts">
  import { Slider } from "@polyui/svelte/slider"
</script>
<div class="flex flex-col gap-6 w-full max-w-sm">
  <div class="space-y-2">
    <Slider defaultValue={[60]} disabled />
  </div>
</div>`
