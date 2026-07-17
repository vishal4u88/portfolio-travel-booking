export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  emoji: string;
  gradient: string;
  rating: number;
  description: string;
  badge?: string;
}

export const categories = [
  { slug: "all", label: "All" },
  { slug: "beaches", label: "Beaches" },
  { slug: "cities", label: "Cities" },
  { slug: "mountains", label: "Mountains" },
  { slug: "islands", label: "Islands" },
];

export const products: Product[] = [
  {
    id: "bali",
    name: "Bali, Indonesia",
    category: "beaches",
    price: 890,
    emoji: "🏝️",
    gradient: "from-cyan-200 to-sky-100",
    rating: 4.9,
    badge: "Bestseller",
    description:
      "Rice terraces, surf beaches and jungle villas. A 7-night stay with daily breakfast and an airport transfer.",
  },
  {
    id: "kyoto",
    name: "Kyoto, Japan",
    category: "cities",
    price: 1240,
    emoji: "⛩️",
    gradient: "from-rose-200 to-pink-100",
    rating: 4.8,
    description:
      "Temples, gardens and kaiseki dining. 5 nights in a traditional machiya townhouse.",
  },
  {
    id: "swiss-alps",
    name: "Swiss Alps",
    category: "mountains",
    price: 1560,
    emoji: "🏔️",
    gradient: "from-indigo-200 to-blue-100",
    rating: 4.9,
    badge: "Premium",
    description:
      "Chalet stay with mountain rail passes and guided hikes. 6 nights of alpine air.",
  },
  {
    id: "santorini",
    name: "Santorini, Greece",
    category: "islands",
    price: 1100,
    emoji: "🌅",
    gradient: "from-orange-200 to-amber-100",
    rating: 4.8,
    description:
      "Cliffside suites, caldera views and sunset sails. 5 nights with welcome wine.",
  },
  {
    id: "maldives",
    name: "Maldives",
    category: "islands",
    price: 2400,
    emoji: "🐠",
    gradient: "from-teal-200 to-emerald-100",
    rating: 4.9,
    badge: "Luxury",
    description:
      "Overwater bungalow, all-inclusive dining and reef snorkelling. 5 nights of pure blue.",
  },
  {
    id: "reykjavik",
    name: "Reykjavik, Iceland",
    category: "mountains",
    price: 1380,
    emoji: "🌋",
    gradient: "from-violet-200 to-purple-100",
    rating: 4.7,
    description:
      "Northern lights, geothermal spas and glacier tours. 5 nights with a rental car.",
  },
  {
    id: "lisbon",
    name: "Lisbon, Portugal",
    category: "cities",
    price: 720,
    emoji: "🚋",
    gradient: "from-yellow-200 to-amber-100",
    rating: 4.7,
    description:
      "Tiled streets, seafood and sea views. 4 nights in a boutique Alfama hotel.",
  },
  {
    id: "phuket",
    name: "Phuket, Thailand",
    category: "beaches",
    price: 680,
    emoji: "🏖️",
    gradient: "from-lime-200 to-green-100",
    rating: 4.6,
    description:
      "White-sand beaches and island hopping. 7 nights with a spa credit.",
  },
  {
    id: "queenstown",
    name: "Queenstown, NZ",
    category: "mountains",
    price: 1690,
    emoji: "🏂",
    gradient: "from-sky-200 to-cyan-100",
    rating: 4.8,
    badge: "Adventure",
    description:
      "Lake and fjord views with bungee, jet-boat and ski options. 6 nights included.",
  },
  {
    id: "capri",
    name: "Capri, Italy",
    category: "islands",
    price: 1450,
    emoji: "⛵",
    gradient: "from-fuchsia-200 to-pink-100",
    rating: 4.7,
    description:
      "Glamorous island escapes, chairlift views and lemon groves. 4 nights by the sea.",
  },
  {
    id: "marrakech",
    name: "Marrakech, Morocco",
    category: "cities",
    price: 640,
    emoji: "🕌",
    gradient: "from-amber-200 to-orange-100",
    rating: 4.6,
    description:
      "Riads, souks and desert day-trips. 5 nights with a hammam ritual.",
  },
  {
    id: "bora-bora",
    name: "Bora Bora",
    category: "beaches",
    price: 2650,
    emoji: "🌺",
    gradient: "from-rose-200 to-rose-100",
    rating: 4.9,
    badge: "Bucket-list",
    description:
      "Lagoon villas and paddleboard sunrises. 5 nights all-inclusive in paradise.",
  },
];

export function getProduct(id: string) {
  return products.find((p) => p.id === id);
}
