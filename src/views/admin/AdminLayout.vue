<script setup>
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()

const nav = [
  { to: '/admin', label: 'Dashboard', exact: true },
  { to: '/admin/articles', label: 'Articles' },
  { to: '/admin/compose', label: 'Compose' },
  { to: '/admin/subscribers', label: 'Subscribers' },
]

function isCurrent(item) {
  if (item.exact) return route.path === item.to
  return route.path.startsWith(item.to)
}
</script>

<template>
  <div class="admin">
    <aside class="admin__side">
      <RouterLink class="admin__brand" to="/">
        CYBEREXPLORES
        <span>Newsroom desk</span>
      </RouterLink>
      <ul class="admin__nav">
        <li v-for="item in nav" :key="item.to">
          <RouterLink :to="item.to" :aria-current="isCurrent(item) ? 'page' : undefined">
            {{ item.label }}
          </RouterLink>
        </li>
      </ul>
      <RouterLink class="nav__action" to="/">View the paper</RouterLink>
    </aside>
    <div class="admin__main">
      <RouterView />
    </div>
  </div>
</template>
