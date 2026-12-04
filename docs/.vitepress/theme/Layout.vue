<script setup>
import { useData, useRoute, withBase } from 'vitepress'
import { computed, ref, onMounted } from 'vue'
import ContextMenu from './components/ContextMenu.vue'
import TextSizeControl from './components/TextSizeControl.vue'

const { site, theme, page } = useData()
const route = useRoute()

const isArticlePage = computed(() =>
  route.path.startsWith('/archive/') && route.path !== '/archive/'
)

const isDark = ref(false)
const isMenuOpen = ref(false)

const isNight = () => {
  const hour = new Date().getHours()
  return hour >= 19 || hour < 6
}

onMounted(() => {
  const saved = localStorage.getItem('theme')
  if (saved) {
    isDark.value = saved === 'dark'
  } else {
    isDark.value = isNight()
  }
  applyTheme()
})

const toggleTheme = () => {
  isDark.value = !isDark.value
  localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
  applyTheme()
}

const applyTheme = () => {
  if (isDark.value) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}

</script>

<template>
  <div class="mask-border"></div>

  <div class="wrapper">
    
    <header class="header">
      <div class="flex-container">
        <div class="header-inner">
          <div class="site-brand-container">
            <a class="site-brand" href="javascript:void(0);" @click="toggleTheme">
              <span id="brand-name">{{ site.title }} | {{ isDark ? '&nbsp;☽︎' : '☀' }}</span>
            </a>
          </div>
          
          <button id="menu-btn" class="menu-btn" type="button" aria-label="Menu" :aria-expanded="isMenuOpen" @click="toggleMenu">
            <span class="menu-btn-label" aria-hidden="true">{{ isMenuOpen ? '▲' : 'Menu' }}</span>
            <span class="menu-btn-icon" aria-hidden="true"></span>
          </button>

          <nav class="site-nav">
            <ul class="menu-list" :class="{ active: isMenuOpen }">
              <li v-for="item in theme.nav" :key="item.text" class="menu-item">
                <a :href="withBase(item.link)">{{ item.text }}</a>
              </li>
            </ul>
          </nav>
          <TextSizeControl />
        </div>
      </div>
    </header>

    <main class="main" :class="{ 'main-not-found': page.isNotFound }">
      <div v-if="page.isNotFound" class="not-found">
        <p class="not-found-code">404</p>
        <h1>Page not found</h1>
        <p class="not-found-description">The page you're looking for doesn't exist or has moved.</p>
        <a class="not-found-link" :href="withBase('/')">Back to home</a>
      </div>
      <div v-else class="flex-container">
        <div class="vp-doc" :class="{ 'markdown-body': isArticlePage }">
          <Content :key="route.path" />
        </div>
      </div>
    </main>

    <footer class="footer">
      <div class="flex-container">
        <div class="footer-text">
          <p v-if="theme.footer?.copyright">
            {{ theme.footer.copyright }}
          </p>
        </div>
      </div>
    </footer>

  </div>
  <ContextMenu />
</template>
