<script setup>
import { computed, ref, onMounted, onUnmounted, nextTick } from 'vue'
import { withBase } from 'vitepress'
import { useTopics } from './topics'
import Storefront from './Storefront.vue'
import VideoGuides from './VideoGuides.vue'
import './home.css'

const topics = useTopics()
const selection = ref('')
const filter = ref('')
const heading = ref()
const selected = computed(() => topics.value.find(t => t.title === selection.value))
const visible = computed(() => topics.value.filter(t => t.title.toLowerCase().includes(filter.value.trim().toLowerCase())))
const role = ref('Admin')
const shortcut = ref('Ctrl')
const path = slug => withBase('/zenith/' + (slug.endsWith('/') ? slug : slug + '.html'))
const roles = {
  Admin: [
    ['shop', 'Set up your marketplace', 'Start with installation and store setup.', 'introduction/'],
    ['people', 'Manage sellers', 'Choose approval rules and seller permissions.', 'configuration/seller-configuration'],
    ['percent', 'Set commissions', 'Select a commission type for your store.', 'commission/commission-type'],
    ['settings', 'Configure products', 'Decide how sellers can list products.', 'configuration/product-configration'],
    ['payment', 'Pay your sellers', 'Review balances and issue payouts.', 'payment/seller-payment'],
    ['mail', 'Set up email', 'Send marketplace emails through SMTP.', 'mail-configuration/mail-smtp']
  ],
  Seller: [
    ['seller', 'Join a marketplace', 'Sign up and get your account approved.', 'seller/seller-guide'],
    ['product', 'List a product', 'Enter details for your first listing.', 'products/add-products'],
    ['upgrade', 'Upload products in bulk', 'Import multiple listings from a CSV file.', 'products/add-products-via-CSV'],
    ['order', 'Fulfill an order', 'Process items and add tracking details.', 'order/order-fulfillment'],
    ['percent', 'Understand commissions', 'See how commissions affect your earnings.', 'commission/overview'],
    ['payment', 'Receive payments', 'Follow how your sales become payouts.', 'payment/seller-payment']
  ]
}

function readTopic() {
  selection.value = new URLSearchParams(location.search).get('topic') || ''
}
onMounted(() => {
  readTopic()
  window.addEventListener('popstate', readTopic)
  if (/Mac|iPhone|iPad/.test(navigator.platform)) shortcut.value = '⌘'
  try {
    if (sessionStorage.getItem('guide-role') === 'Seller') role.value = 'Seller'
  } catch { /* Storage may be disabled. */ }
})
onUnmounted(() => window.removeEventListener('popstate', readTopic))
function chooseRole(name) {
  role.value = name
  try { sessionStorage.setItem('guide-role', name) } catch { /* Keep in memory. */ }
}
async function choose(title) {
  selection.value = title
  filter.value = ''
  history.pushState(history.state, '', selected.value?.url || withBase('/'))
  await nextTick()
  heading.value.focus({ preventScroll: true })
  heading.value.scrollIntoView({ block: 'start' })
}
function search() {
  document.querySelector('.VPNavBar .DocSearch-Button')?.click()
}
</script>

<template>
  <main class="help">
    <header class="hero">
      <div class="eyebrow">Multivendor Marketplace for Shopify</div>
      <h1>Marketplace <span>Help Center</span></h1>
      <p>Find step-by-step guides to set up, sell on and manage your marketplace.</p>
      <button class="global-search" @click="search">
        <span class="magnifier" aria-hidden="true"></span>Search all guides…
        <kbd>{{ shortcut }} K</kbd>
      </button>
      <div class="quick">
        Popular
        <a :href="path('seller/seller-guide')">Seller signup</a>
        <a :href="path('products/add-products')">Add products</a>
        <a :href="path('payment/seller-payment')">Payouts</a>
        <a href="#video-guides">Video guides</a>
      </div>
    </header>
    <div class="directory">
      <nav class="categories" aria-label="Topics">
        <div class="guide-search">
          <span class="magnifier" aria-hidden="true"></span>
          <input v-model="filter" aria-label="Filter categories" placeholder="Filter categories" type="search" @keydown.esc="filter = ''">
        </div>
        <button :aria-pressed="!selected" @click="choose('')"><i class="glyph" style="--symbol:var(--icon-overview)"></i>All topics</button>
        <button v-for="t in visible" :key="t.title" :aria-pressed="selected === t" @click="choose(t.title)">
          <i class="glyph" :style="{ '--symbol': 'var(--icon-' + t.icon + ')' }"></i>{{ t.title }}
        </button>
        <p v-if="!visible.length" role="status">No matching categories</p>
      </nav>
      <section>
        <select aria-label="Choose a topic" :value="selected?.title || ''" @change="choose($event.target.value)">
          <option value="">All topics</option>
          <option v-for="t in topics" :key="t.title">{{ t.title }}</option>
        </select>
        <button v-if="selected" class="back" @click="choose('')">← All topics</button>
        <h2 ref="heading" tabindex="-1">{{ selected?.title || 'Browse by topic' }}</h2>
        <div v-if="selected" class="cards guide-cards">
          <a v-for="g in selected.guides" :key="g.href" :href="g.href" class="tile">
            <i class="glyph" :style="{ '--symbol': 'var(--icon-' + selected.icon + ')' }"></i>
            <span class="copy">
              <strong>{{ g.text }}</strong>
              <small v-if="g.parents.length > 1">{{ g.parents.slice(1).join(' › ') }}</small>
            </span>
            <span class="arrow" aria-hidden="true">→</span>
          </a>
        </div>
        <div v-else class="cards">
          <button v-for="t in visible" :key="t.title" class="tile" @click="choose(t.title)">
            <i class="glyph" :style="{ '--symbol': 'var(--icon-' + t.icon + ')' }"></i>
            <span class="copy"><strong>{{ t.title }}</strong>{{ t.description }}
              <small>{{ t.guides.length }} {{ t.guides.length === 1 ? 'guide' : 'guides' }}</small>
            </span>
            <span class="arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </section>
    </div>
    <VideoGuides />
    <section class="roles">
      <div>
        <h2>Guides by role</h2>
        <div class="switch">
          <button v-for="(_, name) in roles" :key="name" :aria-pressed="name === role" @click="chooseRole(name)">{{ name }}</button>
        </div>
        <Storefront />
      </div>
      <div class="cards">
        <a v-for="[icon,title,description,slug] in roles[role]" :key="title" class="tile" :href="path(slug)">
          <i class="glyph" :style="{ '--symbol': 'var(--icon-' + icon + ')' }"></i>
          <span class="copy"><strong>{{ title }}</strong>{{ description }}</span>
        </a>
      </div>
    </section>
  </main>
</template>
