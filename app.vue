
<script setup lang="ts">
const config = useRuntimeConfig()

// Base URL automática: local o GitHub Pages
const baseURL = config.app.baseURL.endsWith('/')
  ? config.app.baseURL
  : `${config.app.baseURL}/`

// Favicons y metadatos de marca
useHead({
  link: [
    {
      rel: 'icon',
      type: 'image/svg+xml',
      href: `${baseURL}favicon.svg`
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: `${baseURL}favicon-32x32.png`
    },
    {
      rel: 'icon',
      type: 'image/png',
      sizes: '16x16',
      href: `${baseURL}favicon-16x16.png`
    },
    {
      rel: 'shortcut icon',
      href: `${baseURL}favicon.ico`
    },
    {
      rel: 'apple-touch-icon',
      sizes: '180x180',
      href: `${baseURL}apple-touch-icon.png`
    },
    {
      rel: 'manifest',
      href: `${baseURL}site.webmanifest`
    },
    {
      rel: 'mask-icon',
      href: `${baseURL}safari-pinned-tab.svg`,
      color: '#171717'
    }
  ]
})
</script>

<template>
  <v-app>
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </v-app>
</template>
