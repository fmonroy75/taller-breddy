export interface PageSeoOptions {
  titleKey: string
  descriptionKey: string
  path: string
  imageAltKey?: string
  imagePath?: string
  pageType?: 'WebPage' | 'Service' | 'ContactPage'
  serviceName?: string
  faqItems?: Array<{ questionKey: string; answerKey: string }>
}

export const usePageSeo = (options: PageSeoOptions) => {
  const { t, locale } = useI18n()
  const config = useRuntimeConfig()
  const localePath = useLocalePath()
  const switchLocalePath = useSwitchLocalePath()

  const siteUrl = String(config.public.siteUrl || 'https://www.latelierbreddy.com').replace(/\/+$/, '')
  const ogImagePath = options.imagePath || '/images/og-atelier-breddy.jpg'
  const ogImageUrl = `${siteUrl}${ogImagePath.startsWith('/') ? ogImagePath : `/${ogImagePath}`}`

  const canonicalUrl = computed(() => {
    const p = localePath(options.path)
    return `${siteUrl}${p.startsWith('/') ? p : `/${p}`}`
  })

  const frUrl = computed(() => {
    const p = switchLocalePath('fr') || options.path
    return `${siteUrl}${p.startsWith('/') ? p : `/${p}`}`
  })

  const enUrl = computed(() => {
    const p = switchLocalePath('en') || (options.path === '/' ? '/en' : `/en${options.path}`)
    return `${siteUrl}${p.startsWith('/') ? p : `/${p}`}`
  })

  const ogLocale = computed(() => (locale.value === 'en' ? 'en_CA' : 'fr_CA'))
  const ogLocaleAlternate = computed(() => (locale.value === 'en' ? 'fr_CA' : 'en_CA'))
  const imageAlt = computed(() =>
    options.imageAltKey ? t(options.imageAltKey) : 'L’atelier BREDDY Inc. — Conception, fabrication et sur mesure à Granby'
  )

  useSeoMeta({
    title: () => t(options.titleKey),
    description: () => t(options.descriptionKey),
    author: 'L’atelier BREDDY Inc.',
    robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    ogTitle: () => t(options.titleKey),
    ogDescription: () => t(options.descriptionKey),
    ogType: 'website',
    ogUrl: () => canonicalUrl.value,
    ogSiteName: 'L’atelier BREDDY Inc.',
    ogLocale: () => ogLocale.value,
    ogLocaleAlternate: () => ogLocaleAlternate.value,
    ogImage: ogImageUrl,
    ogImageSecureUrl: ogImageUrl,
    ogImageType: 'image/jpeg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: () => imageAlt.value,
    twitterCard: 'summary_large_image',
    twitterTitle: () => t(options.titleKey),
    twitterDescription: () => t(options.descriptionKey),
    twitterImage: ogImageUrl,
    twitterImageAlt: () => imageAlt.value
  })

  useHead(() => {
    const isEn = locale.value === 'en'
    const orgId = `${siteUrl}/#organization`
    const websiteId = `${siteUrl}/#website`
    const pageId = `${canonicalUrl.value}#webpage`

    const graph: Record<string, unknown>[] = [
      {
        '@type': ['LocalBusiness', 'ProfessionalService'],
        '@id': orgId,
        name: 'L’atelier BREDDY Inc.',
        alternateName: ['L’Atelier Breddy inc.', 'Atelier Breddy', 'BREDDY'],
        url: siteUrl,
        logo: {
          '@type': 'ImageObject',
          url: `${siteUrl}/images/brand/logo-breddy.png`
        },
        image: `${siteUrl}/images/og-atelier-breddy.jpg`,
        description: t('seo.home.description'),
        foundingDate: '2024-04',
        founder: [
          { '@type': 'Person', name: 'Eric Lapierre' },
          { '@type': 'Person', name: 'Annie Paré' }
        ],
        telephone: '+1-514-609-9234',
        email: 'breddy.atelier24@gmail.com',
        priceRange: '$$',
        sameAs: [
          'https://www.instagram.com/atelier_breddy/',
          'https://www.facebook.com/61557737175562/'
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+1-514-609-9234',
          email: 'breddy.atelier24@gmail.com',
          contactType: 'customer service',
          areaServed: 'CA-QC',
          availableLanguage: ['French', 'English']
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Granby',
          addressRegion: 'QC',
          addressCountry: 'CA'
        },
        areaServed: [
          { '@type': 'City', name: 'Granby' },
          { '@type': 'AdministrativeArea', name: 'Estrie' },
          { '@type': 'AdministrativeArea', name: 'Montérégie' },
          { '@type': 'AdministrativeArea', name: 'Québec' }
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
            opens: '09:00',
            closes: '17:00'
          }
        ],
        knowsAbout: [
          'Woodworking and epoxy resin furniture',
          'CNC engraving and machining',
          'Wood and epoxy restoration',
          '3D design and 3D printing (PLA, PETG, ASA, Nylon carbon fiber)',
          'Welding and custom metal fabrication (steel, aluminum, stainless steel)'
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: isEn ? 'Custom Fabrication Services' : 'Services de fabrication sur mesure',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isEn ? 'Wood & Epoxy, CNC Engraving & Restoration' : 'Bois & Époxy, Gravure CNC & Restauration',
                url: `${siteUrl}${isEn ? '/en' : ''}/bois-epoxy`
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isEn ? 'Welding & Metal Fabrication' : 'Soudure & Métal',
                url: `${siteUrl}${isEn ? '/en' : ''}/soudure-metal`
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isEn ? '3D Design & 3D Printing' : 'Conception & Impression 3D',
                url: `${siteUrl}${isEn ? '/en' : ''}/conception-3d`
              }
            }
          ]
        }
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: siteUrl,
        name: 'L’atelier BREDDY Inc.',
        inLanguage: ['fr-CA', 'en-CA'],
        publisher: { '@id': orgId }
      },
      {
        '@type': options.pageType === 'ContactPage' ? 'ContactPage' : 'WebPage',
        '@id': pageId,
        url: canonicalUrl.value,
        name: t(options.titleKey),
        description: t(options.descriptionKey),
        inLanguage: isEn ? 'en-CA' : 'fr-CA',
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.eyebrow', 'main p']
        },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: ogImageUrl,
          width: 1200,
          height: 630
        }
      }
    ]

    if (options.pageType === 'Service' && options.serviceName) {
      graph.push({
        '@type': 'Service',
        name: options.serviceName,
        description: t(options.descriptionKey),
        provider: { '@id': orgId },
        areaServed: 'Granby, Québec, Canada',
        url: canonicalUrl.value
      })
    }

    if (options.path !== '/') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: t('nav.home'),
            item: `${siteUrl}${isEn ? '/en' : '/'}`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: options.serviceName || t(options.titleKey),
            item: canonicalUrl.value
          }
        ]
      })
    }

    if (options.faqItems?.length) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: options.faqItems.map(item => ({
          '@type': 'Question',
          name: t(item.questionKey),
          acceptedAnswer: {
            '@type': 'Answer',
            text: t(item.answerKey)
          }
        }))
      })
    }

    return {
      htmlAttrs: { lang: isEn ? 'en-CA' : 'fr-CA' },
      meta: [
        { name: 'geo.region', content: 'CA-QC' },
        { name: 'geo.placename', content: 'Granby' }
      ],
      link: [
        { rel: 'canonical', href: canonicalUrl.value },
        { rel: 'alternate', hreflang: 'fr-CA', href: frUrl.value },
        { rel: 'alternate', hreflang: 'en-CA', href: enUrl.value },
        { rel: 'alternate', hreflang: 'x-default', href: frUrl.value },
        { rel: 'alternate', type: 'text/plain', title: 'LLMs.txt', href: `${siteUrl}/llms.txt` }
      ],
      script: [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': graph
          })
        }
      ]
    }
  })
}
