<script setup lang="ts">
import { Clock, MapPin } from 'lucide-vue-next'

const { data: categories } = await useFetch('/api/services', { default: () => [] })

const steps = ['Выберите услугу', 'Укажите дату и время', 'Оставьте телефон']
const works = ['До', 'После', 'До', 'После']
</script>

<template>
  <div>
    <section class="mx-auto grid max-w-6xl items-center gap-12 px-5 py-12 md:grid-cols-2 md:py-20">
      <div>
        <h1 class="text-4xl md:text-6xl">Стрижка, маникюр, брови и уход за кожей в Москве</h1>
        <p class="mt-6 max-w-md text-lg">
          Салон «{{ salon.name }}». Выберите услугу и время, отправьте заявку онлайн.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink
            to="/booking"
            class="rounded-full bg-berry px-7 py-3.5 font-medium text-white transition-colors hover:bg-ink"
          >
            Записаться
          </NuxtLink>
          <a
            href="#services"
            class="rounded-full border border-berry px-7 py-3.5 font-medium text-berry transition-colors hover:bg-blush"
          >
            Цены
          </a>
        </div>
        <ul class="mt-10 space-y-2">
          <li class="flex items-center gap-3">
            <MapPin :size="20" :stroke-width="1.75" class="shrink-0 text-rose" />
            {{ salon.address }}
          </li>
          <li class="flex items-center gap-3">
            <Clock :size="20" :stroke-width="1.75" class="shrink-0 text-rose" />
            {{ salon.hours }}
          </li>
        </ul>
      </div>

      <div
        class="mx-auto flex aspect-[4/5] w-full max-w-sm items-end justify-center rounded-t-full bg-blush pb-12 text-rose md:max-w-none"
      >
        [ФОТО]
      </div>
    </section>

    <section id="services" class="scroll-mt-16 bg-blush/50 py-16 md:py-24">
      <div class="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div>
          <h2 class="text-3xl md:text-4xl">Услуги и цены</h2>
          <NuxtLink
            to="/booking"
            class="mt-6 inline-block rounded-full bg-berry px-7 py-3.5 font-medium text-white transition-colors hover:bg-ink"
          >
            Записаться
          </NuxtLink>
        </div>
        <ServiceList :categories="categories" />
      </div>
    </section>

    <section class="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 class="text-3xl md:text-4xl">Как записаться</h2>
      <ol class="mt-10 grid gap-8 md:grid-cols-3">
        <li v-for="(step, index) in steps" :key="step" class="border-t border-rose/40 pt-5">
          <span class="font-display text-4xl text-rose">{{ index + 1 }}</span>
          <p class="mt-2 text-xl">{{ step }}</p>
        </li>
      </ol>
    </section>

    <section class="bg-blush/50 py-16 md:py-24">
      <div class="mx-auto max-w-6xl px-5">
        <h2 class="text-3xl md:text-4xl">Работы</h2>
        <ul class="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          <li v-for="(label, index) in works" :key="index">
            <div class="flex aspect-[4/5] items-center justify-center rounded-2xl bg-blush text-rose">[ФОТО]</div>
            <p class="mt-2 text-ink/70">{{ label }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section v-if="reviews.length" class="mx-auto max-w-6xl px-5 py-16 md:py-24">
      <h2 class="text-3xl md:text-4xl">Отзывы</h2>
      <ul class="mt-10 grid gap-10 md:grid-cols-2">
        <li v-for="(review, index) in reviews" :key="index">
          <ReviewCard :review="review" />
        </li>
      </ul>
    </section>
  </div>
</template>
