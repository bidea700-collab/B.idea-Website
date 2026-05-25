export type BlogPost = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  author: string;
  publishedDate: string;
  readingTime: string;
  content: string[];
  relatedServices: string[];
  seoTitle: string;
  seoDescription: string;
};

export const blogPosts: BlogPost[] = [
  {
    title: "What is a glow sign board?",
    slug: "what-is-a-glow-sign-board",
    category: "Signage Guide",
    excerpt:
      "A simple guide to glow sign boards, how they improve storefront visibility, and where businesses commonly use them.",
    author: "B.Idea Team",
    publishedDate: "Planned",
    readingTime: "4 min read",
    content: [
      "A glow sign board is an illuminated signage solution used by shops, restaurants, offices, clinics, and showrooms to stay visible during the day and at night.",
      "The right glow board depends on storefront size, lighting preference, material choice, installation conditions, and the brand style the business wants to show.",
      "B.Idea can help choose the right illuminated board style by matching the site, material, lighting, and brand visibility goals.",
    ],
    relatedServices: ["Glow Sign Boards", "3D Letter Signage"],
    seoTitle: "What is a Glow Sign Board?",
    seoDescription:
      "Learn what a glow sign board is, where it is used, and why illuminated signage helps shops, restaurants, offices, and showrooms stay visible.",
  },
  {
    title: "Acrylic vs ACP signage for shop fronts",
    slug: "acrylic-vs-acp-signage",
    category: "Materials",
    excerpt:
      "Compare acrylic and ACP signage for storefronts, offices, showrooms, and premium commercial branding.",
    author: "B.Idea Team",
    publishedDate: "Planned",
    readingTime: "5 min read",
    content: [
      "Acrylic signage is commonly used for polished letters, indoor branding, reception logos, and premium name boards.",
      "ACP board signage works well for structured shop fronts, commercial exteriors, elevation panels, and larger branding surfaces.",
      "The best choice depends on site condition, budget, lighting requirements, finishing preference, and how the brand should appear from a distance.",
    ],
    relatedServices: ["Acrylic Signage", "ACP Board Signage"],
    seoTitle: "Acrylic vs ACP Signage",
    seoDescription:
      "Compare acrylic signage and ACP board signage for shop fronts, commercial exteriors, office branding, and showroom signage.",
  },
  {
    title: "Indoor vs outdoor LED screens",
    slug: "indoor-vs-outdoor-led-screens",
    category: "LED Displays",
    excerpt:
      "Understand the practical differences between indoor and outdoor LED screens for commercial display projects.",
    author: "B.Idea Team",
    publishedDate: "Planned",
    readingTime: "5 min read",
    content: [
      "Indoor LED screens are usually planned for showrooms, malls, retail promotions, product displays, and controlled lighting environments.",
      "Outdoor LED screens need stronger brightness, weather-aware planning, suitable structure, and clear viewing-distance decisions.",
      "Choosing between indoor and outdoor LED screens depends on visibility goals, content type, installation location, and long-term maintenance needs.",
    ],
    relatedServices: ["LED Screen Solutions", "Outdoor Branding"],
    seoTitle: "Indoor vs Outdoor LED Screens",
    seoDescription:
      "Learn the difference between indoor and outdoor LED screens for malls, showrooms, events, outdoor advertising, and commercial branding.",
  },
];

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
