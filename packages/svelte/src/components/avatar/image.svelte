<script lang="ts">
  import { cn, avatarVariants } from "@polyui/core"
  const { image } = avatarVariants()
  let { class: className, ...rest } = $props()
</script>

<img class={cn(image(), className)} {...rest} />
