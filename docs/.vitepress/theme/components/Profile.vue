<script setup>
import { ref } from 'vue'

const props = defineProps({
  data: {
    type: Object,
    required: true
  }
})

const currentLang = ref('en')

const switchLanguage = (lang) => {
  currentLang.value = lang
}
</script>

<template>
  <div class="profile" :class="{ 'profile-with-cover': data.image }">
    <div class="post-content profile-content">
      <div class="profile-title">
        <span v-if="currentLang === 'en'">{{ data.title }}</span>
        <span v-else>{{ data.title_zh }}</span>

        <div class="switch-lang">
          <a href="javascript:;" @click="switchLanguage('en')">[EN]</a>
          |
          <a href="javascript:;" @click="switchLanguage('zh')">[中]</a>
        </div>
      </div>

      <div class="profile-body">
        <div v-if="currentLang === 'en'" v-html="data.body"></div>
        <div v-else v-html="data.body_zh"></div>
      </div>

      <div class="profile-link" v-if="data.links">
        <span><b>Links: </b></span>
        <template v-for="(link, key) in data.links" :key="key">
          <a :href="link" target="_blank">{{ key }}</a>
        </template>
      </div>
    </div>

    <div v-if="$slots.default" class="profile-extra">
      <slot />
    </div>

    <div v-if="data.image" class="profile-image">
      <img :src="data.image" alt="Black-and-white photograph by a lake">
    </div>
  </div>
</template>

<style scoped>
/* 还原 profile.styl */
.profile {
  margin-top: 56px; /* $margin-primary */
  padding-bottom: 12px; /* $margin-m-1 */
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  align-items: start;
  border-bottom: 1px solid var(--color-divider);
  gap: 20px;
}

.profile-with-cover {
  grid-template-columns: minmax(0, 1fr) minmax(0, 35%);
  column-gap: clamp(12px, 3vw, 28px);
}

.profile-image {
  grid-area: 1 / 2;
  align-self: stretch;
  position: relative;
}

.profile-extra {
  grid-column: 1 / -1;
}

.profile-image img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  border-radius: 2px;
  object-fit: cover;
}

/* 标题样式 - 还原 text-style(heading-h1) */
.profile-title {
  font-size: 2rem; /* ~28px */
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: 8px; /* $margin-m-0 */
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  flex-direction: column-reverse;
}

/* 语言切换按钮 */
.switch-lang {
  font-size: 0.875rem;
  font-weight: 400;
  color: var(--color-text-secondary);
}

.switch-lang a {
  cursor: pointer;
  color: var(--color-text-primary);
  margin: 0 2px;
}
.switch-lang a:hover {
  opacity: 0.6;
}

/* 正文样式 - 还原 text-style(body-default) */
.profile-body {
  font-size: 1rem;
  line-height: 1.6;
}

/* 针对正文内部 p 标签的样式 */
:deep(.profile-body p) {
  margin-top: 8px;
  margin-bottom: 8px;
  text-indent: 0; /* 原版 styling 有 2em 缩进，现代网页通常不缩进，如果需要可改为 2em */
}

/* 链接样式 - 还原 text-style(header) */
.profile-link {
  font-size: 0.875rem; /* ~14px */
  font-weight: 500;
  line-height: 1.5;
  margin-bottom: 12px;
}

.profile-link a {
  margin-right: 8px;
  text-decoration: none;
  border-bottom: 1px solid transparent;
  transition: border-bottom 0.2s;
}

.profile-link a:hover {
  border-bottom: 1px solid currentColor;
}

@media (max-width: 688px) and (orientation: portrait) {
  .profile-with-cover {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: none;
  }

  .profile-image {
    display: none;
  }

  .profile-title {
    flex-direction: row;
    gap: 4px 10px;
  }

  .switch-lang {
    white-space: nowrap;
  }
}
</style>
