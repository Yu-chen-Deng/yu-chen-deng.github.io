<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const defaultSize = 18
const size = ref(defaultSize)
const open = ref(false)
const control = ref(null)
const trigger = ref(null)

const resetTextStyle = () => {
  const { style } = document.documentElement
  style.removeProperty('--site-font-size')
  style.removeProperty('--site-letter-spacing')
}

const changeSize = (event) => {
  size.value = event.target.valueAsNumber
  const offset = size.value - defaultSize
  if (offset === 0) {
    resetTextStyle()
    return
  }

  const { style } = document.documentElement
  style.setProperty('--site-font-size', `${size.value}px`)
  style.setProperty('--site-letter-spacing', `${offset * (offset < 0 ? 0.009 : 0.014)}em`)
}

const closeOnOutsideClick = (event) => {
  if (!control.value?.contains(event.target)) open.value = false
}

const closeOnEscape = () => {
  if (!open.value) return
  open.value = false
  trigger.value?.focus()
}

onMounted(() => {
  document.addEventListener('pointerdown', closeOnOutsideClick)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOnOutsideClick)
  resetTextStyle()
})
</script>

<template>
  <div ref="control" class="text-size-control" @keydown.esc="closeOnEscape">
    <button
      ref="trigger"
      class="text-size-button"
      type="button"
      aria-label="Text size and spacing"
      aria-controls="text-size-panel"
      :aria-expanded="open"
      @click="open = !open"
    >
      <span class="text-size-icon" aria-hidden="true"><span>A</span><span>A</span></span>
    </button>
    <div v-show="open" id="text-size-panel" class="text-size-panel">
      <span class="small-a" aria-hidden="true">A</span>
      <input
        type="range"
        min="16"
        max="20"
        step="any"
        :value="size"
        aria-label="Text size and spacing"
        @input="changeSize"
      >
      <span class="large-a" aria-hidden="true">A</span>
    </div>
  </div>
</template>

<style scoped>
.text-size-control {
  position: relative;
  flex-shrink: 0;
}

.text-size-button {
  border: 0;
  padding: 2px 6px;
  background: none;
  color: inherit;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
}

.text-size-icon {
  display: inline-flex;
  align-items: baseline;
  font-size: 18px;
  line-height: 1;
  letter-spacing: normal;
}

.text-size-icon span:first-child {
  margin-inline-end: -2px;
  font-size: 12px;
}

.text-size-panel {
  position: absolute;
  z-index: 1;
  inset-block-start: calc(100% + 8px);
  inset-inline-end: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border: 1px solid var(--color-text-primary);
  background: var(--color-background);
  line-height: 1;
}

.text-size-panel input {
  width: 108px;
  margin: 0;
  accent-color: var(--color-text-primary);
  cursor: pointer;
}

.small-a { font-size: 12px; }
.large-a { font-size: 20px; }
</style>
