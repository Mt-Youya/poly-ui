<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    href?: string
    selected?: boolean
    disabled?: boolean
    class?: string
    leading?: import("svelte").Snippet
    trailing?: import("svelte").Snippet
    children?: import("svelte").Snippet
    onclick?: (e: MouseEvent) => void
    [key: string]: unknown
  }

  let {
    href,
    selected = false,
    disabled = false,
    class: className,
    leading,
    trailing,
    children,
    onclick,
    ...rest
  }: Props = $props()

  const baseClass = cn(
    "flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
    selected
      ? "bg-accent text-accent-foreground font-medium"
      : "text-foreground hover:bg-accent hover:text-accent-foreground",
    disabled && "pointer-events-none opacity-50",
    className
  )
</script>

{#if href}
  <a {href} class={baseClass} aria-current={selected ? "page" : undefined} {...rest}>
    {#if leading}
      <span class="shrink-0 text-muted-foreground">{@render leading()}</span>
    {/if}
    <span class="flex-1 truncate">{@render children?.()}</span>
    {#if trailing}
      <span class="ml-auto shrink-0 text-muted-foreground">{@render trailing()}</span>
    {/if}
  </a>
{:else}
  <button
    type="button"
    class={baseClass}
    {disabled}
    {onclick}
    aria-pressed={selected}
    {...rest}
  >
    {#if leading}
      <span class="shrink-0 text-muted-foreground">{@render leading()}</span>
    {/if}
    <span class="flex-1 truncate text-left">{@render children?.()}</span>
    {#if trailing}
      <span class="ml-auto shrink-0 text-muted-foreground">{@render trailing()}</span>
    {/if}
  </button>
{/if}
