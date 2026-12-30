<script setup>
import { computed, ref, onMounted, onUnmounted, watch } from 'vue'

const videos = [
  ['dqQ5sjM7Iqw', 'Install Multivendor Marketplace', 'Follow the installation steps for your Shopify store.'],
  ['ftMuliv-1tU', 'Add products as an admin', 'Create a product listing from the marketplace admin panel.'],
  ['vdvnhMSFX7s', 'Add sellers as an admin', 'See how to create a seller account for your marketplace.'],
  ['HZdiQWclnwA', 'Process marketplace orders', 'Follow an order through the marketplace workflow.'],
  ['Jk6C7CpX_I8', 'Understand marketplace payments', 'See how payments flow between customers, the admin and sellers.'],
  ['5tk5tlFRprw', 'Set up commissions', 'Learn how to configure your share of each sale.'],
  ['njsZgLXqV_8', 'Connect a seller’s Shopify store', 'Follow the updated setup steps for Seller Shopify Store Connector.'],
  ['epFtNRTtrH0', 'Set up Dual Sync', 'See how two-way syncing works with a connected Shopify store.'],
  ['k7i1r-VVpwU', 'Set shipping rates by country', 'Configure shipping based on the destination country.'],
  ['eCZFDz2VvM4', 'Set shipping rates by zone', 'Group destinations into zones and assign shipping rates.'],
  ['EPTy7WC7YVM', 'Set shipping rates by postcode', 'Use delivery postcodes to define shipping rates.'],
  ['Eljbql5Cg78', 'Get started as a seller', 'Take a tour of the seller panel and learn where to start.'],
  ['a8o6vsaJLVU', 'Use Split Cart', 'See how Split Cart separates items from different sellers.']
]
const index = ref(0)
const video = computed(() => videos[index.value])
const hovering = ref(false)
const visible = ref(false)

const slides = computed(() => [-1, 0, 1].map(step => {
  const target = (index.value + step + videos.length) % videos.length
  const [id, title] = videos[target]
  return { step, target, id, title }
}))

const backwards = ref(false)
const restart = ref(0)

function showSlide(target) {
  const distance = (target - index.value + videos.length) % videos.length
  if (distance) hovering.value = false
  backwards.value = distance > videos.length / 2
  index.value = (index.value + distance) % videos.length
  restart.value++
}

function updateVisibility() {
  visible.value = !document.hidden
}
onMounted(() => {
  updateVisibility()
  document.addEventListener('visibilitychange', updateVisibility)
})
onUnmounted(() => {
  document.removeEventListener('visibilitychange', updateVisibility)
})
watch([hovering, visible, restart], (_, previous, onCleanup) => {
  if (hovering.value || !visible.value) return
  const timer = setTimeout(() => showSlide(index.value + 1), 5000)
  onCleanup(() => clearTimeout(timer))
})
</script>

<template>
  <section id="video-guides" class="tutorials" aria-label="Video guides" aria-roledescription="carousel">
    <h2>Video guides</h2>
    <TransitionGroup tag="div" name="glide" class="stage" :class="{ backwards }">
      <div v-for="slide in slides" :key="slide.id" class="video-card"
        :class="slide.step === 0 ? 'center' : slide.step < 0 ? 'left' : 'right'">
        <img :src="'https://i.ytimg.com/vi/' + slide.id + '/hqdefault.jpg'" alt="" loading="lazy">
        <button v-if="slide.step" class="preview"
          :aria-label="(slide.step < 0 ? 'Previous: ' : 'Next: ') + slide.title"
          @click="showSlide(slide.target)">
          <span>{{ slide.title }}</span>
        </button>
        <iframe v-else :title="slide.title" loading="lazy"
          @mouseenter="hovering = true" @mouseleave="hovering = false"
          :src="'https://www.youtube-nocookie.com/embed/' + slide.id"
          allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen />
      </div>
    </TransitionGroup>
    <div class="details">
      <small>{{ index + 1 }} of {{ videos.length }}</small>
      <h3>{{ video[1] }}</h3>
      <p>{{ video[2] }}</p>
      <a :href="'https://www.youtube.com/watch?v=' + video[0]" target="_blank" rel="noopener">Watch on YouTube ↗</a>
    </div>
    <div class="controls" role="group" aria-label="Choose a video">
      <button aria-label="Previous video" @click="showSlide(index - 1)">←</button>
      <button v-for="([id, title], i) in videos" :key="id" class="dot"
        :aria-label="title" :title="title" :aria-current="i === index" @click="showSlide(i)" />
      <button aria-label="Next video" @click="showSlide(index + 1)">→</button>
    </div>
  </section>
