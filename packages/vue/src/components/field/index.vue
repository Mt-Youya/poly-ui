<script setup lang="ts">
import { computed } from "vue"
import { cn } from "@polyui/core/lib/utils"

interface Props {
  label?: string
  helperText?: string
  errorMessage?: string
  required?: boolean
  disabled?: boolean
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  label: undefined,
  helperText: undefined,
  errorMessage: undefined,
  required: false,
  disabled: false,
  id: undefined,
})

const hasError = computed(() => !!props.errorMessage)
const controlId = computed(() => props.id ?? `field-${Math.random().toString(36).slice(2, 9)}`)
</script>

<template>
  <div :class="cn('field-root flex flex-col gap-1.5 w-full', disabled && 'opacity-50 cursor-not-allowed')">
    <!-- Label -->
    <label
      v-if="label"
      :for="controlId"
      :class="
        cn('field-label text-sm font-medium leading-none', 'text-[var(--foreground)]', disabled && 'cursor-not-allowed')
      "
    >
      {{ label }}
      <span v-if="required" class="field-required ml-0.5 text-[var(--destructive)]" aria-hidden="true">*</span>
    </label>

    <!-- Control slot -->
    <div class="field-control">
      <slot
        :id="controlId"
        :disabled="disabled"
        :aria-invalid="hasError"
        :aria-describedby="hasError ? `${controlId}-error` : helperText ? `${controlId}-helper` : undefined"
      />
    </div>

    <!-- Helper / Error text -->
    <p
      v-if="hasError"
      :id="`${controlId}-error`"
      role="alert"
      :class="cn('field-error text-xs text-[var(--destructive)]')"
    >
      {{ errorMessage }}
    </p>
    <p
      v-else-if="helperText"
      :id="`${controlId}-helper`"
      :class="cn('field-helper text-xs text-[var(--muted-foreground)]')"
    >
      {{ helperText }}
    </p>
  </div>
</template>
