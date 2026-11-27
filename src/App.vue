<script setup>
import { computed } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import SiteHeader from './components/SiteHeader.vue'

const route = useRoute()
const showChrome = computed(() => !route.path.startsWith('/admin'))
</script>

<template>
  <a v-if="showChrome" class="skip" href="#main">Skip to content</a>
  <SiteHeader v-if="showChrome" />
  <RouterView />
</template>
