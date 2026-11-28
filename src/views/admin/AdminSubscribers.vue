<script setup>
import { computed, ref } from 'vue'
import { subscribers } from '../../data/admin'

const query = ref('')

const rows = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return subscribers
  return subscribers.filter(
    (s) => s.email.includes(q) || s.section.toLowerCase().includes(q) || s.state.toLowerCase().includes(q),
  )
})
</script>

<template>
  <div>
    <div class="admin__top">
      <div>
        <h1>Subscribers</h1>
        <p class="admin__sub">Everyone on the morning briefing, with their section</p>
      </div>
    </div>

    <div class="admin-field admin-search">
      <label for="sub-search">Find a subscriber</label>
      <input id="sub-search" v-model="query" type="search" placeholder="Email, section or state" autocomplete="off" />
    </div>

    <div class="admin-table-wrap mt-xl">
      <table v-if="rows.length">
        <thead>
          <tr>
            <th scope="col">Email</th>
            <th scope="col">Section</th>
            <th scope="col">State</th>
            <th scope="col">Since</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="s in rows" :key="s.email">
            <td>{{ s.email }}</td>
            <td data-label="Section">{{ s.section }}</td>
            <td data-label="State"><span class="chip">{{ s.state }}</span></td>
            <td class="num" data-label="Since"><time :datetime="s.since">{{ s.since }}</time></td>
          </tr>
        </tbody>
      </table>

      <div v-else class="empty-state">
        <h2>No subscriber matches “{{ query }}”</h2>
        <p>Try part of an address, a section name, or the state you are looking for.</p>
        <button class="btn btn--secondary" type="button" @click="query = ''">Show everyone</button>
      </div>
    </div>
  </div>
</template>
