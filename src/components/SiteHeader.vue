<script setup>
import { ref } from 'vue'
import { RouterLink } from 'vue-router'

const open = ref(false)

const links = [
  { to: '/', label: 'Home' },
  { to: '/category/ai', label: 'AI' },
  { to: '/category/technology', label: 'Technology' },
  { to: '/category/startups', label: 'Startups' },
  { to: '/category/software', label: 'Software' },
  { to: '/category/business', label: 'Business' },
  { to: '/category/africa-tech', label: 'Africa Tech' },
]
</script>

<template>
  <header>
    <div class="topbar">
      <div class="container topbar__row">
        <time datetime="2026-11-27">Friday, 27 November 2026</time>
        <span>Technology news, reported plainly</span>
      </div>
    </div>
    <hr class="rule-double" />

    <div class="container masthead">
      <RouterLink class="masthead__word" to="/" aria-label="CyberExplores, home">CYBEREXPLORES</RouterLink>
    </div>
    <hr class="rule-double" />

    <div class="container">
      <nav class="nav" aria-label="Sections">
        <ul class="nav__links">
          <li v-for="l in links" :key="l.to">
            <RouterLink class="nav__link" :to="l.to">{{ l.label }}</RouterLink>
          </li>
        </ul>

        <div class="nav__actions">
          <RouterLink class="nav__action" to="/search">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <span>Search</span>
          </RouterLink>
          <a class="nav__action" href="/#newsletter">Newsletter</a>
          <button
            class="nav__toggle"
            type="button"
            :aria-expanded="open"
            aria-controls="nav-panel"
            @click="open = !open"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span>{{ open ? 'Close' : 'Menu' }}</span>
          </button>
        </div>

        <div id="nav-panel" class="nav__panel" :data-open="open ? '' : null">
          <ul>
            <li v-for="l in links" :key="l.to">
              <RouterLink :to="l.to" @click="open = false">{{ l.label }}</RouterLink>
            </li>
            <li><RouterLink to="/search" @click="open = false">Search</RouterLink></li>
            <li><a href="/#newsletter" @click="open = false">Newsletter</a></li>
          </ul>
        </div>
      </nav>
    </div>
    <hr class="rule-hair" />
  </header>
</template>
