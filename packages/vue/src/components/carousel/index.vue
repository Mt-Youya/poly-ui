<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue"
import { cn } from "@polyui/core/lib/utils"

const props = withDefaults(
  defineProps<{
    items?: any[]
    loop?: boolean
    class?: string
  }>(),
  {
    items: () => [],
    loop: false,
  }
)

const emit = defineEmits<{
  "update:index": [index: number]
}>()

const trackRef = ref<HTMLElement | null>(null)
const currentIndex = ref(0)

const count = computed(() => props.items.length)

const canPrev = computed(() => (props.loop ? count.value > 1 : currentIndex.value > 0))
const canNext = computed(() => (props.loop ? count.value > 1 : currentIndex.value < count.value - 1))

function scrollTo(index: number) {
  if (!trackRef.value) return
  const track = trackRef.value
  const itemWidth = track.scrollWidth / count.value
  track.scrollTo({ left: itemWidth * index, behavior: "smooth" })
  currentIndex.value = index
  emit("update:index", index)
}

function prev() {
  if (count.value === 0) return
  const next = currentIndex.value === 0 ? (props.loop ? count.value - 1 : 0) : currentIndex.value - 1
  scrollTo(next)
}

function next() {
  if (count.value === 0) return
  const next = currentIndex.value === count.value - 1 ? (props.loop ? 0 : count.value - 1) : currentIndex.value + 1
  scrollTo(next)
}

// Sync currentIndex when user scrolls manually
function onScroll() {
  if (!trackRef.value || count.value === 0) return
  const track = trackRef.value
  const itemWidth = track.scrollWidth / count.value
  const newIndex = Math.round(track.scrollLeft / itemWidth)
  if (newIndex !== currentIndex.value) {
    currentIndex.value = newIndex
    emit("update:index", newIndex)
  }
}

onMounted(() => {
  trackRef.value?.addEventListener("scroll", onScroll, { passive: true })
})

onUnmounted(() => {
  trackRef.value?.removeEventListener("scroll", onScroll)
})

defineExpose({ prev, next, scrollTo, currentIndex })
</script>

<template>
  <div :class="cn('carousel', props.class)">
    <!-- Track -->
    <div ref="trackRef" class="carousel-track">
      <template v-if="props.items && props.items.length">
        <div v-for="(item, i) in props.items" :key="i" class="carousel-slide">
          <slot :item="item" :index="i" />
        </div>
      </template>
      <template v-else>
        <slot />
      </template>
    </div>

    <!-- Controls -->
    <button
      type="button"
      class="carousel-btn carousel-btn--prev"
      :disabled="!canPrev"
      aria-label="Previous slide"
      @click="prev"
    >
      &#8249;
    </button>
    <button
      type="button"
      class="carousel-btn carousel-btn--next"
      :disabled="!canNext"
      aria-label="Next slide"
      @click="next"
    >
      &#8250;
    </button>

    <!-- Dots -->
    <div v-if="count > 1" class="carousel-dots" aria-hidden="true">
      <button
        v-for="i in count"
        :key="i"
        type="button"
        class="carousel-dot"
        :class="{ 'carousel-dot--active': currentIndex === i - 1 }"
        @click="scrollTo(i - 1)"
      />
    </div>
  </div>
</template>

<style scoped>
.carousel {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.carousel-track {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  scroll-behavior: smooth;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.carousel-slide {
  flex: 0 0 100%;
  scroll-snap-align: start;
  width: 100%;
}

.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 2.5rem;
  height: 2.5rem;
  font-size: 1.5rem;
  line-height: 1;
  background-color: var(--background, #fff);
  border: 1px solid var(--border);
  border-radius: 9999px;
  color: var(--foreground);
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition:
    opacity 0.15s,
    background 0.15s;
}

.carousel-btn:disabled {
  opacity: 0.3;
  cursor: default;
}

.carousel-btn--prev {
  left: 0.75rem;
}

.carousel-btn--next {
  right: 0.75rem;
}

.carousel-btn:not(:disabled):hover {
  background-color: var(--accent, rgba(0, 0, 0, 0.05));
}

.carousel-dots {
  position: absolute;
  bottom: 0.75rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.375rem;
}

.carousel-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
  background-color: var(--border);
  border: none;
  cursor: pointer;
  padding: 0;
  transition:
    background 0.15s,
    transform 0.15s;
}

.carousel-dot--active {
  background-color: var(--primary);
  transform: scale(1.25);
}
</style>
