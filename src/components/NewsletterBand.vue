<script setup>
import { ref } from 'vue'

defineProps({
  variant: { type: String, default: 'ink' },
  buttonLabel: { type: String, default: 'Subscribe' },
})

const email = ref('')
const help = ref('')
const invalid = ref(false)

function onSubmit(event) {
  const form = event.target
  const input = form.querySelector('input[type="email"]')
  const value = input.value.trim()
  const ok = input.checkValidity() && value.length > 0
  invalid.value = !ok
  if (!ok) {
    help.value = 'That address looks incomplete. Write it as name@example.com.'
    input.focus()
    return
  }
  if (!form.dataset.endpoint) {
    help.value = 'Nothing was sent: this form is not connected yet.'
    return
  }
  help.value = ''
}
</script>

<template>
  <form
    class="signup"
    :class="{ 'signup--light': variant === 'light' }"
    data-endpoint=""
    novalidate
    @submit.prevent="onSubmit"
  >
    <label for="newsletter-email">Email address</label>
    <div class="signup__row">
      <input
        id="newsletter-email"
        name="email"
        type="email"
        autocomplete="email"
        required
        :aria-invalid=" invalid || undefined"
        aria-describedby="newsletter-help"
      />
      <button class="btn" :class="variant === 'light' ? 'btn--secondary' : 'btn--on-ink'" type="submit">
        {{ buttonLabel }}
      </button>
    </div>
    <p id="newsletter-help" class="signup__help" aria-live="polite">{{ help }}</p>
  </form>
</template>
