<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

defineProps({ minutes: String })
const row = ref(null)
const percent = ref(0)
let observer
let start = 0
let distance = 0

function update() {
  percent.value = distance <= 0 ? 100 : Math.round(
    Math.max(0, Math.min(1, (window.scrollY - start) / distance)) * 100
  )
}

function measure() {
  const { top, height } = row.value.closest('.vp-doc').getBoundingClientRect()
  const offset = parseFloat(getComputedStyle(row.value).top)
  start = window.scrollY + top - offset
  distance = height + offset - window.innerHeight
  update()
}

onMounted(() => {
  observer = new ResizeObserver(measure)
  observer.observe(row.value.closest('.vp-doc'))
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', measure)
  measure()
})

onUnmounted(() => {
  observer?.disconnect()
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', measure)
})
</script>

<template>
  <div ref="row" class="reading">
    <div class="segments" role="progressbar" aria-label="Reading progress" :aria-valuenow="percent">
      <span v-for="i in 5" :key="i" :style="{ '--fill': Math.min(100, Math.max(0, percent * 5 - (i - 1) * 100)) + '%' }" />
    </div>
    {{ minutes }} min read
  </div>
</template>

<style scoped>
.reading {
  position: sticky;
  top: 48px;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  padding: 8px 0;
  background: var(--vp-c-bg);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}
@media (min-width: 960px) {
  .reading { top: calc(var(--vp-nav-height) + 48px); }
}
@media (min-width: 1280px) {
  .reading { top: var(--vp-nav-height); }
}
.segments { display: flex; gap: 3px; }
.segments span {
  width: 15px;
  height: 5px;
  border-radius: 4px;
  background: linear-gradient(to right, var(--guide-selected-color) var(--fill), color-mix(in srgb, var(--guide-selected-color) 18%, var(--vp-c-bg)) var(--fill));
}
</style>
