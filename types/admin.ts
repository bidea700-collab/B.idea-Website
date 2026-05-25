export type InquiryRecord = {
  id: string;
  full_name: string;
  phone: string;
  whatsapp_number: string | null;
  email: string | null;
  company_name: string | null;
  service_required: string;
  project_location: string | null;
  approximate_size: string | null;
  budget_range: string | null;
  message: string;
  reference_file_path: string | null;
  lead_status: string;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
};

export type BookingRecord = {
  id: string;
  full_name: string;
  phone: string;
  email: string | null;
  service_required: string;
  preferred_date: string;
  preferred_time: string;
  location: string;
  message: string | null;
  booking_status: string;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
};

export type CareerApplicationRecord = {
  id: string;
  job_id: string | null;
  job_title: string;
  job_slug: string;
  full_name: string;
  phone: string;
  email: string;
  experience: string;
  resume_path: string | null;
  portfolio_link: string | null;
  message: string | null;
  application_status: string;
  admin_note: string | null;
  created_at: string;
  updated_at: string;
};

export type ServiceRecord = {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  full_description: string;
  category: string | null;
  featured_image: string | null;
  faqs: { question: string; answer: string }[];
  is_active: boolean;
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;
};

export type BlogPostRecord = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  author: string | null;
  status: "draft" | "published";
  seo_title: string | null;
  seo_description: string | null;
  keywords: string[] | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type PortfolioProjectRecord = {
  id: string;
  title: string;
  slug: string;
  category: string;
  client_name: string | null;
  location: string | null;
  short_description: string | null;
  full_description: string | null;
  materials_used: string | null;
  service_type: string | null;
  cover_image: string | null;
  is_featured: boolean;
  is_published: boolean;
  completion_date: string | null;
  created_at: string;
  updated_at: string;
};

export type PortfolioMediaRecord = {
  id: string;
  project_id: string;
  media_type: "image" | "video";
  media_url: string;
  alt_text: string | null;
  sort_order: number;
  created_at: string;
};

export type TestimonialRecord = {
  id: string;
  client_name: string;
  client_business: string | null;
  project_type: string | null;
  rating: number | null;
  testimonial_text: string;
  image: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
};

export type SiteSettingsRecord = {
  id: string;
  business_name: string;
  logo: string | null;
  phone: string | null;
  whatsapp_number: string | null;
  email: string | null;
  address: string | null;
  google_map_link: string | null;
  facebook_link: string | null;
  instagram_link: string | null;
  linkedin_link: string | null;
  youtube_link: string | null;
  footer_text: string | null;
  business_hours: string | null;
  created_at: string;
  updated_at: string;
};

export type CareerRecord = {
  id: string;
  title: string;
  slug: string;
  department: string | null;
  location: string | null;
  job_type: string | null;
  experience_required: string | null;
  salary_range: string | null;
  job_description: string;
  requirements: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};
