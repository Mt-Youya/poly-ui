// @ts-nocheck
import { Spinner } from "@polyui/solid/spinner"

export function SpinnerSizes() {
  return (
    <div class="flex items-center gap-6">
      <Spinner class="size-3" />
      <Spinner class="size-4" />
      <Spinner class="size-6" />
      <Spinner class="size-8" />
      <Spinner class="size-10 text-primary" />
    </div>
  )
}