</template>

<style scoped>
.tutorials {
  scroll-margin-top: calc(var(--vp-nav-height, 64px) + 16px);
  max-width: 1240px;
  margin: 0 auto 40px;
  padding: clamp(18px, 3vw, 36px) 16px 18px;
  background: linear-gradient(120deg, var(--vp-c-bg-alt), var(--brand-tint));
  border-radius: 18px;
  text-align: center;
  overflow: hidden;
}
.stage {
  position: relative;
  isolation: isolate;
  --center: 62%;
  --side: 37%;
  --shift: 40%;
}
.stage::before { content: ''; display: block; width: var(--center); aspect-ratio: 16/9; }
.stage.backwards { --shift: -40%; }
.video-card {
  position: absolute;
  top: 11%;
  height: 78%;
  width: var(--side);
  overflow: hidden;
  border-radius: 14px;
  background: var(--vp-c-brand-1);
  box-shadow: 0 8px 22px #14245c26;
  filter: saturate(.7);
  z-index: 1;
}
.left { left: 0; transform: perspective(900px) rotateY(15deg); }
.right { left: calc(100% - var(--side)); transform: perspective(900px) rotateY(-15deg); }
.center {
  left: calc((100% - var(--center)) / 2);
  top: 0;
  width: var(--center);
  height: 100%;
  z-index: 2;
  filter: none;
  background: var(--vp-c-bg);
  box-shadow: 0 12px 30px #10245638, 0 0 0 3px var(--vp-c-bg);
}
.video-card img { width: 100%; height: 100%; object-fit: cover; opacity: .8; }
.video-card:hover, .video-card:focus-within { filter: none; }
.preview, iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: none; }
.preview {
  padding: 14px;
  display: flex;
  align-items: end;
  text-align: left;
  color: white;
  font-weight: 600;
  line-height: 1.3;
  background: linear-gradient(transparent 25%, #0e1b41ef);
}
.left .preview { padding-right: 54%; }
.right .preview { padding-left: 54%; }
.details { margin-top: 24px; }
.details small { color: var(--vp-c-brand-1); font-weight: 600; }
h3 { color: var(--vp-c-text-1); font-size: clamp(20px, 2vw, 26px); font-weight: 680; line-height: 1.2; margin: 6px 0; }
a { color: var(--vp-c-brand-1); display: inline-block; margin-top: 8px; text-decoration: underline; text-underline-offset: 4px; }
.glide-leave-active { pointer-events: none; }
@media (prefers-reduced-motion: no-preference) {
  .video-card {
    transition-property: left, top, width, height, transform, filter, box-shadow, opacity;
    transition-duration: .58s;
    transition-timing-function: cubic-bezier(.22,.7,.25,1);
  }
  .glide-enter-from { opacity: 0; transform: translateX(var(--shift)) scale(.8); }
  .glide-leave-to { opacity: 0; transform: translateX(calc(-1 * var(--shift))) scale(.8); }
  .preview span { animation: reveal .3s .25s backwards; }
  iframe { animation: reveal .25s .35s backwards; }
}
@keyframes reveal { from { opacity: 0; } to { opacity: 1; } }
.controls { display: flex; justify-content: center; align-items: center; margin-top: 12px; }
.controls button { display: grid; place-items: center; width: 40px; height: 40px; color: var(--vp-c-brand-1); font-size: 22px; }
.controls .dot { width: 24px; }
.dot::before { content: ''; width: 8px; height: 8px; border-radius: 6px; background: var(--vp-c-text-2); opacity: .55; }
.dot:hover::before, .dot[aria-current=true]::before { background: currentColor; opacity: 1; }
.dot[aria-current=true]::before { width: 18px; }
@media (max-width: 760px) {
  .tutorials { padding-inline: 8px; }
  .stage { --center: 76%; --side: 24%; }
  .preview span { display: none; }
  .preview { padding: 0 !important; }
  .details { padding-inline: 8px; }
  .details h3 { min-height: 2.4em; }
  .details p { min-height: 3.1em; }
}
</style>
