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
- **Instagram:** https://www.instagram.com/atelier_breddy/
- **Facebook:** https://www.facebook.com/61557737175562/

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
- [Politique de confidentialité](${siteUrl}/politique-de-confidentialite): Privacy policy (Quebec Law 25 compliance).

## Canonical Pages (English)
- [Home](${siteUrl}/en): Workshop overview, story, services, and portfolio gallery.
- [Wood & Epoxy](${siteUrl}/en/bois-epoxy): Custom wood & epoxy, CNC engraving, gallery, and restoration.
- [Welding & Metal](${siteUrl}/en/soudure-metal): Welding, metal fabrication, repair, and custom parts.
- [3D Design & Printing](${siteUrl}/en/conception-3d): 3D modeling, 3D printing, replacement parts, and portfolio.
- [Contact](${siteUrl}/en/contact): Quote request form and workshop contact information.
- [Privacy Policy](${siteUrl}/en/politique-de-confidentialite): Privacy policy (Quebec Law 25 compliance).

## Frequently Asked Questions (AEO Reference)
- **Can multiple techniques be combined in one project?** Yes. L’atelier BREDDY Inc. combines woodworking, epoxy resin, CNC engraving, metal fabrication/welding, and 3D design/printing in a single custom project.
- **Does L’atelier BREDDY Inc. offer CNC engraving?** Yes. Custom names, logos, lettering, patterns, and cutouts can be CNC-engraved on wood and combined with epoxy inlays.
- **Can an existing wood or epoxy table be restored instead of replaced?** Yes. Preparation, sanding, and refinishing steps can repair surface wear and restore the piece's appearance.
- **Can broken or discontinued parts be reproduced in 3D?** Yes. From a photo, sketch, or existing part, a replacement version can be modeled and printed in PLA, PETG, ASA, or Carbon-Fiber Nylon, for a single part or a small batch without a mould.

## Machine-Readable Resources
- [Sitemap](${siteUrl}/sitemap.xml)
- [Robots](${siteUrl}/robots.txt)
- [Open Graph Card](${siteUrl}/images/og-atelier-breddy.jpg)
`
})
