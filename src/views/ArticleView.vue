<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import NewsletterBand from '../components/NewsletterBand.vue'
import PhotoFrame from '../components/PhotoFrame.vue'
import SiteFooter from '../components/SiteFooter.vue'
import { bySlug, categoryOf, photos, related, uniqueCredits } from '../data/articles'

const route = useRoute()
const article = computed(() => bySlug(route.params.slug))
const category = computed(() => (article.value ? categoryOf(article.value) : null))
const relatedArticles = computed(() => (article.value ? related(article.value, 3) : []))
const credits = computed(() => (article.value?.image ? uniqueCredits([article.value.slug]) : []))

const copied = ref(false)
const shareUrl = computed(() => (typeof window !== 'undefined' ? window.location.origin + route.fullPath : ''))

async function copyLink() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    window.setTimeout(() => { copied.value = false }, 2000)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div>
    <main id="main" class="article">
      <template v-if="article">
        <div class="article-head container">
          <div class="article-head__inner">
            <nav class="crumbs" aria-label="Breadcrumb">
              <RouterLink to="/">Home</RouterLink>
              <span aria-hidden="true">/</span>
              <RouterLink v-if="category" :to="`/category/${category.slug}`">{{ category.name }}</RouterLink>
            </nav>

            <RouterLink v-if="category" class="article-category" :to="`/category/${category.slug}`">
              {{ category.name }}
            </RouterLink>
            <h1>{{ article.title }}</h1>
            <p class="article__deck">{{ article.deck }}</p>

            <div class="article__meta">
              <span>By {{ article.author }}</span>
              <time :datetime="article.date">Published {{ article.dateLabel }}</time>
              <span v-if="article.updated">Updated {{ article.updated }}</span>
              <span class="agate">{{ article.readMin }} min read</span>
            </div>

            <PhotoFrame
              v-if="article.image"
              class="article__figure"
              frame-class="article__photo"
              :photo="photos[article.image]"
              :caption="article.caption"
              :slot-name="`photo-${article.slug}`"
              :eager="true"
              sizes="(min-width: 60rem) 66vw, 100vw"
            />
          </div>
        </div>

        <section class="article-main container" aria-label="Story">
          <div class="article-body">
            <template v-for="(block, i) in article.body" :key="i">
              <p v-if="block.type === 'p'">{{ block.text }}</p>
              <h2 v-else-if="block.type === 'h2'">{{ block.text }}</h2>
              <blockquote v-else-if="block.type === 'quote'">
                <p>“{{ block.text }}”</p>
                <footer>{{ block.cite }}</footer>
              </blockquote>
              <figure v-else-if="block.type === 'img'" class="photo">
                <div
                  class="photo__frame"
                  :data-slot="`photo-${article.slug}-inline`"
                  :data-alt="block.caption"
                >
                  <img
                    :src="photos[block.photo].src"
                    :srcset="photos[block.photo].srcset"
                    sizes="(min-width: 60rem) 65ch, 100vw"
                    :width="photos[block.photo].width"
                    :height="photos[block.photo].height"
                    :alt="photos[block.photo].alt"
                    :style="{ objectPosition: photos[block.photo].objectPosition }"
                    loading="lazy"
                  />
                </div>
                <figcaption class="caption">{{ block.caption }}</figcaption>
              </figure>
              <p v-else-if="block.type === 'source'" class="article-body__source">
                <a class="link-brick" :href="block.url">{{ block.label }}</a>
              </p>
            </template>

            <div class="share">
              <span class="share__label">Share</span>
              <button class="btn btn--quiet btn--small" type="button" @click="copyLink">
                {{ copied ? 'Link copied' : 'Copy link' }}
              </button>
              <a
                class="btn btn--quiet btn--small"
                :href="`mailto:?subject=${encodeURIComponent(article.title)}`"
              >Email</a>
              <a
                class="btn btn--quiet btn--small"
                :href="`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`"
                rel="noopener"
              >LinkedIn</a>
            </div>
          </div>
        </section>

        <section class="related container" aria-labelledby="related-head">
          <h2 id="related-head" class="section-head">Related reporting</h2>
          <div class="related__grid">
            <article v-for="a in relatedArticles" :key="a.slug" class="card-related">
              <PhotoFrame
                v-if="a.image"
                frame-class="card-related__photo"
                :photo="photos[a.image]"
                :alt="a.title"
                sizes="(min-width: 60rem) 30vw, 100vw"
              />
              <h3><RouterLink :to="`/article/${a.slug}`">{{ a.title }}</RouterLink></h3>
              <div class="meta"><span>{{ categoryOf(a)?.name }}</span></div>
            </article>
          </div>
        </section>

        <section id="newsletter" class="section article-newsletter" aria-labelledby="news-head">
          <div class="container">
            <hr class="rule-double" />
            <div class="band-ink__grid">
              <div class="band-ink__text">
                <h2 id="news-head" class="section-head">The morning briefing</h2>
                <p class="article-newsletter__blurb">One email with the day’s lead story and three you missed. No pitch, no list rental.</p>
              </div>
              <NewsletterBand class="band-ink__form" variant="light" />
            </div>
          </div>
        </section>
      </template>

      <div v-else class="container empty-state">
        <h2>That story is not in this edition</h2>
        <p>The link may be old. The front page has today’s reporting.</p>
        <RouterLink class="btn" to="/">Back to the front page</RouterLink>
      </div>
    </main>

    <SiteFooter :credits="credits" />
  </div>
</template>
