<script setup lang="ts">
import { Phone } from 'lucide-vue-next'

useSeoMeta({ title: 'Запись в салон «Ольга», Москва' })

const route = useRoute()
const { data: categories } = await useFetch('/api/services', { default: () => [] })

const query = typeof route.query.service === 'string' ? route.query.service : ''
const known = categories.value.some((category) => category.items.some((item) => item.slug === query))

const form = reactive({
  service: known ? query : '',
  date: '',
  time: '',
  name: '',
  phone: '',
  consent: false,
  website: '',
})

const minDate = ref('')
onMounted(() => {
  minDate.value = new Date().toLocaleDateString('sv-SE')
})

const status = ref<'idle' | 'sending' | 'done'>('idle')
const error = ref('')

async function submit() {
  status.value = 'sending'
  error.value = ''
  try {
    await $fetch('/api/bookings', { method: 'POST', body: form })
    status.value = 'done'
  } catch (e: any) {
    error.value = e?.data?.message || 'Не удалось отправить заявку. Попробуйте ещё раз.'
    status.value = 'idle'
  }
}

const buttonText = computed(() => {
  if (status.value === 'sending') return 'Отправляем'
  return form.time ? `Записаться на ${form.time}` : 'Записаться'
})
</script>

<template>
  <section class="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:py-20 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
    <div>
      <h1 class="text-4xl md:text-5xl">Запись в салон</h1>
      <p class="mt-5 max-w-sm text-lg">Выберите услугу, дату и время.</p>
      <a :href="salonTel" class="mt-8 inline-flex items-center gap-3 text-lg">
        <Phone :size="20" :stroke-width="1.75" class="text-rose" />
        Или позвоните: {{ salon.phone }}
      </a>
    </div>

    <div>
      <form v-if="status !== 'done'" class="space-y-5" @submit.prevent="submit">
        <div>
          <label for="service" class="label">Услуга</label>
          <select id="service" v-model="form.service" required class="field">
            <option value="" disabled>Выберите услугу</option>
            <optgroup v-for="category in categories" :key="category.title" :label="category.title">
              <option v-for="item in category.items" :key="item.slug" :value="item.slug">
                {{ item.name }}
              </option>
            </optgroup>
          </select>
        </div>

        <div class="grid gap-5 sm:grid-cols-2">
          <div>
            <label for="date" class="label">Дата</label>
            <input id="date" v-model="form.date" type="date" :min="minDate" required class="field" />
          </div>
          <div>
            <label for="time" class="label">Время</label>
            <input id="time" v-model="form.time" type="time" step="900" required class="field" />
          </div>
        </div>

        <div>
          <label for="name" class="label">Имя</label>
          <input id="name" v-model="form.name" type="text" autocomplete="name" required class="field" />
        </div>

        <div>
          <label for="phone" class="label">Телефон</label>
          <input
            id="phone"
            v-model="form.phone"
            type="tel"
            inputmode="tel"
            autocomplete="tel"
            placeholder="+7"
            required
            class="field"
          />
        </div>

        <input
          v-model="form.website"
          type="text"
          name="website"
          tabindex="-1"
          autocomplete="off"
          aria-hidden="true"
          class="absolute -left-[9999px]"
        />

        <label class="flex items-start gap-3 text-sm">
          <input v-model="form.consent" type="checkbox" required class="mt-0.5 h-5 w-5 shrink-0 accent-berry" />
          <span>
            Согласен на
            <NuxtLink to="/privacy" target="_blank" class="underline underline-offset-2">обработку персональных данных</NuxtLink>
          </span>
        </label>

        <p v-if="error" role="alert" class="text-berry">{{ error }}</p>

        <button
          type="submit"
          :disabled="status === 'sending'"
          class="w-full rounded-full bg-berry px-8 py-4 font-medium text-white transition-colors hover:bg-ink disabled:opacity-60 sm:w-auto"
        >
          {{ buttonText }}
        </button>
      </form>

      <div v-else role="status" class="rounded-3xl bg-blush p-8">
        <h2 class="text-3xl">Заявка отправлена</h2>
        <p class="mt-3 text-lg">
          Салон свяжется с вами по номеру {{ form.phone }}, чтобы подтвердить запись.
        </p>
        <NuxtLink to="/" class="mt-6 inline-block font-medium text-berry underline underline-offset-4">
          На главную
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
