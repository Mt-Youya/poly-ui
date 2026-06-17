<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    class?: string
    prefix?: import("svelte").Snippet
    suffix?: import("svelte").Snippet
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { class: className, prefix, suffix, children, ...rest }: Props = $props()
</script>

<div
  class={cn(
    "flex h-9 w-full items-stretch overflow-hidden rounded-md border border-input bg-background shadow-sm transition-colors focus-within:ring-2 focus-within:ring-ring",
    className
  )}
  {...rest}
>
  {#if prefix}
    <div class="flex items-center border-r border-input bg-muted px-3 text-sm text-muted-foreground">
      {@render prefix()}
    </div>
  {/if}

  <div class="flex-1 [&>input]:h-full [&>input]:w-full [&>input]:border-0 [&>input]:bg-transparent [&>input]:px-3 [&>input]:text-sm [&>input]:outline-none [&>input]:placeholder:text-muted-foreground">
    {@render children?.()}
  </div>

  {#if suffix}
    <div class="flex items-center border-l border-input bg-muted px-3 text-sm text-muted-foreground">
      {@render suffix()}
    </div>
  {/if}
</div>
