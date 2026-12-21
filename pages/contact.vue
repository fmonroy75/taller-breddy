<script setup lang="ts">
const { t } = useI18n()

usePageSeo({
  titleKey: 'seo.contact.title',
  descriptionKey: 'seo.contact.description',
  path: '/contact',
  imageAltKey: 'contact.hero.imageAlt',
  pageType: 'ContactPage'
})
</script>

<template>
  <div>
    <PageHero :eyebrow="t('contact.hero.eyebrow')" :title="t('contact.hero.title')" :description="t('contact.hero.description')" image="/images/accueil/contact.png" :image-alt="t('contact.hero.imageAlt')" compact />

    <section class="bg-breddy-ivory py-14 sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container grid gap-10 sm:gap-14 md:grid-cols-[.7fr_1.3fr] md:gap-24">
        <div>
          <p class="eyebrow text-breddy-bronze">{{ t('contact.info.eyebrow') }}</p>
          <h2 class="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-.035em] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">{{ t('contact.info.title') }}</h2>
          <div class="mt-8 space-y-4 text-sm leading-7 text-breddy-dark/70 sm:mt-10 sm:space-y-5">
            <p><strong class="text-breddy-ink">{{ t('contact.info.locationLabel') }}</strong><br>Granby, Québec</p>
            <p><strong class="text-breddy-ink">{{ t('contact.info.emailLabel') }}</strong><br><a href="mailto:breddy.atelier24@gmail.com" class="breddy-link-line break-all">breddy.atelier24@gmail.com</a></p>
            <p><strong class="text-breddy-ink">{{ t('contact.info.phoneLabel') }}</strong><br><a href="tel:+15146099234" class="breddy-link-line">514-609-9234</a></p>
            <p><strong class="text-breddy-ink">{{ t('contact.info.hoursLabel') }}</strong><br>{{ t('contact.info.hours') }}</p>
          </div>
          <div class="mt-8 border-t border-breddy-stone/40 pt-6 text-sm leading-7 text-breddy-dark/65 sm:mt-10">
            <p>{{ t('contact.info.socialTitle') }}</p>
            <div class="mt-4 flex flex-wrap gap-6 text-[10px] font-semibold uppercase tracking-[.18em] text-breddy-bronze">
              <a href="https://www.instagram.com/atelier_breddy/" target="_blank" rel="noopener noreferrer" class="py-1 transition "><span>Instagram</span></a>
              <a href="https://www.facebook.com/61557737175562/"  target="_blank" rel="noopener noreferrer" class="py-1 transition "><span>Facebook</span></a>
              
              
            </div>
           <!-- <p class="mt-3 text-xs text-breddy-dark/45">{{ t('contact.info.socialPending') }}</p>-->
          </div>
        </div>

        <div class="border border-breddy-stone/30 bg-breddy-surface p-5 sm:p-7 md:p-10">
          <p class="eyebrow text-breddy-bronze">{{ t('contact.form.eyebrow') }}</p>
          <h2 class="mt-4 text-2xl font-semibold tracking-[-.025em] sm:mt-6 sm:text-3xl md:text-4xl">{{ t('contact.form.title') }}</h2>
          <p class="mt-3 max-w-2xl text-sm leading-7 text-breddy-dark/65 sm:mt-4">{{ t('contact.form.description') }}</p>
          <div class="mt-7 sm:mt-9">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>

    <section class="bg-breddy-charcoal py-14 text-breddy-ivory sm:py-20 md:py-28 lg:py-32">
      <div class="breddy-container grid gap-6 sm:gap-10 md:grid-cols-[1fr_1.2fr] md:items-end">
        <div>
          <p class="eyebrow text-breddy-bronze">{{ t('contact.project.eyebrow') }}</p>
          <h2 class="mt-4 text-3xl font-semibold leading-[1.04] tracking-[-.035em] sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">{{ t('contact.project.title') }}</h2>
        </div>
        <p class="max-w-2xl text-sm leading-7 text-breddy-stone md:text-base">{{ t('contact.project.text') }}</p>
      </div>
    </section>
  </div>
</template>
