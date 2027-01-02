<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

usePageSeo({
  titleKey: 'seo.wood.title',
  descriptionKey: 'seo.wood.description',
  path: '/bois-epoxy',
  imageAltKey: 'seo.wood.ogAlt',
  pageType: 'Service',
  serviceName: 'Bois & Époxy, Gravure CNC & Restauration'
})
</script>

<template>
  <div>
    <PageHero
      :eyebrow="t('wood.hero.eyebrow')"
      :title="t('wood.hero.title')"
      :description="t('wood.hero.description')"
      image="/images/bois-epoxy/hero/portada.png"
      :image-alt="t('wood.hero.imageAlt')"
    />

    <section class="bg-breddy-ivory py-24 md:py-32">
      <div class="breddy-container">
        <SectionIntro :eyebrow="t('wood.intro.eyebrow')" :title="t('wood.intro.title')" :text="t('wood.intro.text')" />
        <div class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <div v-for="(item, i) in 5" :key="i" class="border-t border-breddy-stone/50 pt-5">
            <span class="text-[10px] tracking-[.2em] text-breddy-bronze">0{{ i + 1 }}</span>
            <h3 class="mt-5 text-xl font-semibold">{{ t(`wood.intro.items.${i}.title`) }}</h3>
            <p class="mt-3 text-sm leading-6 text-breddy-dark/65">{{ t(`wood.intro.items.${i}.text`) }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="border-t border-breddy-stone/45 bg-breddy-ivory py-24 text-breddy-charcoal md:py-32">
      <div class="breddy-container grid gap-14 lg:grid-cols-[.95fr_1.05fr] lg:items-center lg:gap-16">
        <div>
          <p class="eyebrow text-breddy-bronze">{{ t('wood.cnc.eyebrow') }}</p>
          <h2 class="mt-6 text-4xl font-semibold leading-[1.03] tracking-[-.035em] md:text-6xl">
            {{ t('wood.cnc.title') }}
          </h2>
          <div class="mt-8 max-w-xl space-y-6 text-sm leading-7 text-breddy-dark/75 md:text-base">
            <p>{{ t('wood.cnc.p1') }}</p>
            <p>{{ t('wood.cnc.p2') }}</p>
            <p>{{ t('wood.cnc.p3') }}</p>
          </div>
        </div>

        <div class="grid gap-5">
          <figure class="group relative overflow-hidden rounded-xl border border-breddy-stone/50 bg-breddy-charcoal shadow-md">
            <div class="aspect-[16/9] overflow-hidden">
              <img
                :src="useAssetPath('/images/bois-epoxy/galerie/IMG.1021.png')"
                :alt="t('wood.cnc.img1Alt')"
                class="h-full w-full scale-[1.06] object-cover object-[42%_50%] transition duration-700 group-hover:scale-[1.11]"
                loading="lazy"
              >
            </div>
            <figcaption class="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/15 bg-breddy-charcoal/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[.18em] text-breddy-ivory backdrop-blur-sm">
              {{ t('wood.cnc.img1Caption') }}
            </figcaption>
          </figure>

          <figure class="group relative overflow-hidden rounded-xl border border-breddy-stone/50 bg-breddy-charcoal shadow-md">
            <div class="aspect-[16/9] overflow-hidden">
              <img
                :src="useAssetPath('/images/bois-epoxy/galerie/IMG_4029.jpeg')"
                :alt="t('wood.cnc.img2Alt')"
                class="h-full w-full scale-[1.3] object-cover object-[52%_54%] transition duration-700 group-hover:scale-[1.36]"
                loading="lazy"
              >
            </div>
            <figcaption class="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/15 bg-breddy-charcoal/85 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[.18em] text-breddy-ivory backdrop-blur-sm">
              {{ t('wood.cnc.img2Caption') }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Luxury Craftsmanship Portfolio Section -->
    <section class="bg-breddy-charcoal py-24 text-breddy-ivory md:py-32">
      <div class="breddy-container">
        <SectionIntro
          :eyebrow="t('wood.gallery.eyebrow')"
          :title="t('wood.gallery.title')"
          :text="t('wood.gallery.text')"
          dark
        />
        
        <div class="mt-16">
          <GalleryGrid
            dark
            show-filters
            :items="[
              {
                src: '/images/bois-epoxy/galerie/IMG_5025.png',
                alt: t('wood.gallery.tableAlt'),
                title: 'Restauration de table en bois et époxy',
                category: 'Tables & Mobilier',
                categoryLabel: 'Mobilier Sur Mesure',
                text: 'Restauration de table en bois et époxy',
                badge: 'Édition Prestige',
                span: 'large'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_0866.jpeg',
                alt: t('wood.gallery.tableAlt'),
                title: 'Table de cuisine',
                category: 'Tables & Mobilier',
                categoryLabel: 'Tables',
                text: t('wood.gallery.tableText'),
                badge: 'Sur Mesure'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG1222.jpeg',
                alt: t('wood.gallery.tableAlt'),
                title: 'Table de salon',
                category: 'Tables & Mobilier',
                categoryLabel: 'Mobilier',
                text: 'Veinures Organiques & Incrustations',
                badge: 'Atelier Granby'
              },
              {
                src: '/images/soudure-metal/galerie/IMG_3131.jpeg',
                alt: t('wood.gallery.tableAlt'),
                title: 'Étagères en époxy avec supports en métal et éclairage DEL',
                category: 'Tables & Mobilier',
                categoryLabel: 'Mobilier',
                text: '',
                badge: 'Atelier Granby'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3619.jpeg',
                alt: t('wood.gallery.chessDetailAlt'),
                title: t('wood.gallery.chessDetailTitle'),
                category: 'Jeux & Échecs',
                categoryLabel: 'Jeux d’Artisanat',
                text: t('wood.gallery.chessDetailText'),
                badge: 'Création Signature',
                span: 'large'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_2186.jpeg',
                alt: t('wood.gallery.chessAlt'),
                title: t('wood.gallery.chessTitle'),
                category: 'Jeux & Échecs',
                categoryLabel: 'Jeux',
                text: t('wood.gallery.chessText'),
                badge: 'Finition Main'
              },
              {
                src: '/images/bois-epoxy/galerie/ajedrez2.png',
                alt: t('wood.gallery.chessDetailAlt'),
                title: t('wood.gallery.chessDetailTitle'),
                category: 'Jeux & Échecs',
                categoryLabel: 'Détail',
                text: t('wood.gallery.chessDetailText'),
                badge: 'Savoir-Faire'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_4056.jpeg',
                alt: t('wood.gallery.cuttingCNCBoardAlt'),
                title: t('wood.gallery.cuttingCNCBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Art de la Table',
                text: 'Bois Massif, Époxy & Huile Naturelle',
                badge: 'Finition Fine',
                span: 'large'
              },
                            
              
              

              {
                src: '/images/bois-epoxy/galerie/IMG_3294.jpeg',
                alt: t('wood.gallery.accessoriesAlt'),
                title: 'Planche murale Océan',
                category: 'Décoration & Accessoires',
                categoryLabel: 'Accessoires',
                text: 'Finition Fine & Polissage Artisanal',
                badge: 'Pièce Unique'
              },
              /*{
                src: '/images/bois-epoxy/galerie/jewelry_studio.png',
                alt: t('wood.gallery.jewelryAlt'),
                title: 'Pendentif Artisan Noyer, Époxy & Éclats d’Or',
                category: 'jewelry',
                categoryLabel: 'Bijoux & Accessoires',
                text: 'Loupe de Bois & Polissage Miroir',
                badge: 'Petite Série.',
                span: 'large'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3637.jpeg',
                alt: t('wood.gallery.jewelryAlt'),
                title: t('wood.gallery.jewelryTitle'),
                category: 'Décoration & Accessoires',
                categoryLabel: 'Bijoux',
                text: t('wood.gallery.jewelryText'),
                badge: 'Fait Main',
                span: 'large'
              },*/
              {
                src: '/images/bois-epoxy/galerie/IMG_3643.jpeg',
                alt: t('wood.gallery.clesAlt'),
                title: t('wood.gallery.clesTitle'),
                category: 'Décoration & Accessoires',
                categoryLabel: 'Accessoires',
                text: t('wood.gallery.clesText'),
                badge: 'Création Unique'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3642.jpeg',
                alt: t('wood.gallery.jewelryAlt'),
                title: t('wood.gallery.jewelryTitle'),
                category: 'Décoration & Accessoires',
                categoryLabel: 'Bijoux',
                text: 'Variations de Teintes & Profondeur',
                badge: 'Granby'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3298.jpeg',
                alt: t('wood.gallery.jewelryAlt'),
                title:  t('wood.gallery.jewelryTitle'),
                category: 'Décoration & Accessoires',
                categoryLabel: 'Bijoux',
                text: 'Variations de Teintes & Profondeur',
                badge: 'Granby'
              },
{
                src: '/images/bois-epoxy/galerie/IMG_3705.jpeg',
                alt: t('wood.gallery.cuttingBoardAlt'),
                title: t('wood.gallery.cuttingBoardText'),
                /*title: t('wood.gallery.ouvres-bouteillesTitle'),*/
                category: 'Planches & Art de la table',
                categoryLabel: 'Planches',
                text: t('wood.gallery.ouvres-bouteillesText'),
                badge: 'Artisanat'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3290.jpeg',
                alt: t('wood.gallery.charcuterieBoardAlt'),
                title: 'Planche tournante à charcuterie Océan',
                category: 'Planches & Art de la table',
                categoryLabel: 'Planches',
                text: 'époxy',
                badge: 'Usage Quotidien'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3610.jpeg',
                alt: t('wood.gallery.cuttingBoardAlt'),
                title: t('wood.gallery.cuttingBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Planches',
                text: 'Mise en valeur du veinage naturel',
                badge: 'Pièce Unique'
              },
              
              {
                src: '/images/bois-epoxy/galerie/IMG_3625.jpeg',
                alt: t('wood.gallery.cuttingBoardAlt'),
                title: t('wood.gallery.cuttingBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Cuisine',
                text: 'Finition Protectrice & Alimentaire',
                badge: 'Sur Mesure'
              },
              
              {
                src: '/images/bois-epoxy/galerie/IMG_3293.jpeg',
                alt: t('wood.gallery.accessoriesAlt'),
                title: 'Sous verre coquillage en époxy',
                category: 'Planches & Art de la table',
                categoryLabel: 'Planches',
                text: 'Incrustations Subtiles & Polissage',
                badge: 'Atelier BREDDY'
              },
              
              {
                src: '/images/bois-epoxy/galerie/IMG_0770.png',
                alt: t('wood.gallery.cuttingCNCBoardAlt'),
                title: t('wood.gallery.cuttingCNCBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Cuisine',
                text: 'Finition Protectrice & Alimentaire',
                badge: 'Sur Mesure'
              },
              {
                src: '/images/bois-epoxy/galerie/IMG_3288.jpeg',
                alt: t('wood.gallery.charcuterieBoardAlt'),
                title: t('wood.gallery.charcuterieBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Planches',
                text: 'Mise en valeur du veinage naturel',
                badge: 'Pièce Unique'
              },
              
              {
                src: '/images/bois-epoxy/galerie/IMG_3701.jpeg',
                alt: t('wood.gallery.cuttingBoardAlt'),
                title: t('wood.gallery.cuttingBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Cuisine',
                text: 'Finition Protectrice & Alimentaire',
                badge: 'Sur Mesure'
              },
              
              {
                src: '/images/bois-epoxy/galerie/IMG_2547.jpeg',
                alt: t('wood.gallery.cutting2BoardAlt'),
                title: t('wood.gallery.cutting2BoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Cuisine',
                text: 'Finition Protectrice & Alimentaire',
                badge: 'Sur Mesure'
              },
              
              {
                src: '/images/bois-epoxy/galerie/IMG_3270.jpeg',
                alt: t('wood.gallery.ouvres-bouteillesTitle'),
                
                title: t('wood.gallery.ouvres-bouteillesTitle'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Ouvres-bouteilles',
                text: t('wood.gallery.ouvres-bouteillesText'),
                badge: 'Artisanat'
              },
                {
                src: '/images/bois-epoxy/galerie/IMG_4029.jpeg',
                alt: t('wood.gallery.cuttingCNCBoardAlt'),
                title: t('wood.gallery.cuttingCNCBoardText'),
                category: 'Planches & Art de la table',
                categoryLabel: 'Art de la Table',
                text: 'Bois Massif, Époxy & Huile Naturelle',
                badge: 'CNC'
              }
            ]"
          />
        </div>
      </div>
    </section>

    <section class="bg-breddy-surface py-14 sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container grid gap-8 sm:gap-12 md:grid-cols-2 md:gap-24">
        <div>
          <p class="eyebrow text-breddy-bronze">{{ t('wood.material.eyebrow') }}</p>
          <h2 class="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">{{ t('wood.material.title') }}</h2>
        </div>
        <div class="space-y-5 text-sm leading-7 text-breddy-dark/75 sm:space-y-8 md:text-base">
          <p>{{ t('wood.material.p1') }}</p>
          <p>{{ t('wood.material.p2') }}</p>
          <p>{{ t('wood.material.p3') }}</p>
          <p>{{ t('wood.material.p4') }}</p>
        </div>
      </div>

      <div class="breddy-container mt-14 border-t border-breddy-stone/45 pt-14 sm:mt-20 sm:pt-20">
        <div class="grid gap-6 sm:gap-10 md:grid-cols-2 md:gap-24">
          <div>
            <p class="eyebrow text-breddy-bronze">{{ t('wood.material.restoration.eyebrow') }}</p>
            <h3 class="mt-4 text-2xl font-semibold leading-[1.06] tracking-[-.03em] sm:mt-5 sm:text-3xl md:text-5xl">
              {{ t('wood.material.restoration.title') }}
            </h3>
          </div>
          <div class="space-y-4 text-sm leading-7 text-breddy-dark/75 sm:space-y-6 md:text-base">
            <p class="font-medium text-breddy-dark">{{ t('wood.material.restoration.p1') }}</p>
            <p>{{ t('wood.material.restoration.p2') }}</p>
          </div>
        </div>

        <div class="mt-10 grid items-center gap-4 sm:mt-14 sm:gap-6 md:grid-cols-[1fr_1fr_auto_1fr]">
          <figure class="group overflow-hidden border border-breddy-stone/50 bg-white">
            <div class="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
              <img
                :src="useAssetPath('/images/bois-epoxy/galerie/IMG.5020.png')"
                :alt="t('wood.material.restoration.img1Alt')"
                class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              >
              <span class="absolute left-3 top-3 border border-white/20 bg-breddy-charcoal/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[.2em] text-breddy-ivory">
                {{ t('wood.material.restoration.beforeLabel') }}
              </span>
            </div>
            <figcaption class="border-t border-breddy-stone/40 px-4 py-3 text-[10px] font-medium uppercase tracking-[.16em] text-breddy-dark/70">
              {{ t('wood.material.restoration.img1Caption') }}
            </figcaption>
          </figure>

          <figure class="group overflow-hidden border border-breddy-stone/50 bg-white">
            <div class="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
              <img
                :src="useAssetPath('/images/bois-epoxy/galerie/IMG.5022.png')"
                :alt="t('wood.material.restoration.img2Alt')"
                class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              >
              <span class="absolute left-3 top-3 border border-white/20 bg-breddy-charcoal/85 px-3 py-1 text-[9px] font-semibold uppercase tracking-[.2em] text-breddy-ivory">
                {{ t('wood.material.restoration.beforeLabel') }}
              </span>
            </div>
            <figcaption class="border-t border-breddy-stone/40 px-4 py-3 text-[10px] font-medium uppercase tracking-[.16em] text-breddy-dark/70">
              {{ t('wood.material.restoration.img2Caption') }}
            </figcaption>
          </figure>

          <div class="flex items-center justify-center py-1 md:py-2">
            <span class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-breddy-bronze/60 bg-breddy-ivory text-xs font-semibold tracking-[.18em] text-breddy-bronze">
              {{ t('wood.material.restoration.vsLabel') }}
            </span>
          </div>

          <figure class="group overflow-hidden border border-breddy-bronze/60 bg-white shadow-sm">
            <div class="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
              <img
                :src="useAssetPath('/images/bois-epoxy/galerie/IMG_5025.png')"
                :alt="t('wood.material.restoration.img3Alt')"
                class="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
              >
              <span class="absolute left-3 top-3 bg-breddy-bronze px-3 py-1 text-[9px] font-semibold uppercase tracking-[.2em] text-breddy-ivory">
                {{ t('wood.material.restoration.afterLabel') }}
              </span>
            </div>
            <figcaption class="border-t border-breddy-bronze/30 px-4 py-3 text-[10px] font-semibold uppercase tracking-[.16em] text-breddy-bronze">
              {{ t('wood.material.restoration.img3Caption') }}
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <section class="bg-breddy-dark py-14 text-breddy-ivory sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container flex flex-col gap-6 sm:gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p class="eyebrow text-breddy-bronze">{{ t('wood.cta.eyebrow') }}</p>
          <h2 class="mt-4 max-w-3xl text-3xl font-semibold leading-[1.04] tracking-[-.035em] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">{{ t('wood.cta.title') }}</h2>
        </div>
        <NuxtLink :to="localePath('/contact')" class="inline-flex w-full justify-center border border-breddy-bronze px-7 py-4 text-[10px] font-semibold uppercase tracking-[.18em] transition hover:bg-breddy-bronze sm:w-fit">{{ t('common.request') }} →</NuxtLink>
      </div>
    </section>
  </div>
</template>

