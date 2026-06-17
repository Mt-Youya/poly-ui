<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface BreadcrumbItem {
    label: string
    href?: string
  }

  interface Props {
    items: BreadcrumbItem[]
    separator?: string
    class?: string
    [key: string]: unknown
  }

  let { items = [], separator = "/", class: className, ...rest }: Props = $props()
</script>

<nav aria-label="breadcrumb" class={cn("flex", className)} {...rest}>
  <ol class="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
    {#each items as item, i}
      <li class="flex items-center gap-1.5">
        {#if i < items.length - 1}
          {#if item.href}
            <a
              href={item.href}
              class="transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          {:else}
            <span>{item.label}</span>
          {/if}
          <span aria-hidden="true" class="text-muted-foreground/60">{separator}</span>
        {:else}
          <span class="font-medium text-foreground" aria-current="page">
            {item.label}
          </span>
        {/if}
      </li>
    {/each}
  </ol>
</nav>
