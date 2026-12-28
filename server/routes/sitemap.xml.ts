export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.latelierbreddy.com').replace(/\/+$/, '')
  const today = new Date().toISOString().split('T')[0]

  const routes = [
    { path: '', priority: '1.0', changefreq: 'weekly' },
    { path: '/bois-epoxy', priority: '0.9', changefreq: 'weekly' },
    { path: '/soudure-metal', priority: '0.9', changefreq: 'weekly' },
    { path: '/conception-3d', priority: '0.9', changefreq: 'weekly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/politique-de-confidentialite', priority: '0.3', changefreq: 'yearly' }
  ]

  const urls = routes.flatMap((r) => {
    const frHref = `${siteUrl}${r.path || '/'}`
    const enHref = `${siteUrl}/en${r.path}`
    return [
      { loc: frHref, frHref, enHref, priority: r.priority, changefreq: r.changefreq },
      { loc: enHref, frHref, enHref, priority: r.priority, changefreq: r.changefreq }
    ]
  })

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
    <xhtml:link rel="alternate" hreflang="fr-CA" href="${u.frHref}" />
    <xhtml:link rel="alternate" hreflang="en-CA" href="${u.enHref}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${u.frHref}" />
  </url>`
    )
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries}
</urlset>
`
})
