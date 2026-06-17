<script lang="ts">
  import { cn } from "@polyui/core/lib/utils"

  interface Props {
    label?: string
    hint?: string
    error?: string
    required?: boolean
    id?: string
    class?: string
    children?: import("svelte").Snippet
    [key: string]: unknown
  }

  let {
    label,
    hint,
    error,
    required = false,
    id,
    class: className,
    children,
    ...rest
  }: Props = $props()

  const fieldId = $derived(id ?? `field-${Math.random().toString(36).slice(2)}`)
</script>

<div class={cn("flex flex-col gap-1.5", className)} {...rest}>
  {#if label}
    <label
      for={fieldId}
      class="text-sm font-medium text-foreground"
    >
      {label}
      {#if required}
        <span class="ml-0.5 text-destructive" aria-hidden="true">*</span>
      {/if}
    </label>
  {/if}

  <div id={fieldId}>
    {@render children?.()}
  </div>

  {#if error}
    <p class="text-xs text-destructive" role="alert">{error}</p>
  {:else if hint}
    <p class="text-xs text-muted-foreground">{hint}</p>
  {/if}
</div>
