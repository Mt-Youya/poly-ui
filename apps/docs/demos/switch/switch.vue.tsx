// @ts-nocheck — Vue TSX, docs display only
import { ref } from "vue"
import { Switch } from "@polyui/vue/switch"
import { Label } from "@polyui/vue/label"

export function SwitchBasic() {
  const checked = ref(false)
  return <Switch checked={checked.value} onUpdate:checked={(v) => (checked.value = v)} />
}

export function SwitchWithLabel() {
  const enabled = ref(false)
  return (
    <div class="flex items-center gap-3">
      <Switch id="notifications" checked={enabled.value} onUpdate:checked={(v) => (enabled.value = v)} />
      <Label for="notifications" class="cursor-pointer text-sm">
        {enabled.value ? "Enabled" : "Disabled"}
      </Label>
    </div>
  )
}

export function SwitchDisabled() {
  return (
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
    </div>
  )
}

export function SwitchSizes() {
  return (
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
    </div>
  )
}

export function SwitchForm() {
  const marketing = ref(true)
  const security = ref(true)
  const updates = ref(false)

  return (
    <div class="space-y-4">
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium">Marketing emails</p>
          <p class="text-muted-foreground text-xs">Receive emails about new products and features.</p>
        </div>
        <Switch checked={marketing.value} onUpdate:checked={(v) => (marketing.value = v)} />
      </div>
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium">Security alerts</p>
          <p class="text-muted-foreground text-xs">Get notified about account security events.</p>
        </div>
        <Switch checked={security.value} onUpdate:checked={(v) => (security.value = v)} />
      </div>
      <div class="flex items-center justify-between gap-4">
        <div>
          <p class="text-sm font-medium">Product updates</p>
          <p class="text-muted-foreground text-xs">Receive updates about product changes.</p>
        </div>
        <Switch checked={updates.value} onUpdate:checked={(v) => (updates.value = v)} />
      </div>
    </div>
  )
}
