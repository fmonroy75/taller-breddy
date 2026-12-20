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
    :class="props.compact ? 'min-h-[48svh] md:min-h-[56vh]' : 'min-h-[68svh] md:min-h-[76vh]'"
  >
    <div v-if="props.image" class="absolute inset-0 -z-20">
      <img
        :src="useAssetPath(props.image)"
        :alt="props.imageAlt || props.title"
        class="h-full w-full object-cover object-center brightness-100 md:object-contain md:object-right"
        :fetchpriority="props.compact ? 'auto' : 'high'"
      >
    </div>
    <div v-else class="absolute inset-0 -z-20 bg-breddy-charcoal">
      <div class="absolute inset-0 bg-[linear-gradient(115deg,rgba(155,116,84,.14),transparent_38%,rgba(255,255,255,.03)_70%,transparent)]" />
      <div class="absolute right-[-10vw] top-1/2 h-[36vw] w-[36vw] -translate-y-1/2 rounded-full border border-breddy-bronze/30" />
      <div class="absolute right-[4vw] top-1/2 h-[22vw] w-[22vw] -translate-y-1/2 rounded-full border border-breddy-stone/15" />
    </div>
    <div class="absolute inset-0 -z-10 bg-gradient-to-t from-breddy-charcoal/95 via-breddy-charcoal/70 to-breddy-charcoal/35 md:bg-[linear-gradient(90deg,rgba(23,23,23,.94)_0%,rgba(23,23,23,.72)_26%,rgba(23,23,23,.18)_100%)]" />

    <div class="breddy-container flex min-h-[inherit] items-end pb-12 pt-28 sm:pb-16 sm:pt-36 md:pb-24 md:pt-40">
      <div class="max-w-4xl">
        <p class="eyebrow text-breddy-bronze reveal-up">{{ props.eyebrow }}</p>
        <h1 class="mt-4 max-w-4xl text-3xl font-semibold leading-[1.02] tracking-[-.035em] sm:mt-6 sm:text-5xl md:text-7xl lg:text-[6.2rem] reveal-up reveal-delay-1">
          {{ props.title }}
        </h1>
        <p v-if="props.description" class="mt-5 max-w-2xl text-sm leading-7 text-breddy-ivory/80 sm:mt-8 sm:text-base sm:leading-8 md:text-lg reveal-up reveal-delay-2">
          {{ props.description }}
        </p>
        <div class="mt-7 h-px w-16 bg-breddy-bronze/80 sm:mt-10 reveal-up reveal-delay-3" />
      </div>
    </div>
  </section>
</template>
