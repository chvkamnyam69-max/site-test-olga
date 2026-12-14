<script setup lang="ts">
import { Menu, Phone, X } from 'lucide-vue-next'

const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })

const links = [
  { to: '/services', label: 'Услуги и цены' },
  { to: '/masters', label: 'Мастера' },
  { to: '/contacts', label: 'Контакты' },
]
const tel = `tel:${salon.phone.replace(/[^\d+]/g, '')}`
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-blush bg-milk">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
      <NuxtLink to="/" class="font-display text-2xl text-berry">{{ salon.name }}</NuxtLink>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Основное меню">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="text-[15px] text-ink transition-colors hover:text-berry"
          active-class="text-berry"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <div class="flex items-center gap-3">
        <a :href="tel" class="hidden items-center gap-2 text-[15px] lg:flex">
          <Phone :size="20" :stroke-width="1.75" />
          {{ salon.phone }}
        </a>
        <NuxtLink
          to="/booking"
          class="rounded-full bg-berry px-5 py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-ink"
        >
          Записаться
        </NuxtLink>
        <button
          type="button"
          class="-mr-2 p-2 md:hidden"
          :aria-expanded="open"
          aria-controls="mobile-menu"
          :aria-label="open ? 'Закрыть меню' : 'Открыть меню'"
          @click="open = !open"
        >
          <X v-if="open" :size="20" :stroke-width="1.75" />
          <Menu v-else :size="20" :stroke-width="1.75" />
        </button>
      </div>
    </div>

    <nav
      v-show="open"
      id="mobile-menu"
      class="border-t border-blush bg-milk px-5 pb-5 pt-2 md:hidden"
      aria-label="Мобильное меню"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="block border-b border-blush py-3 text-lg"
      >
        {{ link.label }}
      </NuxtLink>
      <a :href="tel" class="mt-4 flex items-center gap-2 text-lg">
        <Phone :size="20" :stroke-width="1.75" />
        {{ salon.phone }}
      </a>
    </nav>
  </header>
</template>
