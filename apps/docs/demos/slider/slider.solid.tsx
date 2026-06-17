// @ts-nocheck
import { Slider } from "@polyui/solid/slider"

export function SliderDefault() {
  return (
    <div class="flex flex-col gap-6 w-full max-w-sm">
      <div class="space-y-2">
        <Slider defaultValue={[40]} />
      </div>
    </div>
  )
}

export function SliderRange() {
  return (
    <div class="flex flex-col gap-6 w-full max-w-sm">
      <div class="space-y-2">
        <Slider defaultValue={[20, 70]} />
      </div>
    </div>
  )
}

export function SliderDisabled() {
  return (
    <div class="flex flex-col gap-6 w-full max-w-sm">
      <div class="space-y-2">
        <Slider defaultValue={[60]} disabled />
      </div>
    </div>
  )
}
