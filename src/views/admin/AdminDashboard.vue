<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { articles, categoryOf } from '../../data/articles'
import { statusCounts, statuses } from '../../data/admin'

const counts = statusCounts()
const total = articles.length

const recent = computed(() => articles.slice(0, 5))
</script>

<template>
  <div>
    <div class="admin__top">
      <div>
        <h1>Dashboard</h1>
        <p class="admin__sub">Friday, 27 November 2026 · the desk at a glance</p>
      </div>
      <RouterLink class="btn btn--small" to="/admin/compose">New article</RouterLink>
    </div>

    <div class="stats">
      <div>
        <b class="num">{{ counts.Published }}</b>
        <span>Published</span>
      </div>
      <div>
        <b class="num">{{ counts.Scheduled }}</b>
        <span>Scheduled</span>
      </div>
      <div>
        <b class="num">{{ counts.Draft }}</b>
        <span>Drafts</span>
      </div>
      <div>
        <b class="num">{{ total }}</b>
        <span>Articles in the system</span>
      </div>
    </div>

    <h2 class="section-head">Recent on the desk</h2>
    <div class="admin-table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col">Headline</th>
            <th scope="col">Section</th>
            <th scope="col">Status</th>
            <th scope="col">Dated</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="a in recent" :key="a.slug">
            <td><RouterLink :to="`/article/${a.slug}`">{{ a.title }}</RouterLink></td>
            <td data-label="Section">{{ categoryOf(a)?.name }}</td>
            <td data-label="Status"><span class="chip" :class="`chip--${statuses[a.slug].toLowerCase()}`">{{ statuses[a.slug] }}</span></td>
            <td class="num" data-label="Dated"><time :datetime="a.date">{{ a.date }}</time></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
