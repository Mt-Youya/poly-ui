// @ts-nocheck
import { Toggle } from "@polyui/solid/toggle"

export function ToggleDefault() {
  return (
    <div class="flex gap-2">
      <Toggle>B</Toggle>
      <Toggle>I</Toggle>
      <Toggle>U</Toggle>
    </div>
  )
}

export function ToggleVariants() {
  return (
    <div class="flex flex-wrap gap-2">
      <Toggle variant="default">Default</Toggle>
      <Toggle variant="outline">Outline</Toggle>
    </div>
  )
}

export function ToggleSizes() {
  return (
    <div class="flex flex-wrap items-center gap-2">
      <Toggle size="sm">Small</Toggle>
      <Toggle size="default">Default</Toggle>
      <Toggle size="lg">Large</Toggle>
    </div>
  )
}
