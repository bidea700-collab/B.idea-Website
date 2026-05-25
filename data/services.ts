export type Service = {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  highlights: string[];
  applications: string[];
  faqs: { question: string; answer: string }[];
  seoTitle: string;
  seoDescription: string;
};

export const services: Service[] = [
  {
    title: "LED Screen Solutions",
    slug: "led-screen-solutions",
    shortDescription:
      "Indoor and outdoor LED screens for malls, showrooms, events, advertisements, and retail promotions.",
    fullDescription:
      "B.Idea plans LED screen solutions for commercial spaces that need high visibility, strong brightness, and a premium display presence.",
    highlights: [
      "Indoor and outdoor display planning",
      "Retail, mall, and event screen use cases",
      "Brightness, placement, and viewing-distance guidance",
    ],
    applications: ["Mall displays", "Retail promotions", "Outdoor ads"],
    faqs: [
      {
        question: "Can LED screens be used outdoors?",
        answer:
          "Yes. Outdoor LED screens require suitable brightness, weather-ready planning, and installation checks.",
      },
      {
        question: "Is sizing custom?",
        answer:
          "Yes. Screen size depends on viewing distance, site space, content type, and installation conditions.",
      },
    ],
    seoTitle: "LED Screen Solutions",
    seoDescription:
      "LED screen solutions for indoor displays, outdoor advertisements, malls, showrooms, retail promotions, and commercial branding.",
  },
  {
    title: "Glow Sign Boards",
    slug: "glow-sign-boards",
    shortDescription:
      "LED glow boards, acrylic glow boards, backlit boards, front-lit boards, and shop sign boards.",
    fullDescription:
      "Glow sign boards help shops, restaurants, offices, and showrooms stay visible during the day and night with clean illuminated branding.",
    highlights: [
      "Front-lit, backlit, and acrylic glow options",
      "Shopfront and storefront visibility",
      "Clean lighting and finishing direction",
    ],
    applications: ["Shop boards", "Restaurant signage", "Showroom fronts"],
    faqs: [
      {
        question: "Which glow board type is best?",
        answer:
          "The best type depends on your storefront size, lighting preference, budget, and brand style.",
      },
      {
        question: "Can glow boards include 3D letters?",
        answer:
          "Yes. Glow signage can include 3D letters, acrylic faces, and LED lighting depending on the design.",
      },
    ],
    seoTitle: "Glow Sign Boards",
    seoDescription:
      "Glow sign board solutions for shops, restaurants, offices, showrooms, acrylic glow boards, LED boards, and illuminated signage.",
  },
  {
    title: "ACP Board Signage",
    slug: "acp-board-signage",
    shortDescription:
      "ACP board signage for shop fronts, office exteriors, commercial branding, elevation panels, and logo boards.",
    fullDescription:
      "ACP board signage gives storefronts and commercial exteriors a clean, structured, and premium surface for brand visibility.",
    highlights: [
      "Shopfront and commercial exterior use",
      "Premium panel-based brand presentation",
      "Strong base for logos, letters, and lighting",
    ],
    applications: ["Shop fronts", "Office exteriors", "Commercial elevations"],
    faqs: [
      {
        question: "Why use ACP for signage?",
        answer:
          "ACP gives a neat panel finish and works well with logos, lettering, lighting, and storefront branding.",
      },
      {
        question: "Can ACP signage include lighting?",
        answer:
          "Yes. ACP panels can be paired with glow letters, LED elements, and other illuminated branding.",
      },
    ],
    seoTitle: "ACP Board Signage",
    seoDescription:
      "ACP board signage for shop fronts, office exteriors, commercial branding, elevation panels, and premium logo boards.",
  },
  {
    title: "Acrylic Signage",
    slug: "acrylic-signage",
    shortDescription:
      "Acrylic letters, acrylic LED boards, acrylic logo signs, indoor branding, and premium name boards.",
    fullDescription:
      "Acrylic signage delivers a sharp, polished look for offices, showrooms, reception areas, shops, and indoor branding spaces.",
    highlights: [
      "Premium glossy acrylic finish",
      "Suitable for indoor and storefront branding",
      "Pairs well with LED lighting and 3D forms",
    ],
    applications: ["Reception logos", "Indoor signs", "Premium name boards"],
    faqs: [
      {
        question: "Is acrylic signage suitable indoors?",
        answer:
          "Yes. Acrylic signage is widely used for reception logos, indoor name boards, and premium wall branding.",
      },
      {
        question: "Can acrylic signs be illuminated?",
        answer:
          "Yes. Acrylic can be combined with LED lighting for glow effects and premium visibility.",
      },
    ],
    seoTitle: "Acrylic Signage",
    seoDescription:
      "Acrylic signage for acrylic letters, acrylic LED boards, logo signs, indoor branding, and premium name boards.",
  },
  {
    title: "SS Golden Letters",
    slug: "ss-golden-letters",
    shortDescription:
      "Stainless-steel golden, rose-gold, silver, and mirror-finish letters for premium branding.",
    fullDescription:
      "SS golden letters create a luxury identity for offices, showrooms, clinics, restaurants, and high-end brand spaces.",
    highlights: [
      "Premium metal letter finish",
      "Gold, rose-gold, silver, and mirror options",
      "Strong fit for luxury and corporate branding",
    ],
    applications: ["Office branding", "Showroom signage", "Premium logos"],
    faqs: [
      {
        question: "Where are SS golden letters used?",
        answer:
          "They are commonly used in offices, showrooms, reception areas, clinics, restaurants, and premium retail spaces.",
      },
      {
        question: "Can the finish be customized?",
        answer:
          "Yes. Finish options can include gold, rose-gold, silver, and mirror-like treatments depending on project needs.",
      },
    ],
    seoTitle: "SS Golden Letters",
    seoDescription:
      "SS golden letter signage for premium office branding, showroom logos, stainless-steel letters, and mirror-finish signs.",
  },
  {
    title: "3D Letter Signage",
    slug: "3d-letter-signage",
    shortDescription:
      "3D acrylic letters, channel letters, front-lit letters, back-lit letters, halo-lit letters, and metal-side letters.",
    fullDescription:
      "3D letter signage adds depth, lighting, and a stronger physical brand presence for storefronts and commercial interiors.",
    highlights: [
      "Depth-based letter fabrication",
      "Front-lit, back-lit, and halo-lit options",
      "Strong visual impact for shops and offices",
    ],
    applications: ["Storefront letters", "Channel letters", "Halo-lit signs"],
    faqs: [
      {
        question: "What makes 3D letters different?",
        answer:
          "3D letters have physical depth, which creates a stronger visual presence than flat sign graphics.",
      },
      {
        question: "Can 3D letters be lit?",
        answer:
          "Yes. They can be front-lit, back-lit, halo-lit, or combined with other lighting styles.",
      },
    ],
    seoTitle: "3D Letter Signage",
    seoDescription:
      "3D letter signage for acrylic letters, channel letters, front-lit, back-lit, halo-lit, and storefront branding.",
  },
  {
    title: "Indoor Branding",
    slug: "indoor-branding",
    shortDescription:
      "Reception logos, office wall branding, directional signage, indoor display boards, and product display branding.",
    fullDescription:
      "Indoor branding helps offices, stores, clinics, showrooms, and commercial interiors create a polished brand environment.",
    highlights: [
      "Reception and wall branding",
      "Directional and display signage",
      "Clean interior brand presentation",
    ],
    applications: ["Office walls", "Reception logos", "Directional signs"],
    faqs: [
      {
        question: "What does indoor branding include?",
        answer:
          "It can include reception logos, wall branding, directional signs, display boards, and interior visual identity elements.",
      },
      {
        question: "Is indoor branding custom designed?",
        answer:
          "Yes. It should match the brand identity, available wall space, materials, and customer journey.",
      },
    ],
    seoTitle: "Indoor Branding",
    seoDescription:
      "Indoor branding solutions for reception logos, office wall branding, directional signs, indoor display boards, and interiors.",
  },
  {
    title: "Outdoor Branding",
    slug: "outdoor-branding",
    shortDescription:
      "Storefront boards, hoardings, outdoor LED panels, building signage, road-facing branding, and commercial display boards.",
    fullDescription:
      "Outdoor branding makes businesses visible from roads, storefronts, building fronts, and public commercial spaces.",
    highlights: [
      "Road-facing and storefront visibility",
      "Large-format signage and display options",
      "Built around site condition and distance",
    ],
    applications: ["Storefront boards", "Building signage", "Hoardings"],
    faqs: [
      {
        question: "What affects outdoor signage design?",
        answer:
          "Viewing distance, site height, lighting, weather exposure, installation access, and local visibility all matter.",
      },
      {
        question: "Can outdoor branding include LED panels?",
        answer:
          "Yes. Outdoor branding can include boards, lettering, ACP structures, hoardings, and LED display panels.",
      },
    ],
    seoTitle: "Outdoor Branding",
    seoDescription:
      "Outdoor branding for storefront boards, hoardings, outdoor LED panels, building signage, and road-facing displays.",
  },
];

export function getServiceBySlug(slug: string) {
  return services.find((service) => service.slug === slug);
}
