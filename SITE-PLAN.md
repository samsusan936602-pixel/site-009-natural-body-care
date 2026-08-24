# SITE-009 Terra Bath — Natural Body Care & Bath Products

## Brand Positioning
- **Brand Name**: Terra Bath
- **Domain**: terrabath.shop
- **Target Audience**: 25-45, health-conscious, ingredient-aware, US-based, values transparency
- **Brand Keywords**: grounded, botanical, tactile, restorative, unpretentious
- **Competitors**: Lush, Ethique, Native, Dr. Bronner's

## Categories (6)
| Slug | Name | Description | Target |
|------|------|-------------|--------|
| natural-soap | Natural Soap Bars | Cold-process and glycerin soaps with plant-based oils | 30 |
| shampoo-bars | Shampoo & Conditioner Bars | Solid hair care bars, plastic-free alternatives | 30 |
| body-mist | Body Mist & Fragrance | Light botanical body mists and natural perfumes | 30 |
| bath-bombs | Bath Bombs & Soaks | Fizzing bath bombs, mineral soaks, bath salts | 30 |
| natural-deodorant | Natural Deodorant | Aluminum-free deodorants and odor control | 30 |
| body-lotion | Body Lotion & Creams | Moisturizers, body butters, and hand creams | 30 |

## Product Sourcing Plan
- **Sources**: Shopify stores (8+ stores, 2.5s delay, 3 retries)
- **Stores**: lush.com, ethique.com, nativecos.com, drbronner.com, pacaperfume.com, bathbomb.com, schmidtsnaturals.com, weleda.com
- **Total target**: 180 products (6 × 30)
- **Image validation**: Shopify CDN only, no reuse across products

## Design System

### Colors: Dark Teal + Amber
- Primary: Dark Teal #0D3B3A
- Accent: Amber #D4943A
- Background: Warm Stone #F2EDE7
- Surface: #FFFFFF
- Text: #0D3B3A
- Border: rgba(13, 59, 58, 0.12)

### Fonts (not in 14 used)
- Display: Newsreader (serif, editorial warmth)
- Body: Manrope (clean sans, readable)

### Layout Differentiation (vs 8 existing sites)
| Dimension | Previous Sites | This Site |
|-----------|---------------|-----------|
| Hero | 008: Diagonal Split | Grid Collage (4-tile asymmetric mosaic) |
| Categories | 008: Horizontal scroll | Large feature cards stacked |
| Products | 008: 4-col grid | Masonry / waterfall |
| Navigation | 008: Standard sticky | Floating capsule nav |
| Animation | 008: RevealOnScroll + parallax | Parallax scroll + accordion expand |
| Colors | 008: Navy+Copper | Dark Teal #0D3B3A + Amber #D4943A |
| Fonts | 008: Bricolage+Hanken | Newsreader + Manrope |
| Card radius | 008: Full rounded | Mixed (sharp images, rounded controls) |

### Signature Design Feature
- **Floating capsule navigation** — pill-shaped nav that floats above content with glass blur
- **Grid collage hero** — 4-tile asymmetric mosaic with product imagery
- **Masonry product layout** — Pinterest-style waterfall, not 4-col grid

## Homepage Sections (8)
1. Hero — Grid Collage (4-tile mosaic with product images + headline overlay)
2. Trust Bar — 4 signals (US shipping / 7-day returns / Ingredient transparency / Guest checkout)
3. Categories — Large feature cards stacked (full-width alternating image/text)
4. Featured Products — Masonry waterfall (6 products, varied heights)
5. Ingredient Spotlight — 3 botanical ingredients with images + descriptions
6. Brand Story — Split layout with real product image + brand values
7. Reviews — 3 testimonials with product names + locations
8. Newsletter — Amber accent band with signup form

## Functional Requirements
- Guest checkout (no login required for cart/checkout)
- CartDrawer centered modal (not right slide)
- Sticky header (floating capsule style)
- CookieBanner necessary-only
- Checkout demo disabled
- 7-day return window (config/site.ts)
- Prop 65 (chemicals present — essential oils, fragrances)

## Policy Pages (9+)
- Terms (29+ clauses: arbitration/JAMS/FAA/class action waiver)
- Privacy (19+: CCPA/CPRA/COPPA/CAN-SPAM/data breach)
- Shipping (11+: PO Box/APO-FPO/HI-AK/duties)
- Returns (10+: exchanges/labels/$500 insurance/damaged 48h)
- Refund (10+: partial/exchange diff/cancellation)
- Warranty (industry standard)
- Cookie Policy (independent page)
- Prop 65 (chemical category — essential oils, fragrances)
- Accessibility / Contact / FAQ / Bath Guide

## Technical Stack
- Next.js 15 + React 19 + Tailwind v4 + Zustand 5 + Framer Motion 11
- next/font/google (Newsreader + Manrope)
- @theme inline CSS
- postcss.config.mjs
- No output: export
- Port 3209