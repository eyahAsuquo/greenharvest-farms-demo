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
- **Vanilla JavaScript** — mobile navigation, product filter, product gallery,
  quantity stepper and demo-form confirmation (`assets/js/main.js`)
- **Google Fonts** — Fraunces (display serif) + Inter (body)
- **Images** — Unsplash (`images.unsplash.com`), no binary files in the repo
- **Hosting** — static, ready for GitHub Pages; no build step

The structure is deliberately simple so each section can be recreated 1:1 in
WordPress/Elementor later.

## Pages

| Page | Purpose |
| --- | --- |
| `index.html` | Home — hero, proof stats, story, featured products, how it works, testimonials, farm-visit CTA |
| `about.html` | Farm story, values, family team, timeline, testimonials |
| `products.html` | Product grid with category filter (vegetables, fruit, eggs, pantry) |
| `product.html` | Product detail — heirloom tomatoes, photo gallery, size/quantity UI, specs, related products |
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
- All forms are **demos**: submitting shows an on-screen confirmation and sends nothing.
- Concept credit: inspired by the Ranchflow farm template by BRIX Templates.
  Photos via Unsplash.
