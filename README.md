# GreenHarvest Farms — Demo Website

A multi-page demo website for **GreenHarvest Farms**, a fictional organic family farm
selling seasonal vegetables, free-range eggs and orchard fruit direct to families,
grocers and restaurants.

This is a portfolio concept redesign inspired by the
[Ranchflow farm template](https://www.figma.com/community/file/1685138984209655724/ranchflow-farm-free-figma-template)
by BRIX Templates, following its first home-screen direction. All copy, branding and
layout decisions here are original. Only the necessary pages are included — no template
variants, blank or utility pages.

## Stack

- **HTML5** — semantic, accessible markup, one file per page
- **Modern CSS** — custom properties, grid/flexbox, fully responsive
  (`assets/css/styles.css`)
- **Vanilla JavaScript** — hero slider, mobile navigation, product filter,
  quantity steppers, cart (localStorage) with WhatsApp checkout, scroll-reveal
  animations and animated counters (`assets/js/main.js`)
- **Google Fonts** — Sora (display/headings) + Manrope (body)
- **Images** — Unsplash (`images.unsplash.com`), no binary files in the repo
- **Hosting** — static, ready for GitHub Pages; no build step

The structure is deliberately simple so each section can be recreated 1:1 in
WordPress/Elementor later.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home — 4-slide agriculture hero slider, animated proof stats, marquee, story, featured products, how it works, testimonials, farm-visit CTA |
| `about.html` | Farm story, values, family team, timeline, testimonials |
| `products.html` | Product grid with category filter (vegetables, fruit, eggs, pantry) |
| `product-<slug>.html` | One detail page per product (9) — image, price, quantity, add to cart, specs, related products |
| `product.html` | Redirect stub to `product-heirloom-tomatoes.html` (old links keep working) |
| `contact.html` | Order, wholesale and farm-visit enquiry form, opening hours, visitor info |

## Run locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## GitHub Pages

Push this folder to a repository and enable GitHub Pages on the default branch
(root). No build command or configuration is needed.

## Notes

- GreenHarvest Farms is a fictional demo brand; prices, people and testimonials are
  illustrative.
- Cart persists in `localStorage`. Checkout shows a notice first, then opens
  WhatsApp (`https://wa.me/15550123456?text=...`) with the order summary.
  **Replace `15550123456` in `assets/js/main.js` (`WHATSAPP_NUMBER`) with the
  farm's real WhatsApp number before going live.**
- CSS/JS links carry a `?v=` version query and the hero has critical inline
  stacking CSS, so a stale cached stylesheet can never stack the 4 hero
  slides as full images. Bump the version when assets change.
- Concept credit: inspired by the Ranchflow farm template by BRIX Templates.
  Photos via Unsplash.
