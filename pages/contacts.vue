<script setup lang="ts">
import { Clock, MapPin, Phone } from 'lucide-vue-next'

useSeoMeta({ title: 'Контакты | Салон красоты «Ольга», Москва' })
</script>

<template>
  <section class="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:py-20 lg:grid-cols-2 lg:gap-20">
    <div>
      <h1 class="text-4xl md:text-5xl">Контакты</h1>
      <ul class="mt-10 space-y-6 text-lg">
        <li class="flex items-start gap-4">
          <MapPin :size="20" :stroke-width="1.75" class="mt-1.5 shrink-0 text-rose" />
          <div>
            <p class="text-sm text-ink/70">Адрес</p>
            {{ salon.address }}
          </div>
        </li>
        <li class="flex items-start gap-4">
          <Clock :size="20" :stroke-width="1.75" class="mt-1.5 shrink-0 text-rose" />
          <div>
            <p class="text-sm text-ink/70">Часы работы</p>
            {{ salon.hours }}
          </div>
        </li>
        <li class="flex items-start gap-4">
          <Phone :size="20" :stroke-width="1.75" class="mt-1.5 shrink-0 text-rose" />
          <div>
            <p class="text-sm text-ink/70">Телефон</p>
            <a :href="salonTel">{{ salon.phone }}</a>
          </div>
        </li>
      </ul>
      <NuxtLink
        to="/booking"
        class="mt-10 inline-block rounded-full bg-berry px-8 py-4 font-medium text-white transition-colors hover:bg-ink"
      >
        Записаться
      </NuxtLink>
    </div>

    <div class="flex aspect-[4/3] items-center justify-center rounded-3xl bg-blush text-rose">
      [КАРТА]
    </div>
  </section>
</template>
