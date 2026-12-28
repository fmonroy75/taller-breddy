<script setup lang="ts">
import { privacy } from '~/data/privacy'

const { locale } = useI18n()
const doc = computed(() => privacy[locale.value.startsWith('en') ? 'en' : 'fr'])
const heroImage = '/images/accueil/contact.png'

usePageSeo({
  titleKey: 'seo.privacy.title',
  descriptionKey: 'seo.privacy.description',
  path: '/politique-de-confidentialite',
  imageAltKey: 'contact.hero.imageAlt'
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="locale.startsWith('en') ? 'Privacy' : 'Confidentialité'"
      :title="doc.title"
      :image="heroImage"
    />

    <article class="breddy-container py-14 sm:py-16 md:py-20">
      <div class="mx-auto max-w-3xl leading-7">
        <p class="text-sm">{{ doc.dates }}</p>
        <section v-for="[heading, ...blocks] in doc.sections" :key="String(heading)" class="mt-10">
          <h2 class="text-xl font-semibold">{{ heading }}</h2>
          <template v-for="(block, i) in blocks" :key="i">
            <ul v-if="Array.isArray(block)" class="mt-3 list-disc pl-6">
              <li v-for="item in block" :key="item">{{ item }}</li>
            </ul>
            <p v-else class="mt-3 whitespace-pre-line">{{ block }}</p>
          </template>
        </section>
      </div>
    </article>
  </div>
</template>