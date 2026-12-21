<script setup>
import { computed, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { useTopics } from './topics'

const props = defineProps({ top: Boolean, sidebar: Boolean })
const topics = useTopics()
const { theme } = useData()
const route = useRoute()
const query = ref('')
const input = ref()
const term = computed(() => query.value.trim().toLowerCase())
const matches = text => text.toLowerCase().includes(term.value)
const groups = computed(() => {
  const sections = new Map()
  for (const topic of topics.value) {
    for (const guide of topic.guides) {
      if (!matches(guide.text) && !guide.parents.some(matches)) continue
      const name = guide.parents.join(' › ')
      if (!sections.has(name)) sections.set(name, [])
      sections.get(name).push(guide)
    }
  }
  if (!props.sidebar) {
    const links = theme.value.nav.filter(n => matches(n.text))
    if (links.length) sections.set('Links', links.map(n => ({ text: n.text, href: n.link })))
  }
  return sections
})
watch(() => route.path, () => query.value = '')
function clear() {
  query.value = ''
  input.value.focus()
}
function leave(event) {
  if (props.top && !event.currentTarget.contains(event.relatedTarget)) query.value = ''
}
</script>

<template>
  <div class="menu-filter" :class="{ top, filtering: term }" @focusout="leave" @keydown.esc.stop="clear">
    <div class="guide-search">
      <span class="magnifier" aria-hidden="true"></span>
      <input ref="input" v-model="query" placeholder="Search menu" aria-label="Search menu">
      <button v-if="query" aria-label="Clear menu search" @click="clear">×</button>
    </div>
    <div v-if="term" class="guide-results">
      <p v-if="!groups.size" role="status">No matching menu items</p>
      <div v-for="[name, links] in groups" :key="name">
        <strong>{{ name }}</strong>
        <a v-for="item in links" :key="item.href" :href="item.href" @click="query = ''">{{ item.text }}</a>
      </div>
    </div>
  </div>
</template>
