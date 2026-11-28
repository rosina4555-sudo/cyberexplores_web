<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

defineProps({
  items: { type: Array, required: true },
})

const loop = ref(null)
const held = ref(false)
const seen = ref(false)
const hovering = ref(false)
const focusing = ref(false)
const running = ref(false)
let reduce = null
let io = null

function sync() {
  const reduced = reduce && reduce.matches
  running.value = seen.value && !hovering.value && !focusing.value && !held.value && !reduced
}

function onToggle() {
  held.value = !held.value
  sync()
}

onMounted(() => {
  reduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduce.addEventListener('change', sync)
  const el = loop.value
  if (el) {
    el.addEventListener('pointerenter', () => { hovering.value = true; sync() })
    el.addEventListener('pointerleave', () => { hovering.value = false; sync() })
    el.addEventListener('focusin', () => { focusing.value = true; sync() })
    el.addEventListener('focusout', () => { focusing.value = false; sync() })
    io = new IntersectionObserver((entries) => {
      seen.value = entries[0].isIntersecting
      sync()
    })
    io.observe(el)
  }
  sync()
})

onBeforeUnmount(() => {
  if (io) io.disconnect()
  if (reduce) reduce.removeEventListener('change', sync)
})
</script>

<template>
  <div ref="loop" class="ticker" data-loop :class="{ 'is-running': running }">
    <div class="container ticker__row">
      <span class="ticker__label">Breaking</span>
      <div class="ticker__viewport">
        <div class="ticker__track">
          <span v-for="item in items" :key="item.slug" class="ticker__item">
            <RouterLink :to="`/article/${item.slug}`">{{ item.title }}</RouterLink>
          </span>
          <span v-for="item in items" :key="`${item.slug}-dup`" class="ticker__item" aria-hidden="true">
            <RouterLink :to="`/article/${item.slug}`" tabindex="-1">{{ item.title }}</RouterLink>
          </span>
        </div>
      </div>
      <button class="ticker__toggle" type="button" data-loop-toggle @click="onToggle">
        {{ held ? 'Play' : 'Pause' }}
      </button>
    </div>
  </div>
</template>
