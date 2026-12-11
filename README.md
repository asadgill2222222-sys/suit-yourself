# Suit Yourself Tailors

Static website for a men's tailoring workroom on Mina Al Arab Rd in Al Riffa, Ras Al Khaimah.

## Pages

- `about.html`
- `cloth.html`
- `contact.html`
- `faq.html`
- `index.html`
- `lookbook.html`
- `services/alterations-resizing.html`
- `services/made-to-measure-suits.html`
- `services/occasion-formal-wear.html`
- `services/trousers-waistcoats.html`
- `services.html`
- `workroom.html`

Vercel serves `404.html` for missing pages.

## Deployment

Use Vercel’s Other framework preset. Set the repository root and output directory to `.` and leave the install and build commands empty. The production origin is https://suit-yourself-tailors.vercel.app/.

To change the origin across HTML metadata, sitemap.xml, robots.txt and this README, run the command below and redeploy. Repeating it with the same origin leaves the files unchanged.

```sh
node scripts/set-site-url.mjs https://real-domain
```

## Mobile loading

Responsive WebP images declare srcset, sizes, width and height. Hero photographs and their matching preloads use high fetch priority. Below the hero, photographs load lazily and decode asynchronously. Above-the-fold fonts are preloaded. Self-hosted WOFF2 fonts use font-display: swap. Each page loads one stylesheet and a deferred script.

## Publication details

The WhatsApp number **055 639 4746** awaits owner confirmation. The Google Maps rating of **4.8** was read live on 11 Dec 2026 and appears without a review count. Photos labelled **Style inspiration** illustrate looks and do not depict the client’s work.
