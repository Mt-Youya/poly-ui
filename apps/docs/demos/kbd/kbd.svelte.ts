export const KbdPreview = `<script lang="ts">
  import { Kbd, KbdGroup } from "@polyui/svelte/kbd"
</script>
<div class="flex flex-wrap items-center gap-4">
  <Kbd>⌘K</Kbd>
  <KbdGroup>
    <Kbd>Ctrl</Kbd>
    <Kbd>S</Kbd>
  </KbdGroup>
  <KbdGroup>
    <Kbd>⇧</Kbd>
    <Kbd>⌘</Kbd>
    <Kbd>P</Kbd>
  </KbdGroup>
  <KbdGroup>
    <Kbd>Alt</Kbd>
    <Kbd>F4</Kbd>
  </KbdGroup>
</div>`

export const KbdTooltip = `<script lang="ts">
  import { Kbd, KbdGroup } from "@polyui/svelte/kbd"
  import { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider } from "@polyui/svelte/tooltip"
</script>

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger class="text-sm underline underline-offset-4 cursor-default">Search</TooltipTrigger>
    <TooltipContent>
      Open search
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>`
