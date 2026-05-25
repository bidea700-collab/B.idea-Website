export type PortfolioProject = {
  title: string;
  slug: string;
  category: string;
  location: string;
  clientName?: string;
  shortDescription: string;
  fullDescription: string;
  materials: string[];
  serviceType: string;
  highlights: string[];
  seoTitle: string;
  seoDescription: string;
};

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Retail LED Display Concept",
    slug: "retail-led-display-concept",
    category: "LED Screen",
    location: "Retail Showroom",
    clientName: "Demo Retail Brand",
    shortDescription:
      "A high-brightness LED display concept for promotional storefront visibility.",
    fullDescription:
      "This project shows how B.Idea can present LED display work with project context, materials, service links, and media galleries.",
    materials: ["Indoor LED panel", "Display controller", "Mounting frame"],
    serviceType: "LED Screen Solutions",
    highlights: [
      "Designed for product promotions",
      "Built around storefront visibility",
      "Structured for image and video gallery content",
    ],
    seoTitle: "Retail LED Display Project",
    seoDescription:
      "Portfolio detail for a retail LED display project by B.Idea with CMS-ready media and project data.",
  },
  {
    title: "Glow Sign Board Storefront",
    slug: "glow-sign-board-storefront",
    category: "Glow Sign Board",
    location: "Shop Front",
    clientName: "Demo Store",
    shortDescription:
      "An illuminated storefront board concept for night visibility and strong brand recall.",
    fullDescription:
      "This project presents glow sign board photos, fabrication notes, and lead-generation CTAs.",
    materials: ["Acrylic face", "LED modules", "Metal frame"],
    serviceType: "Glow Sign Boards",
    highlights: [
      "Clean illuminated storefront identity",
      "Suitable for shops and restaurants",
      "Ready for project media uploads",
    ],
    seoTitle: "Glow Sign Board Storefront Project",
    seoDescription:
      "Glow sign board portfolio detail for B.Idea storefront signage projects and CMS media.",
  },
  {
    title: "ACP Board Exterior Branding",
    slug: "acp-board-exterior-branding",
    category: "ACP Board",
    location: "Commercial Exterior",
    clientName: "Demo Commercial Space",
    shortDescription:
      "A structured ACP board branding concept for a clean commercial exterior.",
    fullDescription:
      "This project demonstrates how ACP board signage can be showcased with materials, location, service type, and project highlights.",
    materials: ["ACP panels", "Logo letters", "Support structure"],
    serviceType: "ACP Board Signage",
    highlights: [
      "Premium panel-based exterior finish",
      "Strong base for illuminated logos",
      "Prepared for project galleries",
    ],
    seoTitle: "ACP Board Exterior Branding Project",
    seoDescription:
      "ACP board portfolio detail for B.Idea commercial exterior branding and signage projects.",
  },
];

export function getPortfolioProjectBySlug(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}
