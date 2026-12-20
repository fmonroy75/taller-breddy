
<script setup lang="ts">
import emailjs from '@emailjs/browser'

const { t } = useI18n()

const form = reactive({
  name: '',
  email: '',
  project: '',
  message: ''
})

const sending = ref(false)
const status = ref<'success' | 'error' | null>(null)

const EMAILJS_SERVICE_ID = 'service_of7fyne'
const EMAILJS_TEMPLATE_ID = 'template_nh2t77j'
const EMAILJS_PUBLIC_KEY = 'm8RSGUsDHxNz7JxAU'

async function submitForm() {
  if (sending.value) return

  status.value = null
  sending.value = true

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        name: form.name,
        email: form.email,
        reply_to: form.email,
        project: form.project,
        message: form.message
      },
      EMAILJS_PUBLIC_KEY
    )

    status.value = 'success'

    form.name = ''
    form.email = ''
    form.project = ''
    form.message = ''

  } catch (error) {
    console.error('EmailJS error:', error)
    status.value = 'error'

  } finally {
    sending.value = false
  }
}
</script>

<template>
  <form class="grid gap-5 sm:gap-7" @submit.prevent="submitForm">

    <div class="grid gap-5 sm:gap-7 md:grid-cols-2">

      <label class="field-label">
        <span>{{ t('contact.form.name') }}</span>
        <input
          v-model="form.name"
          class="field-input"
          type="text"
          required
          autocomplete="name"
        >
      </label>

      <label class="field-label">
        <span>{{ t('contact.form.email') }}</span>
        <input
          v-model="form.email"
          class="field-input"
          type="email"
          required
          autocomplete="email"
          placeholder="exemple@email.com"
        >
      </label>

    </div>

    <label class="field-label">
      <span>{{ t('contact.form.project') }}</span>

      <select
        v-model="form.project"
        class="field-input"
        required
      >
        <option value="" disabled>
          {{ t('contact.form.projectPlaceholder') }}
        </option>

        <option value="Conception & impression 3D">
          {{ t('contact.form.project3d') }}
        </option>

        <option value="Usinage CNC & Gravure">
          {{ t('contact.form.projectCNC') }}
        </option>

        <option value="Soudure & métal">
          {{ t('contact.form.projectMetal') }}
        </option>

        <option value="Bois & époxy">
          {{ t('contact.form.projectWood') }}
        </option>

        <option value="Autre">
          {{ t('contact.form.projectOther') }}
        </option>
      </select>
    </label>

    <label class="field-label">
      <span>{{ t('contact.form.message') }}</span>

      <textarea
        v-model="form.message"
        class="field-input min-h-40 resize-y"
        rows="6"
        required
      />
    </label>

    <div class="flex flex-col gap-4 border-t border-breddy-stone/20 pt-6 sm:flex-row sm:items-center sm:justify-between">

      <p class="max-w-xl text-xs leading-6 text-breddy-dark/55">
        {{ t('contact.form.note') }}
      </p>

      <button
        class="inline-flex w-full items-center justify-center bg-breddy-ink px-7 py-4 text-[10px] font-semibold uppercase tracking-[.18em] text-white transition hover:bg-breddy-bronze disabled:cursor-not-allowed disabled:opacity-50 sm:w-fit"
        type="submit"
        :disabled="sending"
      >
        <span v-if="sending">Envoi en cours...</span>
        <span v-else>{{ t('contact.form.submit') }}</span>
      </button>

    </div>

    <p
      v-if="status === 'success'"
      class="text-xs leading-6 text-green-700"
      role="status"
    >
      {{ t('contact.form.success') }}
    </p>

    <p
      v-if="status === 'error'"
      class="text-xs leading-6 text-red-600"
      role="alert"
    >
      {{ t('contact.form.error') }}
    </p>

  </form>
</template>
