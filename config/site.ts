export const siteConfig = {
  name: "Terra Bath",
  tagline: "Natural Body Care & Bath Products",
  description: "Botanical body care made with plant-based ingredients. Natural soap bars, shampoo bars, body mists, bath bombs, deodorants, and lotions.",
  url: "https://terrabath.shop",
  email: "support@terrabath.shop",
  phone: "+1-800-555-0219",
  address: { street: "500 Madison Ave, Suite 18", city: "New York", state: "NY", zip: "10022", country: "United States" },
  shipping: { freeThreshold: 75, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "Terra Bath Co.", state: "New York", governingLaw: "State of New York, United States of America" },
  returnsWindowDays: 7,
};

export const categories = [
  { id: "natural-soap", slug: "natural-soap", name: "Natural Soap Bars", description: "Cold-process and glycerin soaps with plant-based oils and botanical extracts" },
  { id: "shampoo-bars", slug: "shampoo-bars", name: "Shampoo & Conditioner Bars", description: "Solid hair care bars, plastic-free alternatives for clean hair" },
  { id: "body-mist", slug: "body-mist", name: "Body Mist & Fragrance", description: "Light botanical body mists and natural perfumes" },
  { id: "bath-bombs", slug: "bath-bombs", name: "Bath Bombs & Soaks", description: "Fizzing bath bombs, mineral soaks, and bath salts" },
  { id: "natural-deodorant", slug: "natural-deodorant", name: "Natural Deodorant", description: "Aluminum-free deodorants with odor-neutralizing botanicals" },
  { id: "body-lotion", slug: "body-lotion", name: "Body Lotion & Creams", description: "Moisturizers, body butters, and hand creams with plant oils" },
];

export const navLinks = [
  { label: "Soap", href: "/shop?cat=natural-soap", mega: false },
  { label: "Hair Bars", href: "/shop?cat=shampoo-bars", mega: false },
  { label: "Body Mist", href: "/shop?cat=body-mist", mega: false },
  { label: "Bath Bombs", href: "/shop?cat=bath-bombs", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];