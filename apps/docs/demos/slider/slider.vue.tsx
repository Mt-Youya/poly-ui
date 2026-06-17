// @ts-nocheck — Vue TSX, docs display only
import { Slider } from "@polyui/vue/slider"

export function SliderDefault() {
  return (
    <div class="flex flex-col gap-6 w-full max-w-sm">
      <div class="space-y-2">
        <Slider default-value={[40]} />
      </div>
    </div>
  )
}

export function SliderRange() {
  return (
    <div class="flex flex-col gap-6 w-full max-w-sm">
      <div class="space-y-2">
        <Slider default-value={[20, 70]} />
      </div>
    </div>
  )
}

export function SliderDisabled() {
  return (
    <div class="flex flex-col gap-6 w-full max-w-sm">
      <div class="space-y-2">
        <Slider default-value={[60]} disabled />
      </div>
    </div>
  )
}
