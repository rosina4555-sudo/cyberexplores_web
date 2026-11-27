<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  credits: { type: Array, default: () => [] },
})
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <p class="site-footer__statement">Technology news, reported plainly.</p>

      <ul class="site-footer__links">
        <li><RouterLink to="/">Home</RouterLink></li>
        <li><RouterLink to="/category/ai">AI</RouterLink></li>
        <li><RouterLink to="/category/technology">Technology</RouterLink></li>
        <li><RouterLink to="/category/startups">Startups</RouterLink></li>
        <li><RouterLink to="/category/software">Software</RouterLink></li>
        <li><RouterLink to="/category/business">Business</RouterLink></li>
        <li><RouterLink to="/category/africa-tech">Africa Tech</RouterLink></li>
        <li><RouterLink to="/search">Search</RouterLink></li>
        <li><a href="/#newsletter">Newsletter</a></li>
        <li><RouterLink to="/admin">Newsroom</RouterLink></li>
      </ul>

      <p v-if="credits.length" class="site-footer__credits" data-credits>
        Photographs:
        <template v-for="(c, i) in credits" :key="c.url">
          <a :href="c.url" rel="noopener">{{ c.name }}</a> ({{ c.license }})<template v-if="i < credits.length - 1">, </template>
        </template>
        via Wikimedia Commons.
      </p>

      <div class="site-footer__legal">
        <span>© 2026 CyberExplores</span>
        <a href="#main">Privacy</a>
        <a href="#main">Editorial standards</a>
        <a href="#main">Corrections</a>
      </div>
    </div>
  </footer>
</template>
