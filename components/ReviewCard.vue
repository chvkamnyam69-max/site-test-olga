<script setup lang="ts">
import { Star, User } from 'lucide-vue-next'

defineProps<{
  review: { name: string; text: string; rating: number; photo?: string }
}>()
</script>

<template>
  <article class="h-full rounded-2xl bg-white p-6">
    <div class="flex items-center gap-4">
      <div
        class="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blush text-rose"
      >
        <NuxtImg
          v-if="review.photo"
          :src="review.photo"
          :alt="review.name"
          width="96"
          height="96"
          class="h-full w-full object-cover"
        />
        <User v-else :size="20" :stroke-width="1.75" />
      </div>
      <div>
        <p class="font-medium">{{ review.name }}</p>
        <div class="mt-1 flex gap-0.5" role="img" :aria-label="`Оценка ${review.rating} из 5`">
          <Star
            v-for="n in 5"
            :key="n"
            :size="20"
            :stroke-width="1.75"
            :class="n <= review.rating ? 'fill-berry text-berry' : 'text-rose/50'"
          />
        </div>
      </div>
    </div>
    <blockquote class="mt-4 text-lg">{{ review.text }}</blockquote>
  </article>
</template>
