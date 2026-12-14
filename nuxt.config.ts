export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
  modules: ['@nuxt/image'],
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  typescript: { strict: true },
  runtimeConfig: {
    smtp: { host: '', port: 587, user: '', pass: '' },
    mailTo: '',
  },
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Салон красоты «Ольга», Москва',
      meta: [
        {
          name: 'description',
          content: 'Салон красоты «Ольга» в Москве. Стрижки, маникюр, брови, косметология. Запись онлайн.',
        },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Onest:wght@400;500;600&family=Prata&display=swap',
        },
      ],
    },
  },
})
