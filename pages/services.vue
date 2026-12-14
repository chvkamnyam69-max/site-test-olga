<script setup lang="ts">
useSeoMeta({ title: 'Услуги и цены | Салон красоты «Ольга», Москва' })

const { data: categories } = await useFetch('/api/services', { default: () => [] })
</script>

<template>
  <section class="mx-auto max-w-3xl px-5 py-12 md:py-20">
    <h1 class="text-4xl md:text-5xl">Услуги и цены</h1>
    <div class="mt-10">
      <ServiceList :categories="categories" />
    </div>
    <NuxtLink
      to="/booking"
      class="mt-12 inline-block rounded-full bg-berry px-8 py-4 font-medium text-white transition-colors hover:bg-ink"
    >
      Записаться
    </NuxtLink>
  </section>
</template>
