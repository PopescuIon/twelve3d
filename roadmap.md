## 2026-10-28 21:28 — Translate all category texts (kids + corporate + models tabs) to RU
## 2026-10-28 21:29 — Rename corporate model 'Alto Garage' to 'Auto Garage'
## 2026-10-28 21:30 — Translate first tab (Modele Ceasuri) description to RU

## Current review
- [x] Check backend and run deep security review.
- [x] Fix verified security vulnerabilities and check contact/navigation regressions.
- [x] Review the site generally and report prioritized improvements without redesigning it.
- [x] Update and check the TikTok link for @twelve.ceasuri.perete.
- [ ] Configure server-validated anti-bot email delivery: blocked on email/CAPTCHA service configuration; current EmailJS delivery retained.

## Black Friday banner
- [x] Add compact top Black Friday banner with orange accent and two-row-tall rounded button.
- [x] Simulate December 1 (00:00:00) to verify the banner disappears completely, then restore normal date.

## SEO review
- [x] Add sitemap generator (`scripts/generate-sitemap.ts`), generate `public/sitemap.xml`, and reference it in `public/robots.txt`.

## Colecția Premium & Minimalist prices
- [x] Update Model Minimalist prices (699 -> 898 lei, 799 -> 998 lei).
- [x] Add distinct „Colecția Premium” tab with premium badge/icon/accent and exact RO/RU description.
- [x] Add „Model Royal Yin & Yang” (carousel 1–3, Ø 50 cm 5500 lei / Ø 1 m 9500 lei) and „Model Loft” (carousel 4–5, Ø 50 cm 15 000 lei / Ø 1 m 20 000 lei).
- [ ] Add „Model Helios” in Colecția Premium: waiting on user photos and prices.
- [x] Replace the Premium description and add Royal Solis / Royal Meridian with the four uploaded photos.
- [x] Add previous/next controls to the collection lightbox and verify carousel, zoom and navigation.
- [x] Auto-advance each Premium model carousel on hover and stop/reset on mouse leave.
- [x] Animate the Premium crown icon so the category stands out.
- [x] Reorder Model Royal Yin & Yang photos to match the three newly uploaded images.
- [x] Add Model Golden Eclipse with two unique uploaded photos, Ø 1 m at 35 000 lei, and verify carousel/lightbox navigation.
