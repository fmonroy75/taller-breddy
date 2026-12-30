

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  telemetry: false,

  experimental: {
    appManifest: false
  },

  modules: [
    '@nuxtjs/tailwindcss',
    'vuetify-nuxt-module',
    '@nuxtjs/i18n'
  ],

  css: [
    'vuetify/styles',
    '@mdi/font/css/materialdesignicons.css',
    '~/assets/css/main.css'
  ],

  vuetify: {
    vuetifyOptions: {
      theme: {
        defaultTheme: 'breddyLight',
        themes: {
          breddyLight: {
            dark: false,
            colors: {
              primary: '#171717',
              secondary: '#9B7454',
              surface: '#F7F5F1',
              background: '#F7F5F1'
            }
          }
        }
      }
    }
  },

  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'fr',
    detectBrowserLanguage: false,
    locales: [
      { code: 'fr', name: 'Français', language: 'fr-CA', file: 'fr.json' },
      { code: 'en', name: 'English', language: 'en-CA', file: 'en.json' }
    ],
    langDir: 'locales'
  },

  app: {
    // para git baseURL: process.env.NUXT_APP_BASE_URL || '/taller-breddy/',
    baseURL: '/',
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [
        { name: 'theme-color', content: '#171717' },
        { name: 'format-detection', content: 'telephone=no' }
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous' }
      ]
    }
  },

  nitro: {
    prerender: {
      routes: ['/robots.txt', '/sitemap.xml', '/llms.txt']
    }
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://www.latelierbreddy.com',
      emailjsServiceId: process.env.NUXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_9kzlb8r',
      emailjsTemplateId: process.env.NUXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_nh2t77j',
      emailjsPublicKey: process.env.NUXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'm8RSGUsDHxNz7JxAU'
    }
  }
})
