<template>
  <article class="classroom-card overflow-hidden p-4 sm:p-6">
    <div class="mx-auto max-w-xl">
      <img
        :src="slide.image"
        :alt="slide.alt"
        width="480"
        height="300"
        class="h-auto w-full rounded-2xl border-2 border-school-border/30 bg-school-bg"
      />
    </div>

    <div class="mx-auto mt-5 max-w-xl text-center">
      <h2 class="text-xl font-extrabold text-school-ink sm:text-2xl">
        {{ slide.title }}
      </h2>
      <p class="mt-3 text-lg font-bold leading-relaxed text-school-ink sm:text-xl">
        {{ slide.text }}
      </p>
    </div>
  </article>
</template>

<script setup>
defineProps({
  slide: {
    type: Object,
    required: true
  }
})
</script>
