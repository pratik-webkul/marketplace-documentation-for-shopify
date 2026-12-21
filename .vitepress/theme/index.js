import ReadingProgress from './ReadingProgress.vue'
import DefaultTheme from 'vitepress/theme'
import Layout from './Layout.vue'
import './style.css'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ReadingProgress', ReadingProgress)
  }
}