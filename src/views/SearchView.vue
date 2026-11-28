<script setup>
import { computed, ref, watch } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import NewsletterBand from '../components/NewsletterBand.vue'
import PhotoFrame from '../components/PhotoFrame.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { articles, categoryOf, categories, photos } from '../data/articles'

const route = useRoute()
const router = useRouter()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const activeCat = ref(typeof route.query.cat === 'string' ? route.query.cat : '')

watch([query, activeCat], ([q, cat]) => {
  router.replace({
    path: '/search',
    query: { ...(q ? { q } : {}), ...(cat ? { cat } : {}) },
  })
})

const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return articles.filter((a) => {
    const inCat = !activeCat.value || a.category === activeCat.value
    if (!inCat) return false
    if (!q) return true
    const hay = `${a.title} ${a.deck} ${a.author} ${categoryOf(a)?.name ?? ''}`.toLowerCase()
    return hay.includes(q)
  })
})

const hasQuery = computed(() => query.value.trim().length > 0 || activeCat.value.length > 0)

function setCategory(slug) {
  activeCat.value = activeCat.value === slug ? '' : slug
}

function clearFilters() {
  query.value = ''
  activeCat.value = ''
}
</script>

<template>
  <div>
    <main id="main">
      <div class="container page-head">
        <div class="page-head__inner">
          <nav class="crumbs" aria-label="Breadcrumb">
            <RouterLink to="/">Home</RouterLink>
            <span aria-hidden="true">/</span>
            <span>Search</span>
          </nav>
          <h1>Search the paper</h1>

          <form class="search-form" role="search" @submit.prevent>
            <label class="visually-hidden" for="search-input">Search stories</label>
            <input
              id="search-input"
              v-model="query"
              type="search"
              name="q"
              placeholder="Headlines, authors, sections"
              autocomplete="off"
            />
            <button class="btn" type="submit">Search</button>
          </form>
        </div>
      </div>

      <section class="section container" aria-label="Filter by section">
        <div class="filters" role="group" aria-label="Filter by section">
          <button
            v-for="c in categories"
            :key="c.slug"
            class="filter"
            type="button"
            :aria-pressed="activeCat === c.slug"
            @click="setCategory(c.slug)"
          >{{ c.name }}</button>
        </div>
      </section>

      <section class="section container" aria-labelledby="results-head">
        <h2 id="results-head" class="section-head">
          {{ hasQuery ? `${results.length} ${results.length === 1 ? 'story' : 'stories'}` : 'Everything this week' }}
        </h2>

        <ul v-if="results.length" class="story-rows">
          <li v-for="a in results" :key="a.slug">
            <RouterLink
              class="story-row"
              :class="a.image ? 'story-row--thumb' : ''"
              :to="`/article/${a.slug}`"
            >
              <PhotoFrame
                v-if="a.image"
                frame-class="story-row__thumb"
                :photo="photos[a.image]"
                :alt="a.title"
                sizes="112px"
              />
              <span class="story-row__main">
                <span class="meta"><span>{{ categoryOf(a)?.name }}</span></span>
                <span class="story-row__title">{{ a.title }}</span>
              </span>
              <time class="story-row__date agate" :datetime="a.date">{{ a.dateLabel.split(', ')[1] }}</time>
            </RouterLink>
          </li>
        </ul>

        <div v-else class="empty-state">
          <h2>Nothing matched{{ query ? ` “${query}”` : '' }}</h2>
          <p>Try a shorter word, or clear the filters and browse the sections.</p>
          <button class="btn btn--secondary" type="button" @click="clearFilters">Clear the search</button>
        </div>
      </section>

      <section id="newsletter" class="band-ink" aria-labelledby="news-head">
        <div class="container band-ink__grid">
          <div class="band-ink__text">
            <h2 id="news-head" class="section-head">The morning briefing</h2>
            <p>One email with the day’s lead story and three you missed. No pitch, no list rental.</p>
          </div>
          <NewsletterBand class="band-ink__form" />
        </div>
      </section>
    </main>

    <SiteFooter />
  </div>
</template>
