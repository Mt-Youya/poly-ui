export const SkeletonBasic = `<script lang="ts">
  import { Skeleton } from "@polyui/svelte/skeleton"
</script>
<div class="space-y-2">
  <Skeleton class="h-4 w-64" />
  <Skeleton class="h-4 w-48" />
  <Skeleton class="h-4 w-56" />
</div>`

export const SkeletonCard = `<script lang="ts">
  import { Skeleton } from "@polyui/svelte/skeleton"
</script>
<div class="flex items-center space-x-4 p-4 border rounded-lg">
  <Skeleton class="h-12 w-12 rounded-full" />
  <div class="space-y-2">
    <Skeleton class="h-4 w-40" />
    <Skeleton class="h-4 w-28" />
  </div>
</div>`

export const SkeletonProfile = `<script lang="ts">
  import { Skeleton } from "@polyui/svelte/skeleton"
</script>
<div class="flex items-center gap-4">
  <Skeleton class="h-12 w-12 rounded-full" />
  <div class="space-y-2">
    <Skeleton class="h-4 w-40" />
    <Skeleton class="h-4 w-28" />
    <Skeleton class="h-4 w-32" />
  </div>
</div>`
