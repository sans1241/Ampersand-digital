export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: "course" | "ebook" | "template" | "bundle";
  format: string;
  duration?: string;
  featured?: boolean;
  gradient: string;
  emoji: string;
};

export const products: Product[] = [
  {
    id: "design-systems-mastery",
    name: "Design Systems Mastery",
    tagline: "Build systems that scale",
    description:
      "A comprehensive 12-hour course on architecting design systems from scratch. Covers tokens, components, documentation, and governance. Includes Figma files, Storybook setups, and real case studies from shipped products.",
    price: 149,
    category: "course",
    format: "Video course + Figma files",
    duration: "12 hours",
    featured: true,
    gradient: "from-orange-400 via-red-500 to-pink-500",
    emoji: "◈",
  },
  {
    id: "typography-field-guide",
    name: "The Typography Field Guide",
    tagline: "Letters with intention",
    description:
      "A 280-page ebook on typography for the web. Historical context, technical deep dives on variable fonts, and practical pairings. Your north star for every typographic decision.",
    price: 39,
    category: "ebook",
    format: "PDF + ePub",
    featured: true,
    gradient: "from-amber-200 via-amber-400 to-orange-600",
    emoji: "Aa",
  },
  {
    id: "motion-principles",
    name: "Motion Principles",
    tagline: "Interfaces that feel alive",
    description:
      "Learn the craft of interface motion. 8 hours of video covering timing, easing, choreography, and performance. Includes source files for every example built in Framer Motion and CSS.",
    price: 119,
    category: "course",
    format: "Video course + source files",
    duration: "8 hours",
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
    emoji: "⟲",
  },
  {
    id: "notion-os-template",
    name: "The Creator OS",
    tagline: "Your second brain, shipped",
    description:
      "A complete Notion template for creators. Content calendar, project management, finance tracking, and a knowledge base. Set up in minutes, customize forever.",
    price: 29,
    category: "template",
    format: "Notion template",
    gradient: "from-stone-200 via-stone-300 to-stone-500",
    emoji: "▦",
  },
  {
    id: "brand-identity-bundle",
    name: "Brand Identity Bundle",
    tagline: "Everything you need, once",
    description:
      "Our complete branding toolkit: logo systems course, typography guide, color theory workshop, and brand guidelines templates. Five products for the price of two.",
    price: 249,
    category: "bundle",
    format: "Bundle of 5 products",
    duration: "24+ hours",
    featured: true,
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    emoji: "❖",
  },
  {
    id: "css-deep-dive",
    name: "CSS Deep Dive",
    tagline: "The language, truly understood",
    description:
      "Go from CSS user to CSS expert. 15 hours covering layout engines, cascade, specificity, modern features, and performance. For developers who want to stop fighting CSS.",
    price: 129,
    category: "course",
    format: "Video course + code repo",
    duration: "15 hours",
    gradient: "from-blue-400 via-blue-600 to-indigo-800",
    emoji: "{ }",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
