<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import BreakingTicker from '../components/BreakingTicker.vue'
import NewsletterBand from '../components/NewsletterBand.vue'
import PhotoFrame from '../components/PhotoFrame.vue'
import SiteFooter from '../components/SiteFooter.vue'
import {
  articles,
  latestSlugs,
  mostReadSlugs,
  longReadSlug,
  tickerSlugs,
  bySlug,
  byCategory,
  categoryOf,
  photos,
  uniqueCredits,
} from '../data/articles'

const lead = computed(() => articles.find((a) => a.lead))
const latest = computed(() => latestSlugs.map(bySlug))
const mostRead = computed(() => mostReadSlugs.map(bySlug))
const longRead = computed(() => bySlug(longReadSlug))
const ticker = computed(() => tickerSlugs.map(bySlug))

const sectionPanels = [
  { slug: 'ai', label: 'AI' },
  { slug: 'technology', label: 'Technology' },
  { slug: 'startups', label: 'Startups' },
  { slug: 'africa-tech', label: 'Africa Tech' },
]

const panels = computed(() => sectionPanels.map((p) => {
  const list = byCategory(p.slug)
  return { ...p, lead: list[0], rest: list.slice(1, 4) }
}))

const credits = computed(() => uniqueCredits([
  lead.value.slug,
  ...latest.value.map((a) => a.slug),
  longRead.value.slug,
  ...panels.value.map((p) => p.lead.slug),
]))

const activePanel = ref(0)

function onTabKeydown(event, index) {
  const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End']
  if (!keys.includes(event.key)) return
  event.preventDefault()
  const last = sectionPanels.length - 1
  let next = index
  if (event.key === 'ArrowLeft') next = index === 0 ? last : index - 1
  if (event.key === 'ArrowRight') next = index === last ? 0 : index + 1
  if (event.key === 'Home') next = 0
  if (event.key === 'End') next = last
  activePanel.value = next
  document.getElementById(`tab-${sectionPanels[next].slug}`)?.focus()
}
</script>

<template>
  <div>
    <BreakingTicker :items="ticker" />

    <main id="main">
      <!-- Hero: the broadsheet lead -->
      <section class="hero container" aria-labelledby="lead-head">
        <div class="hero__grid">
          <div class="hero__text">
            <h1 id="lead-head">{{ lead.title }}</h1>
            <p class="hero__deck">{{ lead.deck }}</p>
            <div class="meta">
              <span>By {{ lead.author }}</span>
              <time class="agate" :datetime="lead.date">{{ lead.dateLabel.split(', ')[1] }}</time>
            </div>
            <div>
              <RouterLink class="btn" :to="`/article/${lead.slug}`">Read the story</RouterLink>
            </div>
          </div>
          <PhotoFrame
            class="hero__figure"
            frame-class="hero__photo"
            :photo="photos[lead.image]"
            :caption="lead.caption"
            :slot-name="`photo-${lead.slug}`"
            :eager="true"
            sizes="(min-width: 60rem) 50vw, 100vw"
          />
        </div>
      </section>

      <!-- Latest, with most read beside it -->
      <section class="section container" aria-labelledby="latest-head">
        <div class="front-grid">
          <div class="latest">
            <h2 id="latest-head" class="section-head">Latest</h2>
            <div>
              <article
                v-for="a in latest"
                :key="a.slug"
                class="card-compact"
                :class="{ 'card-compact--text': !a.image }"
              >
                <PhotoFrame
                  v-if="a.image"
                  frame-class="card-compact__thumb"
                  :photo="photos[a.image]"
                  :alt="a.title"
                  sizes="(min-width: 60rem) 112px, 96px"
                />
                <div class="card-compact__body">
                  <h3><RouterLink :to="`/article/${a.slug}`">{{ a.title }}</RouterLink></h3>
                  <div class="meta">
                    <span>{{ categoryOf(a)?.name }}</span>
                    <time class="agate" :datetime="a.date">{{ a.dateLabel.split(', ')[1] }}</time>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <aside class="most" aria-labelledby="most-head">
            <h2 id="most-head" class="section-head">Most read</h2>
            <ol>
              <li v-for="a in mostRead" :key="a.slug">
                <RouterLink :to="`/article/${a.slug}`">{{ a.title }}</RouterLink>
              </li>
            </ol>
          </aside>
        </div>
      </section>

      <!-- The long read -->
      <section class="section section--roomy container" aria-labelledby="feature-head">
        <div class="feature">
          <PhotoFrame
            class="feature__figure"
            frame-class="feature__photo"
            :photo="photos[longRead.image]"
            :caption="longRead.caption"
            :slot-name="`photo-${longRead.slug}`"
            sizes="(min-width: 60rem) 58vw, 100vw"
          />
          <div class="feature__text">
            <h2 id="feature-head">
              <RouterLink :to="`/article/${longRead.slug}`">{{ longRead.title }}</RouterLink>
            </h2>
            <p class="feature__deck">{{ longRead.deck }}</p>
            <div class="meta">
              <span>By {{ longRead.author }}</span>
              <time :datetime="longRead.date">{{ longRead.dateLabel }}</time>
              <span class="agate">{{ longRead.readMin }} min read</span>
            </div>
            <div>
              <RouterLink class="link-brick" :to="`/article/${longRead.slug}`">Read the report</RouterLink>
            </div>
          </div>
        </div>
      </section>

      <!-- Sections switcher -->
      <section class="section container" aria-labelledby="sections-head">
        <h2 id="sections-head" class="section-head">Across the sections</h2>
        <div data-switch>
          <div class="switch__tabs" role="tablist" aria-label="Sections">
            <button
              v-for="(p, i) in panels"
              :key="p.slug"
              class="switch__tab"
              type="button"
              role="tab"
              :id="`tab-${p.slug}`"
              :aria-selected="i === activePanel"
              :aria-controls="`panel-${p.slug}`"
              :tabindex="i === activePanel ? 0 : -1"
              @click="activePanel = i"
              @keydown="onTabKeydown($event, i)"
            >{{ p.label }}</button>
          </div>
          <div
            v-for="(p, i) in panels"
            v-show="i === activePanel"
            :key="p.slug"
            class="panel"
            role="tabpanel"
            :id="`panel-${p.slug}`"
            :aria-labelledby="`tab-${p.slug}`"
            :tabindex="0"
          >
            <div class="panel__lead">
              <article class="card-medium">
                <PhotoFrame
                  frame-class="card-medium__photo"
                  :photo="photos[p.lead.image]"
                  :alt="p.lead.title"
                  sizes="(min-width: 60rem) 40vw, 100vw"
                />
                <h3><RouterLink :to="`/article/${p.lead.slug}`">{{ p.lead.title }}</RouterLink></h3>
                <div class="meta"><span>{{ p.label }}</span></div>
              </article>            </div>
            <ul class="story-rows panel__list">
              <li v-for="a in p.rest" :key="a.slug">
                <RouterLink class="story-row" :to="`/article/${a.slug}`">
                  <span class="story-row__title">{{ a.title }}</span>
                  <time class="story-row__date agate" :datetime="a.date">{{ a.dateLabel.split(', ')[1] }}</time>
                </RouterLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Newsletter -->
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

    <SiteFooter :credits="credits" />
  </div>
</template>
