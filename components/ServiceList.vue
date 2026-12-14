<script setup lang="ts">
import type { ServiceCategory } from '~~/shared/types/service'

defineProps<{ categories: ServiceCategory[] }>()
</script>

<template>
  <div class="space-y-10">
    <section v-for="category in categories" :key="category.title">
      <h3 class="mb-2 text-2xl">{{ category.title }}</h3>
      <ul>
        <li v-for="service in category.items" :key="service.slug">
          <NuxtLink
            :to="{ path: '/booking', query: { service: service.slug } }"
            class="flex items-baseline justify-between gap-4 border-b border-rose/30 py-3.5 transition-colors hover:text-berry"
          >
            <span class="text-lg">{{ service.name }}</span>
            <span class="shrink-0 font-medium text-berry">{{ service.price }}</span>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
