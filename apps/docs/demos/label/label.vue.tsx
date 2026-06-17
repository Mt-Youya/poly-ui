// @ts-nocheck
export const LabelBasic = `<script setup lang="ts">
import { Label } from "@polyui/vue/label"
import { Input } from "@polyui/vue/input"
</script>
<template>
  <div class="flex flex-col gap-4 w-full max-w-sm">
    <div class="flex flex-col gap-1.5">
      <Label for="basic-email">Email</Label>
      <Input id="basic-email" type="email" placeholder="Enter your email" />
    </div>
  </div>
</template>`

export const LabelDisabled = `<script setup lang="ts">
import { Label } from "@polyui/vue/label"
import { Input } from "@polyui/vue/input"
</script>
<template>
  <div class="flex flex-col gap-4 w-full max-w-sm">
    <div class="flex flex-col gap-1.5">
      <Label for="disabled-field">Disabled</Label>
      <Input id="disabled-field" disabled placeholder="Read-only field" />
    </div>
  </div>
</template>`
