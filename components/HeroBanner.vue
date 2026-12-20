<script setup lang="ts">
interface Props {
  eyebrow: string
  title: string
  description?: string
  image: string
  imageAlt?: string
  imagePosition?: string
  compact?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  description: '',
  imageAlt: '',
  imagePosition: 'center',
  compact: false
})

const resolvedImage = computed(() => useAssetPath(props.image))
</script>

<template>
  <section class="hero-banner" :class="{ 'hero-banner--compact': props.compact }">
    <img
      v-if="resolvedImage"
      :src="resolvedImage"
      :alt="props.imageAlt || props.title"
      class="hero-image"
      :style="{ objectPosition: props.imagePosition }"
      :fetchpriority="props.compact ? 'auto' : 'high'"
    >

    <div class="hero-overlay" />

    <div class="hero-frame" aria-hidden="true" />

    <div class="hero-content">
      <span class="eyebrow">
        {{ props.eyebrow }}
      </span>

      <h1>
        {{ props.title }}
      </h1>

      <p v-if="props.description">
        {{ props.description }}
      </p>

      <div class="hero-line" />
    </div>
  </section>
</template>

<style scoped>
/* Mobile-first base styles */
.hero-banner {
  position: relative;
  width: 100%;
  min-height: 440px;
  overflow: hidden;
  background: #080d12;
  display: flex;
  align-items: flex-end;
}

.hero-banner--compact {
  min-height: 380px;
}

.hero-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1.02);
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(3, 7, 12, 0.55) 0%,
    rgba(3, 7, 12, 0.84) 55%,
    rgba(3, 7, 12, 0.96) 100%
  );
}

.hero-frame {
  position: absolute;
  top: -15%;
  left: -12%;
  width: 96%;
  height: 130%;
  border: 1px solid rgba(184, 132, 83, 0.3);
  clip-path: polygon(
    0 0,
    85% 0,
    100% 50%,
    85% 100%,
    0 100%
  );
  background: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0.25),
    transparent
  );
  pointer-events: none;
}

.hero-content {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 560px;
  padding: 112px 20px 44px;
  color: white;
}

.eyebrow {
  display: block;
  color: #c18b55;
  font-size: 10px;
  letter-spacing: 2px;
  margin-bottom: 16px;
}

.hero-content h1 {
  font-size: clamp(2rem, 8vw, 3.625rem);
  line-height: 1;
  font-weight: 750;
  margin: 0 0 18px;
}

.hero-content p {
  max-width: 390px;
  font-size: 14px;
  line-height: 1.75;
  color: #d0d0d0;
}

.hero-line {
  width: 65px;
  height: 2px;
  background: #a97948;
  margin-top: 22px;
}

/* Tablet and desktop enhancement */
@media (min-width: 768px) {
  .hero-banner {
    min-height: 520px;
    align-items: center;
  }

  .hero-banner--compact {
    min-height: 430px;
  }

  .hero-overlay {
    background: linear-gradient(
      90deg,
      rgba(3, 7, 12, 0.98) 0%,
      rgba(3, 7, 12, 0.90) 25%,
      rgba(3, 7, 12, 0.55) 43%,
      rgba(3, 7, 12, 0.05) 75%
    );
  }

  .hero-frame {
    top: -20%;
    left: -8%;
    width: 57%;
    height: 140%;
    border-color: rgba(184, 132, 83, 0.35);
  }

  .hero-content {
    width: 45%;
    padding: 136px 5% 64px;
  }

  .eyebrow {
    margin-bottom: 24px;
  }

  .hero-content h1 {
    line-height: 0.98;
    margin-bottom: 22px;
  }

  .hero-content p {
    font-size: 13px;
    line-height: 1.8;
  }

  .hero-line {
    margin-top: 28px;
  }
}
</style>
