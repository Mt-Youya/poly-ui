// @ts-nocheck — Vue TSX, docs display only
import { Separator } from "@polyui/vue/separator"

export function SeparatorOrientation() {
  return (
    <div class="space-y-4">
      <div>
        <p class="text-sm">Above</p>
        <Separator class="my-4" />
        <p class="text-sm">Below</p>
      </div>

      <div class="flex h-8 items-center gap-4">
        <span class="text-sm">Left</span>
        <Separator orientation="vertical" />
        <span class="text-sm">Right</span>
      </div>
    </div>
  )
}

export function SeparatorRealWorld() {
  return (
    <div class="flex h-5 items-center space-x-4 text-sm">
      <span>Profile</span>
      <Separator orientation="vertical" />
      <span>Settings</span>
      <Separator orientation="vertical" />
      <span>Logout</span>
    </div>
  )
}
