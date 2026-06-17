/**
 * Svelte SFC code strings — for docs code display (not runtime)
 * Each named export corresponds to a demo section
 */

export const ToggleDefault = `<script lang="ts">
  import { Toggle } from "@polyui/svelte/toggle"
</script>

<div class="flex gap-2">
  <Toggle>B</Toggle>
  <Toggle>I</Toggle>
  <Toggle>U</Toggle>
</div>`

export const ToggleVariants = `<script lang="ts">
  import { Toggle } from "@polyui/svelte/toggle"
</script>

<div class="flex flex-wrap gap-2">
  <Toggle variant="default">Default</Toggle>
  <Toggle variant="outline">Outline</Toggle>
</div>`

export const ToggleSizes = `<script lang="ts">
  import { Toggle } from "@polyui/svelte/toggle"
</script>

<div class="flex flex-wrap items-center gap-2">
  <Toggle size="sm">Small</Toggle>
  <Toggle size="default">Default</Toggle>
  <Toggle size="lg">Large</Toggle>
</div>`
