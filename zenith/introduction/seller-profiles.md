---
layout: page
search: false
head:
  - - meta
    - name: robots
      content: noindex
---

<script setup>
import { onMounted } from 'vue'
import { withBase } from 'vitepress'

onMounted(() => {
  window.location.replace(withBase('/zenith/introduction/storefront-links.html') + window.location.search + window.location.hash)
})
</script>

[Open the combined seller listings, profiles and storefront links guide](./storefront-links)
