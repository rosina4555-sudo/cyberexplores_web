<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import NewsletterBand from '../components/NewsletterBand.vue'
import PhotoFrame from '../components/PhotoFrame.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { byCategory, bySlug, categoryOf, categories, photos, uniqueCredits } from '../data/articles'

const route = useRoute()

const category = computed(() => categories.find((c) => c.slug === route.params.slug))
const all = computed(() => (category.value ? byCategory(category.value.slug) : []))
const featured = computed(() => all.value[0])
const rest = computed(() => all.value.slice(1))

const shown = ref(2)
const visible = computed(() => rest.value.slice(0, shown.value))
const hidden = computed(() => rest.value.length - visible.value)

const credits = computed(() => (featured.value?.image ? uniqueCredits([featured.value.slug]) : []))

function loadMore() {
  shown.value += 2
}
</script>

<template>
  <div>
    <main id="main">
      <template v-if="category">
        <div class="container page-head">
          <div class="page-head__inner">
            <nav class="crumbs" aria-label="Breadcrumb">
              <RouterLink to="/">Home</RouterLink>
              <span aria-hidden="true">/</span>
              <span>{{ category.name }}</span>
            </nav>
            <h1>{{ category.name }}</h1>
            <p class="page-head__intro">{{ category.intro }}</p>
            <nav class="section-bar" aria-label="All sections">
              <RouterLink v-for="c in categories" :key="c.slug" :to="`/category/${c.slug}`">{{ c.name }}</RouterLink>
            </nav>
          </div>
        </div>

        <section class="section container" aria-labelledby="featured-head">
          <div v-if="featured" class="cat-feature">
            <PhotoFrame
              class="cat-feature__figure"
              frame-class="cat-feature__photo"
              :photo="photos[featured.image]"
              :caption="featured.caption"
              :slot-name="`photo-${featured.slug}`"
              :eager="true"
              sizes="(min-width: 60rem) 50vw, 100vw"
            />
            <div class="cat-feature__text">
              <h2 id="featured-head">
                <RouterLink :to="`/article/${featured.slug}`">{{ featured.title }}</RouterLink>
              </h2>
              <p class="feature__deck">{{ featured.deck }}</p>
              <div class="meta">
                <span>By {{ featured.author }}</span>
                <time :datetime="featured.date">{{ featured.dateLabel }}</time>
                <span class="agate">{{ featured.readMin }} min read</span>
              </div>
            </div>
          </div>
        </section>

        <section class="section container" aria-labelledby="list-head">
          <div class="list-wrap">
            <hr class="rule-double" />
            <h2 id="list-head" class="section-head">More in {{ category.name }}</h2>
            <ul class="story-rows">
              <li v-for="a in visible" :key="a.slug">
                <RouterLink class="story-row" :to="`/article/${a.slug}`">
                  <span class="story-row__title">{{ a.title }}</span>
                  <time class="story-row__date agate" :datetime="a.date">{{ a.dateLabel.split(', ')[1] }}</time>
                </RouterLink>
              </li>
            </ul>
            <div v-if="hidden > 0" class="load-more">
              <button class="btn btn--secondary" type="button" @click="loadMore">
                Load {{ Math.min(2, hidden) }} more
              </button>
            </div>
            <p v-else-if="rest.length" class="list-end">
              That is every story in {{ category.name }} this week.
            </p>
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
      </template>

      <div v-else class="container empty-state">
        <h2>No such section</h2>
        <p>{{ route.params.slug }} is not one of our sections. The front page lists them all.</p>
        <RouterLink class="btn" to="/">Back to the front page</RouterLink>
      </div>
    </main>

    <SiteFooter :credits="credits" />
  </div>
</template>
