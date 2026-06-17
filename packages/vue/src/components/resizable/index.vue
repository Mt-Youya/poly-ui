<script setup lang="ts">
import { ref, computed, onUnmounted } from "vue"
import { cn } from "@polyui/core/lib/utils"

interface Props {
  direction?: "horizontal" | "vertical"
  defaultSize?: number
  minSize?: number
  maxSize?: number
}

const props = withDefaults(defineProps<Props>(), {
  direction: "horizontal",
  defaultSize: 50,
  minSize: 20,
  maxSize: 80,
})

const size = ref(props.defaultSize)
const isDragging = ref(false)
const containerRef = ref<HTMLElement | null>(null)

const isHorizontal = computed(() => props.direction === "horizontal")

const firstPaneStyle = computed(() => ({
  [isHorizontal.value ? "width" : "height"]: `${size.value}%`,
  flexShrink: 0,
  overflow: "hidden",
}))

const secondPaneStyle = computed(() => ({
  flex: "1 1 0%",
  overflow: "hidden",
  minWidth: 0,
  minHeight: 0,
}))

function startDrag(event: MouseEvent | TouchEvent) {
  event.preventDefault()
  isDragging.value = true

  window.addEventListener("mousemove", onDrag)
  window.addEventListener("mouseup", stopDrag)
  window.addEventListener("touchmove", onDrag, { passive: false })
  window.addEventListener("touchend", stopDrag)
}

function onDrag(event: MouseEvent | TouchEvent) {
  if (!isDragging.value || !containerRef.value) return

  const rect = containerRef.value.getBoundingClientRect()
  const clientX = event instanceof MouseEvent ? event.clientX : event.touches[0].clientX
  const clientY = event instanceof MouseEvent ? event.clientY : event.touches[0].clientY

  let newSize: number

  if (isHorizontal.value) {
    const offset = clientX - rect.left
    newSize = (offset / rect.width) * 100
  } else {
    const offset = clientY - rect.top
    newSize = (offset / rect.height) * 100
  }

  size.value = Math.min(Math.max(newSize, props.minSize), props.maxSize)
}

function stopDrag() {
  isDragging.value = false
  window.removeEventListener("mousemove", onDrag)
  window.removeEventListener("mouseup", stopDrag)
  window.removeEventListener("touchmove", onDrag)
  window.removeEventListener("touchend", stopDrag)
}

onUnmounted(() => {
  stopDrag()
})
</script>

<template>
  <div ref="containerRef" :class="cn('flex overflow-hidden w-full h-full', isHorizontal ? 'flex-row' : 'flex-col')">
    <!-- First pane -->
    <div :style="firstPaneStyle">
      <slot name="first" />
    </div>

    <!-- Drag handle -->
    <div
      :class="
        cn(
          'relative flex items-center justify-center shrink-0 z-10',
          'bg-[var(--border)]',
          'hover:bg-[var(--primary)] focus:bg-[var(--primary)]',
          'transition-colors duration-150',
          isDragging && 'bg-[var(--primary)]',
          isHorizontal
            ? 'w-px cursor-col-resize mx-0 hover:w-1 active:w-1'
            : 'h-px cursor-row-resize my-0 hover:h-1 active:h-1'
        )
      "
      role="separator"
      :aria-orientation="isHorizontal ? 'vertical' : 'horizontal'"
      tabindex="0"
      @mousedown="startDrag"
      @touchstart="startDrag"
      @keydown.left.prevent="isHorizontal && (size = Math.max(size - 1, props.minSize))"
      @keydown.right.prevent="isHorizontal && (size = Math.min(size + 1, props.maxSize))"
      @keydown.up.prevent="!isHorizontal && (size = Math.max(size - 1, props.minSize))"
      @keydown.down.prevent="!isHorizontal && (size = Math.min(size + 1, props.maxSize))"
    >
      <!-- Visual grip dots -->
      <div :class="cn('flex gap-0.5 pointer-events-none', isHorizontal ? 'flex-col' : 'flex-row')">
        <span v-for="i in 3" :key="i" class="block h-1 w-1 rounded-full bg-[var(--muted-foreground)] opacity-50" />
      </div>
    </div>

    <!-- Second pane -->
    <div :style="secondPaneStyle">
      <slot name="second" />
    </div>
  </div>
</template>
