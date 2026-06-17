/**
 * Svelte SFC 代码字符串 — 用于文档站代码展示（非运行态）
 * 每个具名导出对应一个 demo section
 */

export const SwitchBasic = `<script lang="ts">
  import { Switch } from "@polyui/svelte/switch"
  let checked = false
</script>

<Switch bind:checked />`

export const SwitchWithLabel = `<script lang="ts">
  import { Switch } from "@polyui/svelte/switch"
  import { Label } from "@polyui/svelte/label"
  let enabled = false
</script>

<div class="flex items-center gap-3">
  <Switch id="notifications" bind:checked={enabled} />
  <Label for="notifications" class="cursor-pointer text-sm">
    {enabled ? "Enabled" : "Disabled"}
  </Label>
</div>`

export const SwitchDisabled = `<script lang="ts">
  import { Switch } from "@polyui/svelte/switch"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex flex-col gap-3">
  <div class="flex items-center gap-3">
    <Switch id="d-off" checked={false} disabled />
    <Label for="d-off" class="text-muted-foreground cursor-not-allowed text-sm">
      Disabled (off)
    </Label>
  </div>
  <div class="flex items-center gap-3">
    <Switch id="d-on" checked={true} disabled />
    <Label for="d-on" class="text-muted-foreground cursor-not-allowed text-sm">
      Disabled (on)
    </Label>
  </div>
</div>`

export const SwitchSizes = `<script lang="ts">
  import { Switch } from "@polyui/svelte/switch"
  import { Label } from "@polyui/svelte/label"
</script>

<div class="flex flex-col gap-3">
  <div class="flex items-center gap-3">
    <Switch class="h-4 w-7" defaultChecked />
    <Label class="text-sm">Small</Label>
  </div>
  <div class="flex items-center gap-3">
    <Switch defaultChecked />
    <Label class="text-sm">Default</Label>
  </div>
  <div class="flex items-center gap-3">
    <Switch class="h-7 w-12" defaultChecked />
    <Label class="text-sm">Large</Label>
  </div>
</div>`

export const SwitchForm = `<script lang="ts">
  import { Switch } from "@polyui/svelte/switch"
  let marketing = true
  let security = true
  let updates = false
</script>

<div class="space-y-4">
  <div class="flex items-center justify-between gap-4">
    <div>
      <p class="text-sm font-medium">Marketing emails</p>
      <p class="text-muted-foreground text-xs">Receive emails about new products and features.</p>
    </div>
    <Switch bind:checked={marketing} />
  </div>
  <div class="flex items-center justify-between gap-4">
    <div>
      <p class="text-sm font-medium">Security alerts</p>
      <p class="text-muted-foreground text-xs">Get notified about account security events.</p>
    </div>
    <Switch bind:checked={security} />
  </div>
  <div class="flex items-center justify-between gap-4">
    <div>
      <p class="text-sm font-medium">Product updates</p>
      <p class="text-muted-foreground text-xs">Receive updates about product changes.</p>
    </div>
    <Switch bind:checked={updates} />
  </div>
</div>`
