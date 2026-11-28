# Sunny Sprouts — Kids' Clothing Store

An **original rebuild** from the SmartDuke Technologies Facebook reel
"A Kids' Store" (reel 14 in the SmartDuke catalog, 479 views):
a kids' clothing store landing page. No source code, assets, or
branding from SmartDuke were copied — all code, copy, and visuals
here are original, under the neutral demo brand "Sunny Sprouts".

## What it is

Bright, playful demo store (sunny yellow, coral, sky blue, mint):
hero with floating SVG sun, clouds, stars and balloons, a
"Shop by age" product grid, an outfit builder, cart + demo checkout,
size guide, and newsletter.

## Key interactions (all working)

- **Shop by age** — Baby (0–2) / Toddler (2–4) / Kids (4–8) tabs;
  switching changes the grid to that group's 4 products (12 total,
  demo prices $12–$48). Each card has an SVG clothing visual
  (onesie, romper, sleep suit, tee, overalls, dress, joggers,
  hoodie, shorts, sneakers), name, price and age-size selector;
  add-to-cart requires a size first.
- **Outfit builder** — pick a top + a bottom + shoes from three rows
  of 3 options each; the stacked SVG outfit and live total update
  instantly, and "Add whole outfit to cart" adds all three pieces.
- **Cart drawer** — quantities, remove, clear, subtotal, shipping
  (free over $50, otherwise $6), validated demo checkout (name /
  email / address / city) with a demo order number and confirmation.
  No payment is taken. Cart persists in `localStorage`.
- **Size-guide modal** — age → size table (sizes, heights, weights);
  opens from the header, shop section and nav, and closes properly
  (button and backdrop).
- **Why parents love us** — 3 features with icons (soft on skin,
  built for play, easy for parents).
- **Newsletter** — email validation with success / error states.
- **Bilingual EN/AR** — full RTL for Arabic, language preference
  saved to `localStorage` (`kids-store-lang`), 132 locale keys with
  exact EN/AR parity. Header cart badge pops on add.
- All visuals are CSS/SVG only — no external photos.

## Run

```sh
npm install
npm run build   # tsc + vite build
npm run dev     # local preview
```

## Caveat

Thumbnail-only source: reel 14 was documented from its grid
thumbnail only — Facebook's login wall blocked watching it in full —
so this is a faithful interpretation of a kids' clothing store
landing page of that type (different from the Tuft kids' knitwear
theme in reel 9), not a frame-by-frame copy of the reel or of any
paid SmartDuke template.
