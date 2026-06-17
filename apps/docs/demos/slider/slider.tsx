"use client"
import { Slider } from "@polyui/react/slider"

export function SliderDefault() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <div className="space-y-2">
        <Slider defaultValue={[40]} />
      </div>
    </div>
  )
}

export function SliderRange() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <div className="space-y-2">
        <Slider defaultValue={[20, 70]} />
      </div>
    </div>
  )
}

export function SliderDisabled() {
  return (
    <div className="flex flex-col gap-6 w-full max-w-sm">
      <div className="space-y-2">
        <Slider defaultValue={[60]} disabled />
      </div>
    </div>
  )
}
