<script setup>
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const viewer = ref()
const image = ref()
const src = ref('')
const alt = ref('')
const scale = ref(1)
const x = ref(0)
const y = ref(0)
const dragging = ref(false)
const pointers = new Map()
const clamp = (n, limit) => Math.max(-limit, Math.min(limit, n))

function position(left, top) {
  // Leave a grab area on screen even when panning a narrow or short image.
  const limit = (viewport, size) => (viewport + size * scale.value) / 2 - Math.min(64, size / 2)
  x.value = scale.value === 1 ? 0 : clamp(left, limit(innerWidth, image.value.offsetWidth))
  y.value = scale.value === 1 ? 0 : clamp(top, limit(innerHeight, image.value.offsetHeight))
}

function zoom(value, focusX = 0, focusY = 0, dx = 0, dy = 0) {
  const next = Math.min(5, Math.max(1, value))
  const ratio = next / scale.value
  scale.value = next
  position(focusX + (x.value - focusX) * ratio + dx, focusY + (y.value - focusY) * ratio + dy)
}
function atPointer(e, value) {
  zoom(value, e.clientX - innerWidth / 2, e.clientY - innerHeight / 2)
}
function start(e) {
  if (e.button !== 0 || pointers.size >= 2) return
  e.currentTarget.setPointerCapture(e.pointerId)
  pointers.set(e.pointerId, e)
  dragging.value = true
}
function move(e) {
  const previous = pointers.get(e.pointerId)
  if (!previous) return
  const dx = e.clientX - previous.clientX
  const dy = e.clientY - previous.clientY
  if (pointers.size === 2) {
    const other = [...pointers.values()].find(p => p.pointerId !== e.pointerId)
    const distance = p => Math.max(1, Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY))
    zoom(scale.value * distance(e) / distance(previous),
      (previous.clientX + other.clientX - innerWidth) / 2,
      (previous.clientY + other.clientY - innerHeight) / 2, dx / 2, dy / 2)
  } else position(x.value + dx, y.value + dy)
  pointers.set(e.pointerId, e)
}
function end(e) {
  pointers.delete(e.pointerId)
  dragging.value = pointers.size > 0
}
function open(e) {
  if (viewer.value.open || !(e.target instanceof Element)) return
  if (e.type === 'keydown' && !['Enter', ' '].includes(e.key)) return
  const target = e.target.closest('.vp-doc img') || e.target.closest('.vp-doc a')?.querySelector('img')
  if (!target) return
  e.preventDefault()
  src.value = target.currentSrc || target.src
  alt.value = target.alt
  viewer.value.showModal()
  document.documentElement.classList.add("viewing-image")
}
function reset() {
  document.documentElement.classList.remove("viewing-image")
  pointers.clear()
  dragging.value = false
  zoom(1)
  src.value = ''
}
function resize() {
  if (viewer.value.open) position(x.value, y.value)
}
watch(() => route.path, () => viewer.value?.close())
onMounted(() => {
  document.addEventListener('click', open, true)
  document.addEventListener('keydown', open)
  window.addEventListener('resize', resize)
})
onUnmounted(() => {
  document.documentElement.classList.remove("viewing-image")
  document.removeEventListener('click', open, true)
  document.removeEventListener('keydown', open)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <dialog ref="viewer" class="viewer" aria-label="Screenshot viewer" @close="reset"
    @click.self="viewer.close()" @wheel.prevent="atPointer($event, scale * Math.exp(-$event.deltaY * .002))">
    <img ref="image" :src="src || undefined" :alt="alt" draggable="false"
      :style="{ transform: 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')', cursor: scale === 1 ? 'zoom-in' : dragging ? 'grabbing' : 'grab' }"
      @dblclick="atPointer($event, scale === 1 ? 2 : 1)"
      @pointerdown="start" @pointermove="move" @lostpointercapture="end">
    <div class="tools">
      <button aria-label="Zoom out" @click="zoom(scale - .25)">−</button>
      <button aria-label="Reset zoom" aria-live="polite" @click="zoom(1)">{{ Math.round(scale * 100) }}%</button>
      <button aria-label="Zoom in" @click="zoom(scale + .25)">+</button>
      <button aria-label="Close viewer" autofocus @click="viewer.close()">×</button>
    </div>
  </dialog>
</template>

<style scoped>
:global(html.viewing-image), :global(html.viewing-image body) { overflow: hidden; }
.viewer[open] {
  display: grid;
  place-items: center;
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  max-width: none;
  max-height: none;
  border: none;
  padding: 0;
  margin: 0;
  background: transparent;
  overflow: hidden;
  touch-action: none;
  user-select: none;
}
.viewer::backdrop { background: rgb(4 15 21 / 90%); }
.viewer img { max-width: 94vw; max-height: calc(100vh - 144px); max-height: calc(100dvh - 144px); border-radius: 6px; }
.tools {
  position: absolute;
  bottom: max(14px, env(safe-area-inset-bottom));
  display: flex;
  padding: 3px;
  background: #16213b;
  color: white;
  border: 1px solid #ffffff55;
  border-radius: 14px;
}
.tools button { min-width: 46px; height: 44px; border-radius: 10px; font-size: 24px; }
.tools button:nth-child(2) { font-size: 15px; min-width: 64px; }
.tools button:hover { background: #365BEB; }
</style>
