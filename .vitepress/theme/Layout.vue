<script setup>
import DefaultTheme from 'vitepress/theme'
import { computed, onMounted, ref, watch } from 'vue'
import { useData, useRoute, withBase } from 'vitepress'

const { theme } = useData()
const route = useRoute()
const query = ref('')
watch(() => route.path, () => { query.value = '' })

function guides(items, section = '') {
  return items.flatMap(item => [
    ...(item.link ? [{ ...item, section }] : []),
    ...guides(item.items || [], item.text)
  ])
}

function guideUrl(link) {
  return withBase(link.endsWith('/') || link.endsWith('.html') ? link : link + '.html')
}

const results = computed(() => {
  const term = query.value.trim().toLowerCase()
  if (!term) return []
  return guides(theme.value.sidebar['/zenith/'] || []).filter(item =>
    (item.section + ' ' + item.text).toLowerCase().includes(term)
  )
})

const { Layout } = DefaultTheme

onMounted(() => {
  if (!document.getElementById('google-translate-script')) {
    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages:'af,sq,ar,hy,az,eu,be,bn,bs,bg,ca,ceb,ny,zh-CN,zh-TW,hr,cs,da,nl,en,eo,et,tl,fi,fr,gl,ka,de,el,gu,ht,ha,haw,he,hi,hmn,hu,is,id,ga,it,ja,jw,kn,kk,km,ko,ku,ky,lo,la,lv,lt,lb,mk,mg,ms,ml,mt,mi,mr,mn,my,ne,no,ps,fa,pl,pt,pa,ro,ru,sm,gd,sr,st,sn,sd,si,sk,sl,so,es,su,sw,sv,tg,ta,te,th,tr,uk,ur,uz,vi,cy,xh,yi,yo,zu',
          layout:
            window.google.translate.TranslateElement.InlineLayout.SIMPLE,
        },
        'google_translate_element'
      )
    }

    const script = document.createElement('script')
    script.id = 'google-translate-script'
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    script.async = true

    document.body.appendChild(script)
  }
})
</script>

<template>
  <Layout>
    <template #sidebar-nav-before>
      <label class="guide-search">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
        </svg>
        <input v-model="query" type="search" placeholder="Search guides" aria-label="Search guides" @keydown.esc.stop="query = ''">
      </label>
      <div v-if="query.trim()" class="guide-results">
        <p role="status">{{ results.length }} matching guides</p>
        <a v-for="(item, i) in results" :key="i" :href="guideUrl(item.link)" @click="query = ''">
          <small>{{ item.section }}</small>{{ item.text }}
        </a>
      </div>
    </template>
    <template #nav-bar-content-after>
      <div id="google_translate_element"></div>
    </template>
  </Layout>
</template>