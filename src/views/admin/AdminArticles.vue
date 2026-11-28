<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { articles, categoryOf } from '../../data/articles'
import { statusList, statuses } from '../../data/admin'

const loading = ref(true)
const filter = ref('All')

onMounted(() => {
  window.setTimeout(() => { loading.value = false }, 450)
})

const rows = computed(() => {
  const list = filter.value === 'All'
    ? articles
    : articles.filter((a) => statuses[a.slug] === filter.value)
  return list.map((a) => ({ ...a, status: statuses[a.slug], section: categoryOf(a)?.name }))
})

const filterLabel = computed(() => filter.value.toLowerCase())
</script>

<template>
  <div>
    <div class="admin__top">
      <div>
        <h1>Articles</h1>
        <p class="admin__sub">Draft, scheduled and published copy in one table</p>
      </div>
      <RouterLink class="btn btn--small" to="/admin/compose">New article</RouterLink>
    </div>

    <div class="filters" role="group" aria-label="Filter by status">
      <button
        v-for="s in ['All', ...statusList]"
        :key="s"
        class="filter"
        type="button"
        :aria-pressed="filter === s"
        @click="filter = s"
      >{{ s }}</button>
    </div>

    <div class="admin-table-wrap mt-xl">
      <template v-if="loading">
        <p class="admin__sub" role="status">Loading the article list…</p>
        <div v-for="n in 4" :key="n" class="skeleton-row" aria-hidden="true">
          <div class="skeleton-bar"></div>
          <div class="skeleton-bar"></div>
          <div class="skeleton-bar"></div>
        </div>
      </template>

      <table v-else-if="rows.length">
        <thead>
          <tr>
            <th scope="col">Headline</th>
            <th scope="col">Section</th>
            <th scope="col">Author</th>
            <th scope="col">Status</th>
            <th scope="col">Dated</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in rows" :key="a.slug">
            <td><RouterLink :to="`/article/${a.slug}`">{{ a.title }}</RouterLink></td>
            <td data-label="Section">{{ a.section }}</td>
            <td data-label="Author">{{ a.author }}</td>
            <td data-label="Status"><span class="chip" :class="`chip--${a.status.toLowerCase()}`">{{ a.status }}</span></td>
            <td class="num" data-label="Dated"><time :datetime="a.date">{{ a.date }}</time></td>
          </tr>
        </tbody>
      </table>

      <div v-else class="empty-state">
        <h2>No {{ filterLabel }} articles</h2>
        <p>Nothing sits in that state right now. Switch the filter, or start a new piece.</p>
        <RouterLink class="btn btn--secondary" to="/admin/compose">Compose an article</RouterLink>
      </div>
    </div>
  </div>
</template>
