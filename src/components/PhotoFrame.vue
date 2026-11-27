<script setup>
defineProps({
  photo: { type: Object, required: true },
  alt: { type: String, default: '' },
  caption: { type: String, default: '' },
  slotName: { type: String, default: '' },
  frameClass: { type: String, default: '' },
  sizes: { type: String, default: '(min-width: 60rem) 50vw, 100vw' },
  eager: { type: Boolean, default: false },
})
</script>

<template>
  <figure class="photo">
    <div
      class="photo__frame"
      :class="frameClass"
      :data-slot="slotName || undefined"
      :data-alt="alt || photo.alt"
    >
      <img
        :src="photo.src"
        :srcset="photo.srcset"
        :sizes="sizes"
        :width="photo.width"
        :height="photo.height"
        :alt="alt || photo.alt"
        :style="{ objectPosition: photo.objectPosition }"
        :fetchpriority="eager ? 'high' : undefined"
        :loading="eager ? undefined : 'lazy'"
      />
    </div>
    <figcaption v-if="caption" class="caption">{{ caption }}</figcaption>
  </figure>
</template>
