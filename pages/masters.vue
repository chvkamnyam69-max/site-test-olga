<script setup lang="ts">
useSeoMeta({ title: 'Мастера | Салон красоты «Ольга», Москва' })
</script>

<template>
  <section class="mx-auto max-w-6xl px-5 py-12 md:py-20">
    <h1 class="text-4xl md:text-5xl">Мастера</h1>
    <ul class="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="(master, index) in masters" :key="index">
        <div class="aspect-[4/5] overflow-hidden rounded-t-full bg-blush">
          <NuxtImg
            v-if="master.photo"
            :src="master.photo"
            :alt="`${master.name}, ${master.role}`"
            width="640"
            height="800"
            format="webp"
            loading="lazy"
            class="h-full w-full object-cover object-top"
          />
          <div v-else class="flex h-full items-end justify-center pb-10 text-rose">[ФОТО]</div>
        </div>
        <h2 class="mt-5 text-2xl">{{ master.name }}</h2>
        <p class="mt-1 text-ink/70">{{ master.role }}</p>
        <NuxtLink
          to="/booking"
          class="mt-3 inline-block font-medium text-berry underline underline-offset-4"
        >
          Записаться к мастеру
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>
