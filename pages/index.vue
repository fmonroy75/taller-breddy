<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

usePageSeo({
  titleKey: 'seo.home.title',
  descriptionKey: 'seo.home.description',
  path: '/',
  imageAltKey: 'home.hero.imageAlt'
})

const services = [
  { key: 'conception3d', href: '/conception-3d' },
  { key: 'soudure', href: '/soudure-metal' },
  { key: 'bois', href: '/bois-epoxy' }
]
</script>

<template>
  <div>
    <PageHero
      :eyebrow="t('home.hero.eyebrow')"
      :title="t('home.hero.title')"
      :description="t('home.hero.description')"
      image="/images/accueil/portada.png"
      :image-alt="t('home.hero.imageAlt')"
    />

    <section class="bg-breddy-ivory py-14 sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container">
        <div class="grid gap-8 sm:gap-12 md:grid-cols-[.8fr_1.2fr] md:gap-24">
          <div>
            <p class="eyebrow text-breddy-bronze">{{ t('home.history.eyebrow') }}</p>
            <h2 class="mt-4 max-w-xl text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">{{ t('home.history.title') }}</h2>
          </div>
          <div class="max-w-2xl space-y-5 text-sm leading-7 text-breddy-dark/75 sm:space-y-6 md:text-base">
            <p>{{ t('home.history.p1') }}</p>
            <p>{{ t('home.history.p2') }}</p>
            <p>{{ t('home.history.p3') }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="bg-breddy-charcoal py-14 text-breddy-ivory sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container">
        <SectionIntro :eyebrow="t('home.services.eyebrow')" :title="t('home.services.title')" :text="t('home.services.text')" dark />
        <div class="mt-10 grid gap-px bg-breddy-stone/15 sm:mt-14 md:mt-16 md:grid-cols-3">
          <NuxtLink
            v-for="service in services"
            :key="service.key"
            :to="localePath(service.href)"
            class="group bg-breddy-charcoal p-6 transition hover:bg-breddy-dark sm:min-h-64 sm:p-8 md:min-h-72 md:p-10"
          >
            <span class="text-[10px] tracking-[.2em] text-breddy-bronze">{{ t(`home.services.${service.key}.number`) }}</span>
            <h3 class="mt-5 text-2xl font-semibold tracking-[-.025em] sm:mt-8 sm:text-3xl">{{ t(`home.services.${service.key}.title`) }}</h3>
            <p class="mt-4 text-sm leading-7 text-breddy-stone sm:mt-5">{{ t(`home.services.${service.key}.text`) }}</p>
            <span class="mt-6 inline-flex text-[10px] font-semibold uppercase tracking-[.18em] text-breddy-ivory/70 transition group-hover:text-breddy-bronze sm:mt-8">{{ t('common.discover') }} →</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="bg-breddy-surface py-14 sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container">
        <SectionIntro :eyebrow="t('home.gallery.eyebrow')" :title="t('home.gallery.title')" :text="t('home.gallery.text')" />
        <div class="mt-10 sm:mt-14">
          <GalleryGrid
            :items="[
              { src: '/images/soudure-metal/galerie/IMG_3133.JPEG', alt: t('home.gallery.metalAlt'), title: t('home.gallery.metalTitle'), text: t('home.gallery.metalText'), category: 'soudure&metal' },
              { src: '/images/bois-epoxy/galerie/mesa.PNG', alt: t('home.gallery.tableAlt'), title: t('home.gallery.tableTitle'), text: t('home.gallery.tableText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_2186.JPEG', alt: t('home.gallery.chessAlt'), title: t('home.gallery.chessTitle'), text: t('home.gallery.chessText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_4034.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_1222.JPEG', alt: t('home.gallery.tableAlt'), title: t('home.gallery.tableTitle'), text: t('home.gallery.tableText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_2547.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },              
              { src: '/images/bois-epoxy/galerie/IMG_3290.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },                 
              { src: '/images/bois-epoxy/galerie/IMG_3293.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },   
              { src: '/images/bois-epoxy/galerie/IMG_3610.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_3622.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_3625.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_3701.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_5025.png', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'),span: 'large' },
              { src: '/images/conception-3d/galerie/IMG_3681.JPEG', alt: t('home.gallery.3dAlt'), title: t('home.gallery.3dTitle'), text: t('home.gallery.3dText'), category: 'conception 3d' },
              { src: '/images/conception-3d/galerie/IMG_3668.JPEG', alt: t('home.gallery.3dAlt'), title: t('home.gallery.3dTitle'), text: t('home.gallery.3dText'), category: 'conception 3d' },

              { src: '/images/bois-epoxy/galerie/IMG_0770.png', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' },
              { src: '/images/bois-epoxy/galerie/IMG_3642.JPEG', alt: t('home.gallery.epoxyAlt'), title: t('home.gallery.epoxyTitle'), text: t('home.gallery.epoxyText'), category: 'wood&epoxy' }



 //             { src: '/images/accueil/realisation-table.PNG', alt: t('home.gallery.tableAlt'), title: t('home.gallery.tableTitle'), text: t('home.gallery.tableText'), span: 'large' },
 //             { src: '/images/accueil/realisation-jeu.PNG', alt: t('home.gallery.chessAlt'), title: t('home.gallery.chessTitle'), text: t('home.gallery.chessText') },
 //             { src: '/images/bois-epoxy/galerie/ajedrez2.PNG', alt: t('home.gallery.detailAlt'), title: t('home.gallery.detailTitle'), text: t('home.gallery.detailText') }
            ]"
          />
        </div>
      </div>
    </section>

    <section class="bg-breddy-dark py-14 text-breddy-ivory sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container grid gap-6 sm:gap-10 md:grid-cols-[1fr_1.15fr] md:items-end">
        <p class="eyebrow text-breddy-bronze">{{ t('home.cta.eyebrow') }}</p>
        <div>
          <h2 class="max-w-4xl text-3xl font-semibold leading-[1.04] tracking-[-.035em] sm:text-4xl md:text-5xl lg:text-6xl">{{ t('home.cta.title') }}</h2>
          <p class="mt-5 max-w-2xl text-sm leading-7 text-breddy-stone sm:mt-7 md:text-base">{{ t('home.cta.text') }}</p>
          <NuxtLink :to="localePath('/contact')" class="mt-7 inline-flex w-full justify-center border border-breddy-bronze px-7 py-4 text-[10px] font-semibold uppercase tracking-[.18em] transition hover:bg-breddy-bronze hover:text-breddy-ivory sm:mt-9 sm:w-auto">{{ t('common.request') }} →</NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
