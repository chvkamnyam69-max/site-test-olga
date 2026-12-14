<script setup lang="ts">
const base = useRuntimeConfig().app.baseURL
useHead({ link: [{ rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }] })
useSeoMeta({ ogSiteName: 'Салон красоты «Ольга»', ogLocale: 'ru_RU', ogType: 'website' })
</script>

<template>
  <AppHeader />
  <main>
    <NuxtPage />
  </main>
  <AppFooter />
</template>
