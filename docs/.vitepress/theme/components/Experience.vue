<script setup>
import { withBase } from 'vitepress'
import { onBeforeUnmount, onMounted, ref } from 'vue'
import experiences from '../../../data/experiences.json'

const experienceColumns = ['left', 'right'].map(column => {
  const entries = experiences.filter(entry => entry.column === column)
  return { column, entries, visible: entries.some(entry => entry.hidden !== true) }
})
const hasVisibleExperiences = experienceColumns.some(({ visible }) => visible)

const experienceSection = ref(null)
let experienceObserver

const fitExperienceDates = () => {
  const section = experienceSection.value
  if (!section) return

  section.classList.add('experience-dates-inline')
  const headings = section.querySelectorAll('.experience-heading:has(.experience-date)')
  const allDatesFit = [...headings].every(heading => heading.scrollWidth <= heading.clientWidth)
  section.classList.toggle('experience-dates-inline', allDatesFit)
}

onMounted(() => {
  if (!experienceSection.value) return
  experienceObserver = new ResizeObserver(fitExperienceDates)
  experienceObserver.observe(experienceSection.value)
  fitExperienceDates()
  document.fonts.ready.then(fitExperienceDates)
})

onBeforeUnmount(() => experienceObserver?.disconnect())
</script>

<template>
  <section v-show="hasVisibleExperiences" ref="experienceSection" class="background-section">
    <h2>Experience</h2>
    <div class="background-columns">
      <ul v-for="{ column, entries, visible } in experienceColumns" v-show="visible" :key="column" :class="`experience-column-${column}`">
        <li v-for="entry in entries" v-show="entry.hidden !== true" :key="entry.id" class="experience-entry">
          <img v-if="entry.logo" class="experience-logo" :class="{ 'experience-logo-round': entry.roundLogo }" :src="withBase(entry.logo)" alt="">
          <div class="experience-content">
            <div class="experience-heading">
              <strong>{{ entry.name }}</strong>
              <span v-if="entry.date" class="experience-date">{{ entry.date }}</span>
            </div>
            <p class="experience-detail">{{ entry.description }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
.background-columns {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 20px;
}

.background-section h2 {
  margin: 0 0 8px;
  font-size: 1.125rem;
}

.background-section ul {
  display: grid;
  align-content: start;
  gap: 14px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.experience-column-right {
  grid-column: 2;
}

.experience-entry {
  --experience-name-line: 1.17rem;
  --experience-date-line: 1.04rem;
  --experience-detail-line: 1.2rem;
  --experience-line-gap: 2px;
  --experience-logo-size: calc(var(--experience-name-line) + var(--experience-detail-line) + var(--experience-line-gap));
  display: grid;
  grid-template-columns: var(--experience-logo-size) minmax(0, 1fr);
  align-items: center;
  column-gap: 10px;
  font-size: 0.9rem;
  line-height: var(--experience-name-line);
}

.background-section:not(.experience-dates-inline) .experience-entry:has(.experience-date) {
  --experience-logo-size: calc(var(--experience-name-line) + var(--experience-date-line) + var(--experience-detail-line) + 2 * var(--experience-line-gap));
}

.experience-content {
  grid-column: 2;
  display: grid;
  gap: var(--experience-line-gap);
}

.experience-date {
  color: var(--color-text-secondary);
  font-size: 0.8rem;
  line-height: var(--experience-date-line);
}

.experience-heading {
  min-width: 0;
  display: grid;
  gap: var(--experience-line-gap);
}

.experience-dates-inline .experience-heading:has(.experience-date) {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
}

.experience-dates-inline .experience-heading:has(.experience-date) > * {
  flex: none;
  white-space: nowrap;
}

.experience-detail {
  margin: 0;
  font-size: 0.8rem;
  line-height: var(--experience-detail-line);
}

.experience-logo {
  width: var(--experience-logo-size);
  height: var(--experience-logo-size);
  object-fit: contain;
}

.experience-logo-round {
  border-radius: 50%;
}

@media (orientation: portrait) {
  .background-columns {
    grid-template-columns: 1fr;
    gap: 14px;
  }

  .experience-column-right {
    grid-column: 1;
  }

  .background-section:not(.experience-dates-inline) .experience-entry:has(.experience-date) {
    --experience-name-line: 1.12rem;
    --experience-date-line: 1rem;
    --experience-detail-line: 1.1rem;
    --experience-line-gap: 0px;
  }
}
</style>
