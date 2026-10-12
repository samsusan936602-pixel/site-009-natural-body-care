export const siteConfig = {
  name: "JOHN VARELIX",
  tagline: "Body Care, Skincare & Everyday Essentials",
  description: "Explore body care, hair care, skin care, fragrance, and curated sets from JOHN VARELIX LLC.",
  url: "https://johnvarelix.com",
  email: "support@johnvarelix.com",
  address: { street: "489 S JORDAN PKWY STE 371", city: "SOUTH JORDAN", state: "UT", zip: "84095", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "JOHN VARELIX LLC", representative: "JOHN JAMES BRUNT", state: "Utah", governingLaw: "State of Utah, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  {
    "id": "natural-soap",
    "slug": "natural-soap",
    "name": "Cleansers & Washes",
    "description": "Body washes, hand washes, cleansers, and exfoliating care"
  },
  {
    "id": "shampoo-bars",
    "slug": "shampoo-bars",
    "name": "Hair & Scalp Care",
    "description": "Shampoo, conditioner, and scalp treatments"
  },
  {
    "id": "body-mist",
    "slug": "body-mist",
    "name": "Fragrance & Accessories",
    "description": "Personal fragrance, accessories, and thoughtful extras"
  },
  {
    "id": "bath-bombs",
    "slug": "bath-bombs",
    "name": "Sets & Bundles",
    "description": "Product pairings, travel kits, and care collections"
  },
  {
    "id": "natural-deodorant",
    "slug": "natural-deodorant",
    "name": "Deodorant",
    "description": "Deodorant products for your daily routine"
  },
  {
    "id": "body-lotion",
    "slug": "body-lotion",
    "name": "Skin & Body Care",
    "description": "Lotions, creams, oils, serums, and skin care"
  }
];

export const navLinks = [
  { label: "Cleansers", href: "/shop?cat=natural-soap", mega: false },
  { label: "Hair Care", href: "/shop?cat=shampoo-bars", mega: false },
  { label: "Fragrance", href: "/shop?cat=body-mist", mega: false },
  { label: "Sets", href: "/shop?cat=bath-bombs", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];