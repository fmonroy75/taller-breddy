
<script setup lang="ts">
interface Props {
  eyebrow: string
  title: string
  description?: string
  image?: string
  imageAlt?: string
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  description: '',
  image: '',
  imageAlt: '',
  compact: false
})
</script>

<template>
  <section
    class="relative isolate overflow-hidden bg-breddy-charcoal text-breddy-ivory"
    :class="
      props.compact
        ? 'min-h-[48svh] md:min-h-[56vh]'
        : 'min-h-[68svh] md:min-h-[76vh]'
    " 
  >
    <!-- Image de fond -->
<div v-if="props.image" class="absolute inset-0 -z-30">
  <img
    :src="useAssetPath(props.image)"
    :alt="props.imageAlt || props.title"
    class="hero-image absolute right-0 top-0 h-full w-full object-cover md:w-auto md:max-w-none"
    :fetchpriority="props.compact ? 'auto' : 'high'"
  >
</div>

    <!-- Fond décoratif sans image -->
    <div
      v-else
      class="absolute inset-0 -z-30 bg-breddy-charcoal"
    >
      <div
        class="absolute inset-0 bg-[linear-gradient(115deg,rgba(155,116,84,.14),transparent_38%,rgba(255,255,255,.03)_70%,transparent)]"
      />

      <div
        class="absolute right-[-10vw] top-1/2 h-[36vw] w-[36vw] -translate-y-1/2 rounded-full border border-breddy-bronze/30"
      />

      <div
        class="absolute right-[4vw] top-1/2 h-[22vw] w-[22vw] -translate-y-1/2 rounded-full border border-breddy-stone/15"
      />
    </div>

    <!-- Fusion progressive de l'image vers le noir -->
    <div
      v-if="props.image"
      class="hero-image-fade absolute inset-0 -z-10 pointer-events-none"
      aria-hidden="true"
    />

    <!-- Fond des pages sans image -->
    <div
      v-else
      class="absolute inset-0 -z-10 bg-breddy-charcoal"
    />

    <!-- Contenu -->
    <div
      class="breddy-container flex min-h-[inherit] items-end pb-12 pt-28 sm:pb-16 sm:pt-36 md:pb-24 md:pt-40"
    >
      <div class="max-w-4xl">

        <p class="eyebrow text-breddy-bronze reveal-up">
          {{ props.eyebrow }}
        </p>

        <h1
          class="mt-4 max-w-4xl text-3xl font-semibold leading-[1.02] tracking-[-.035em]
          sm:mt-6 sm:text-5xl md:text-7xl lg:text-[6.2rem]
          reveal-up reveal-delay-1"
        >
          {{ props.title }}
        </h1>

        <p
          v-if="props.description"
          class="mt-5 max-w-2xl text-sm leading-7 text-breddy-ivory/80
          sm:mt-8 sm:text-base sm:leading-8 md:text-lg
          reveal-up reveal-delay-2"
        >
          {{ props.description }}
        </p>

        <div
          class="mt-7 h-px w-16 bg-breddy-bronze/80 sm:mt-10
          reveal-up reveal-delay-3"
        />

      </div>
    </div>
  </section>
</template>
<style scoped>
/* Escritorio: la foto se desvanece desde su propio borde */
@media (min-width: 768px) {
  .hero-image {
    -webkit-mask-image: linear-gradient(90deg,
      transparent 0%, rgb(0 0 0 / .03) 5%, rgb(0 0 0 / .16) 13%,
      rgb(0 0 0 / .5) 25%, rgb(0 0 0 / .84) 37%,
      rgb(0 0 0 / .97) 45%, #000 50%);
    mask-image: linear-gradient(90deg,
      transparent 0%, rgb(0 0 0 / .03) 5%, rgb(0 0 0 / .16) 13%,
      rgb(0 0 0 / .5) 25%, rgb(0 0 0 / .84) 37%,
      rgb(0 0 0 / .97) 45%, #000 50%);
  }
}

/* Capa suave para que el texto se lea */
.hero-image-fade {
  background: linear-gradient(90deg,
    rgb(23 23 23 / .9) 0%, rgb(23 23 23 / .75) 20%,
    rgb(23 23 23 / .45) 40%, rgb(23 23 23 / .18) 55%,
    rgb(23 23 23 / .04) 68%, transparent 78%);
}

/* Móvil: la foto llena el hero y se funde hacia abajo */
@media (max-width: 767px) {
  .hero-image-fade {
    background: linear-gradient(0deg,
      #171717 0%, rgb(23 23 23 / .9) 22%,
      rgb(23 23 23 / .6) 45%, rgb(23 23 23 / .25) 70%,
      transparent 100%);
  }
}
</style>