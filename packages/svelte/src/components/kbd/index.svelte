<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    keys?: string[]
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let { keys, class: className, children, ...rest }: Props = $props()
</script>

{#if keys && keys.length > 0}
  <span class={cn("inline-flex items-center gap-1", className)} {...rest}>
    {#each keys as key, i}
      <kbd
        class="inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground shadow-sm"
      >
        {key}
      </kbd>
      {#if i < keys.length - 1}
        <span class="text-xs text-muted-foreground">+</span>
      {/if}
    {/each}
  </span>
{:else}
  <kbd
    class={cn(
      "inline-flex h-5 min-w-5 items-center justify-center rounded border border-border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground shadow-sm",
      className
    )}
    {...rest}
  >
    {@render children?.()}
  </kbd>
{/if}
