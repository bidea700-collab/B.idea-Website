export type Career = {
  title: string;
  slug: string;
  department: string;
  location: string;
  jobType: string;
  experience: string;
  salaryRange: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  seoTitle: string;
  seoDescription: string;
};

export const careers: Career[] = [
  {
    title: "Signage Fabrication Technician",
    slug: "signage-fabrication-technician",
    department: "Fabrication",
    location: "Workshop / Site",
    jobType: "Full-time",
    experience: "1-3 years",
    salaryRange: "To be discussed",
    summary:
      "Support fabrication, finishing, and installation preparation for signage, acrylic, ACP, and letter-based branding work.",
    responsibilities: [
      "Assist with signage fabrication and workshop preparation.",
      "Support material handling, finishing, and installation readiness.",
      "Coordinate with design and site teams for project requirements.",
    ],
    requirements: [
      "Basic understanding of signage materials and fabrication tools.",
      "Comfortable with workshop and site-based work.",
      "Attention to finishing quality and measurement accuracy.",
    ],
    seoTitle: "Signage Fabrication Technician Career",
    seoDescription:
      "Static career detail for a signage fabrication technician role at B.Idea, prepared for future Supabase-powered job applications.",
  },
  {
    title: "Branding Sales Executive",
    slug: "branding-sales-executive",
    department: "Sales",
    location: "Field / Office",
    jobType: "Full-time",
    experience: "1-4 years",
    salaryRange: "To be discussed",
    summary:
      "Help customers understand signage, LED display, and branding options while coordinating inquiries and project discussions.",
    responsibilities: [
      "Handle customer inquiries and project discussions.",
      "Explain signage, LED display, and branding solutions clearly.",
      "Coordinate site visits, quotes, and follow-up communication.",
    ],
    requirements: [
      "Strong communication and customer handling skills.",
      "Interest in branding, signage, retail, or commercial projects.",
      "Ability to track leads and follow up professionally.",
    ],
    seoTitle: "Branding Sales Executive Career",
    seoDescription:
      "Static career detail for a branding sales executive role at B.Idea, prepared for future applications and admin management.",
  },
  {
    title: "Visual Design Coordinator",
    slug: "visual-design-coordinator",
    department: "Design",
    location: "Office",
    jobType: "Full-time",
    experience: "1-3 years",
    salaryRange: "To be discussed",
    summary:
      "Coordinate signage concepts, branding layouts, and production-ready visual direction for commercial display projects.",
    responsibilities: [
      "Prepare and refine signage design concepts.",
      "Coordinate with fabrication and sales teams.",
      "Keep layouts practical for production and installation.",
    ],
    requirements: [
      "Basic design software comfort.",
      "Good visual sense for layouts, signage, and brand presentation.",
      "Ability to convert customer requirements into clear design direction.",
    ],
    seoTitle: "Visual Design Coordinator Career",
    seoDescription:
      "Static career detail for a visual design coordinator role at B.Idea, prepared for future Supabase career applications.",
  },
];

export function getCareerBySlug(slug: string) {
  return careers.find((career) => career.slug === slug);
}
