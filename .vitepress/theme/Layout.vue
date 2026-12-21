<script setup>
import DefaultTheme from 'vitepress/theme'
import { computed, onMounted } from 'vue'
import { useData } from 'vitepress'
import MenuSearch from './MenuSearch.vue'
import ImageViewer from './ImageViewer.vue'
import { useTopics } from './topics'

const { Layout } = DefaultTheme
const { page } = useData()
const topics = useTopics()
const current = computed(() => topics.value.flatMap(t => t.guides)
  .find(g => g.href === '/' + page.value.relativePath.replace(/index\.md$/, '').replace(/\.md$/, '.html')))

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
    <template #sidebar-nav-before><MenuSearch sidebar /></template>
    <template #nav-bar-content-before><MenuSearch v-if="page.relativePath === 'index.md'" top /></template>
    <template #nav-screen-content-before><MenuSearch /></template>
    <template #doc-before>
      <nav class="crumbs" aria-label="Breadcrumb">
        <a href="/">All guides</a>
        <template v-if="current">
          <a :href="current.topicUrl">{{ current.parents[0] }}</a>
          <span v-for="parent in current.parents.slice(1)" :key="parent">{{ parent }}</span>
        </template>
        <span aria-current="page">{{ current?.text || page.title }}</span>
      </nav>
    </template>
    <template #layout-bottom><ImageViewer /></template>
    <template #nav-bar-content-after>
      <div id="google_translate_element"></div>
    </template>
  </Layout>
</template>