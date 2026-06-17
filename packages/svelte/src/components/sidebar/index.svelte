<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface NavItem {
    label: string
    href?: string
    icon?: string
    active?: boolean
    disabled?: boolean
    badge?: string | number
    children?: NavItem[]
  }

  interface Props {
    items?: NavItem[]
    collapsed?: boolean
    class?: string
    header?: import("svelte").Snippet
    footer?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    items = [],
    collapsed = $bindable(false),
    class: className,
    header,
    footer,
    ...rest
  }: Props = $props()
</script>

<nav
  class={cn(
    "flex h-full flex-col border-r border-border bg-background transition-all duration-300",
    collapsed ? "w-14" : "w-60",
    className
  )}
  aria-label="Sidebar navigation"
  {...rest}
>
  {#if header}
    <div class="border-b border-border px-3 py-3">
      {@render header()}
    </div>
  {/if}

  <div class="flex-1 overflow-y-auto p-2">
    <ul class="flex flex-col gap-0.5" role="list">
      {#each items as item}
        <li>
          {#if item.href}
            <a
              href={item.href}
              class={cn(
                "flex items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                item.active
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                item.disabled && "pointer-events-none opacity-50"
              )}
              aria-current={item.active ? "page" : undefined}
            >
              {#if item.icon}
                <span class="shrink-0 text-base leading-none">{item.icon}</span>
              {/if}
              {#if !collapsed}
                <span class="flex-1 truncate">{item.label}</span>
                {#if item.badge !== undefined}
                  <span class="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                    {item.badge}
                  </span>
                {/if}
              {/if}
            </a>
          {:else}
            <button
              type="button"
              disabled={item.disabled}
              class={cn(
                "flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                item.active
                  ? "bg-accent text-accent-foreground font-medium"
                  : "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
                item.disabled && "pointer-events-none opacity-50"
              )}
            >
              {#if item.icon}
                <span class="shrink-0 text-base leading-none">{item.icon}</span>
              {/if}
              {#if !collapsed}
                <span class="flex-1 truncate text-left">{item.label}</span>
                {#if item.badge !== undefined}
                  <span class="ml-auto rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-medium text-primary-foreground">
                    {item.badge}
                  </span>
                {/if}
              {/if}
            </button>
          {/if}
        </li>
      {/each}
    </ul>
  </div>

  {#if footer}
    <div class="border-t border-border px-3 py-3">
      {@render footer()}
    </div>
  {/if}
</nav>
