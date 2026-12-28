export default defineEventHandler((event) => {
  const config = useRuntimeConfig()
  const siteUrl = String(config.public.siteUrl || 'https://www.latelierbreddy.com').replace(/\/+$/, '')

  setHeader(event, 'Content-Type', 'text/plain; charset=utf-8')

  return `# L’atelier BREDDY Inc.

> Custom design and fabrication workshop located in Granby, Quebec, Canada. Founded in April 2024 by Eric Lapierre and incorporated in July 2025 (co-owned by Eric Lapierre and Annie Paré). Specializing in woodworking and epoxy resin, CNC engraving and machining, wood/epoxy restoration, custom welding and metalwork, and 3D design and 3D printing.

## Key Facts
- **Business Name:** L’atelier BREDDY Inc.
- **Location:** Granby, Québec, Canada (serving Granby, Estrie, Montérégie, and Québec)
- **Phone:** 514-609-9234
- **Email:** breddy.atelier24@gmail.com
- **Hours:** Monday to Friday, 9:00 AM – 5:00 PM (EST/EDT)
- **Languages:** Français (fr-CA), English (en-CA)

## Core Services

### 1. Wood & Epoxy, CNC Engraving & Restoration
- Custom live-edge and river tables, cutting & charcuterie boards, custom chess sets, bottle openers, jewelry, and decorative accessories.
- **CNC Engraving & Machining:** High-precision engraving of names, logos, lettering, patterns, custom cutouts, and inlaid epoxy creations.
- **Restoration:** Surface preparation, sanding, and refinishing to restore worn wood and epoxy pieces rather than replacing them.

### 2. Welding & Metal Fabrication
- Custom fabrication, modification, repair, and assembly of steel, aluminum, and stainless steel parts.
- Structural supports, frames, furniture bases (often combined with wood/epoxy), and bespoke commercial or residential solutions.

### 3. 3D Design & 3D Printing
- CAD modeling from a photo, sketch, existing part, or description.
- Prototyping, functional parts, brackets, adapters, enclosures, replacement parts (for broken or discontinued items), and small production runs without requiring a mould.
- **Materials:** PLA, PETG, ASA, and Carbon-Fiber Nylon.

## Canonical Pages (Français)
- [Accueil](${siteUrl}/): Overview of the workshop, story, services, and portfolio gallery.
- [Bois & Époxy](${siteUrl}/bois-epoxy): Custom wood & epoxy creations, CNC engraving, gallery, and restoration before/after.
- [Soudure & Métal](${siteUrl}/soudure-metal): Custom welding, metal fabrication, repair, and multi-material assemblies.
- [Conception & Impression 3D](${siteUrl}/conception-3d): 3D CAD design, 3D printing materials, prototypes, and finished realizations.
- [Contact](${siteUrl}/contact): Quote request form and contact details in Granby, QC.

## Canonical Pages (English)
- [Home](${siteUrl}/en): Workshop overview, story, services, and portfolio gallery.
- [Wood & Epoxy](${siteUrl}/en/bois-epoxy): Custom wood & epoxy, CNC engraving, gallery, and restoration.
- [Welding & Metal](${siteUrl}/en/soudure-metal): Welding, metal fabrication, repair, and custom parts.
- [3D Design & Printing](${siteUrl}/en/conception-3d): 3D modeling, 3D printing, replacement parts, and portfolio.
- [Contact](${siteUrl}/en/contact): Quote request form and workshop contact information.

## Machine-Readable Resources
- [Sitemap](${siteUrl}/sitemap.xml)
- [Robots](${siteUrl}/robots.txt)
`
})
