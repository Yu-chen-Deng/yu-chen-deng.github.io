---
layout: doc
title: Home
profile:
  image: /profile_cover.png
  title: About me
  title_zh: 关于我
  body: |
    <p>Here is Yuchen Deng (Kieth, 邓宇宸). I am a senior at the School of Computer and Information Science at Southwest University. My research interests revolve around Spatial/Embodied Intellenge and Extended Reality. If you are interested in any aspect of me, I would love to chat/collaborate, please email me at - ydeng714 AT gmail DOT com</p>
  body_zh: |
    <p>你好，我是邓宇宸，目前是西南大学的在读学生。我的研究兴趣包括空间/具身智能和扩展现实。如果您对我的工作或其他相关领域有兴趣，我非常期待有机会与您进一步交流，欢迎随时通过 ydeng714@gmail.com 与我联系。</p>
---

<script setup>
import { useData } from 'vitepress'
import Experience from './.vitepress/theme/components/Experience.vue'

const { frontmatter } = useData()
</script>

<PersonalInfo />

<Profile :data="frontmatter.profile">
  <Experience />
</Profile>

<News :limit="8" />

<ProjectList :onlyHome="true" />

<Activity />
