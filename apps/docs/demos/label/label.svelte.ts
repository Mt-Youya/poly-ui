export const LabelBasic = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { Input } from "@polyui/svelte/input"
</script>
<div class="flex flex-col gap-4 w-full max-w-sm">
  <div class="flex flex-col gap-1.5">
    <Label for="basic-email">Email</Label>
    <Input id="basic-email" type="email" placeholder="Enter your email" />
  </div>
</div>`

export const LabelDisabled = `<script lang="ts">
  import { Label } from "@polyui/svelte/label"
  import { Input } from "@polyui/svelte/input"
</script>
<div class="flex flex-col gap-4 w-full max-w-sm">
  <div class="flex flex-col gap-1.5">
    <Label for="disabled-field">Disabled</Label>
    <Input id="disabled-field" disabled placeholder="Read-only field" />
  </div>
</div>`
