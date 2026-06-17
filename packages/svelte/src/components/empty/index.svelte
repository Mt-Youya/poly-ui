<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    class?: string
    icon?: import("svelte").Snippet
    title?: import("svelte").Snippet
    description?: import("svelte").Snippet
    action?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { class: className, icon, title, description, action, ...rest }: Props = $props()
</script>

<div
  class={cn(
    "flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border p-12 text-center",
    className
  )}
  {...rest}
>
  {#if icon}
    <div class="flex h-12 w-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
      {@render icon()}
    </div>
  {/if}
  {#if title}
    <h3 class="text-base font-semibold text-foreground">
      {@render title()}
    </h3>
  {/if}
  {#if description}
    <p class="max-w-xs text-sm text-muted-foreground">
      {@render description()}
    </p>
  {/if}
  {#if action}
    <div class="mt-2">
      {@render action()}
    </div>
  {/if}
</div>
