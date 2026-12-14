<script setup lang="ts">
import { Clock, MapPin, Phone } from 'lucide-vue-next'

const year = new Date().getFullYear()
const links = [
  { to: '/services', label: 'Услуги и цены' },
  { to: '/masters', label: 'Мастера' },
  { to: '/contacts', label: 'Контакты' },
  { to: '/booking', label: 'Запись' },
]
</script>

<template>
  <footer class="bg-ink text-milk">
    <div class="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
      <div>
        <p class="font-display text-2xl">{{ salon.name }}</p>
        <p class="mt-3 text-milk/70">Салон красоты в Москве</p>
      </div>
      <ul class="space-y-2">
        <li v-for="link in links" :key="link.to">
          <NuxtLink :to="link.to" class="transition-colors hover:text-rose">{{ link.label }}</NuxtLink>
        </li>
      </ul>
      <ul class="space-y-3">
        <li class="flex items-start gap-3">
          <MapPin :size="20" :stroke-width="1.75" class="mt-0.5 shrink-0 text-rose" />
          {{ salon.address }}
        </li>
        <li class="flex items-start gap-3">
          <Clock :size="20" :stroke-width="1.75" class="mt-0.5 shrink-0 text-rose" />
          {{ salon.hours }}
        </li>
        <li class="flex items-start gap-3">
          <Phone :size="20" :stroke-width="1.75" class="mt-0.5 shrink-0 text-rose" />
          <a :href="salonTel">{{ salon.phone }}</a>
        </li>
      </ul>
    </div>
    <div class="border-t border-milk/15">
      <div class="mx-auto flex max-w-6xl flex-wrap justify-between gap-3 px-5 py-5 text-sm text-milk/70">
        <span>{{ year }}, салон «{{ salon.name }}»</span>
        <NuxtLink to="/privacy" class="underline underline-offset-2">Политика обработки данных</NuxtLink>
      </div>
    </div>
  </footer>
</template>
