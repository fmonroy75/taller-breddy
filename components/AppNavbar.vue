<script setup lang="ts">
const { locale, locales, setLocale, t } = useI18n()
const localePath = useLocalePath()
const mobileOpen = ref(false)

const links = computed(() => [
  { key: 'home', path: '/' },
  { key: 'wood', path: '/bois-epoxy' },
  { key: 'metal', path: '/soudure-metal' },
  { key: 'threed', path: '/conception-3d' },
  { key: 'contact', path: '/contact' }
])

function changeLocale(code: string) {
  setLocale(code)
  mobileOpen.value = false
}

const logoSrc = computed(() => useAssetPath('/images/brand/logo-breddy.png'))
</script>

<template>
  <header class="absolute inset-x-0 top-0 z-50 text-white">
    <div class="breddy-container">
      <div class="flex min-h-20 items-center justify-between border-b border-white/15 md:min-h-24">
        <NuxtLink :to="localePath('/')" aria-label="L'atelier BREDDY Inc." class="group flex items-center py-2">
          <img :src="logoSrc" alt="L'atelier BREDDY Inc." class="h-12 w-12 object-contain transition duration-300 group-hover:opacity-75 md:h-16 md:w-16" style="mix-blend-mode: screen;">
        </NuxtLink>

        <nav class="hidden items-center gap-7 xl:flex" aria-label="Navigation principale">
          <NuxtLink
            v-for="link in links"
            :key="link.key"
            :to="localePath(link.path)"
            class="text-[10px] font-semibold uppercase tracking-[.18em] text-white/80 transition hover:text-white"
            active-class="text-white"
          >
            {{ t(`nav.${link.key}`) }}
          </NuxtLink>
        </nav>

        <div class="hidden items-center gap-5 xl:flex">
          <div class="flex items-center gap-2 text-[10px] font-semibold tracking-[.18em]">
            <button v-for="loc in locales" :key="loc.code" type="button" :class="locale === loc.code ? 'text-white' : 'text-white/40 hover:text-white/75'" @click="changeLocale(loc.code)">
              {{ String(loc.code).toUpperCase() }}
            </button>
          </div>
          <NuxtLink :to="localePath('/contact')" class="border border-white/65 px-5 py-3 text-[10px] font-semibold uppercase tracking-[.16em] transition hover:bg-white hover:text-breddy-ink">
            {{ t('nav.quote') }}
          </NuxtLink>
        </div>

        <button
          type="button"
          class="inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-white xl:hidden"
          :aria-expanded="mobileOpen"
          :aria-label="mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="mobileOpen = !mobileOpen"
        >
          <span class="text-2xl leading-none">{{ mobileOpen ? '×' : '≡' }}</span>
        </button>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="mobileOpen" class="border-b border-white/10 bg-breddy-ink/95 px-5 py-6 backdrop-blur-md xl:hidden">
        <nav class="flex flex-col gap-3">
          <NuxtLink
            v-for="link in links"
            :key="link.key"
            :to="localePath(link.path)"
            class="py-2 text-xs font-medium uppercase tracking-[.18em] text-white/85 transition hover:text-white"
            active-class="text-breddy-bronze"
            @click="mobileOpen = false"
          >
            {{ t(`nav.${link.key}`) }}
          </NuxtLink>
          <div class="mt-2 flex gap-3 border-t border-white/10 pt-5 text-xs tracking-[.18em]">
            <button
              v-for="loc in locales"
              :key="loc.code"
              type="button"
              class="min-h-10 border px-4 py-2 transition"
              :class="locale === loc.code ? 'border-breddy-bronze text-white' : 'border-white/15 text-white/50'"
              @click="changeLocale(loc.code)"
            >
              {{ String(loc.code).toUpperCase() }}
            </button>
          </div>
          <NuxtLink :to="localePath('/contact')" class="mt-2 inline-flex w-full justify-center bg-white px-5 py-3.5 text-xs font-semibold uppercase tracking-[.16em] text-breddy-ink sm:w-fit" @click="mobileOpen = false">
            {{ t('nav.quote') }}
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active { transition: opacity .2s ease; }
.fade-enter-from,
.fade-leave-to { opacity: 0; }
</style>
