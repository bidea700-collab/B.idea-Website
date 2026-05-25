import { blogPosts } from "@/data/blog";
import { careers } from "@/data/careers";
import { portfolioProjects } from "@/data/portfolio";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import type {
  BlogPostRecord,
  CareerRecord,
  PortfolioMediaRecord,
  PortfolioProjectRecord,
  ServiceRecord,
  SiteSettingsRecord,
} from "@/types/admin";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

function hasPublicSupabaseConfig() {
  return Boolean(
    supabaseUrl &&
      supabaseAnonKey &&
      !supabaseUrl.includes("your-supabase") &&
      !supabaseAnonKey.includes("your-supabase"),
  );
}

async function fetchPublicRows<TRecord>(
  table: string,
  select: string,
  query = "",
) {
  if (!hasPublicSupabaseConfig() || !supabaseUrl || !supabaseAnonKey) {
    return [];
  }

  const queryPrefix = query ? `${query}&` : "";
  const response = await fetch(
    `${supabaseUrl.replace(/\/$/, "")}/rest/v1/${table}?${queryPrefix}select=${select}`,
    {
      headers: {
        apikey: supabaseAnonKey,
        Authorization: `Bearer ${supabaseAnonKey}`,
      },
      next: {
        revalidate: 60,
      },
    },
  );

  if (!response.ok) {
    return [];
  }

  return (await response.json()) as TRecord[];
}

export async function getPublicSiteSettings() {
  const rows = await fetchPublicRows<SiteSettingsRecord>(
    "site_settings",
    "business_name,logo,phone,whatsapp_number,email,address,google_map_link,facebook_link,instagram_link,linkedin_link,youtube_link,footer_text,business_hours",
    "limit=1",
  );
  const settings = rows[0];

  return {
    businessName: settings?.business_name || siteConfig.name,
    logo: settings?.logo || "",
    phone: settings?.phone || "",
    whatsappNumber: settings?.whatsapp_number || "",
    email: settings?.email || "",
    address: settings?.address || "",
    googleMapLink: settings?.google_map_link || "",
    facebookLink: settings?.facebook_link || "",
    instagramLink: settings?.instagram_link || "",
    linkedinLink: settings?.linkedin_link || "",
    youtubeLink: settings?.youtube_link || "",
    footerText: settings?.footer_text || siteConfig.description,
    businessHours: settings?.business_hours || "",
  };
}

export async function getPublicServices() {
  const rows = await fetchPublicRows<ServiceRecord>(
    "services",
    "title,slug,short_description,full_description,category,featured_image,faqs,seo_title,seo_description",
    "is_active=eq.true&order=created_at.desc",
  );

  if (!rows.length) {
    return services.map((service) => ({
      title: service.title,
      slug: service.slug,
      shortDescription: service.shortDescription,
      imageUrl: "",
    }));
  }

  return rows.map((service) => ({
    title: service.title,
    slug: service.slug,
    shortDescription: service.short_description,
    imageUrl: resolvePublicStorageUrl("site-assets", service.featured_image),
  }));
}

export async function getPublicServiceBySlug(slug: string) {
  const rows = await fetchPublicRows<ServiceRecord>(
    "services",
    "title,slug,short_description,full_description,category,featured_image,faqs,seo_title,seo_description",
    `slug=eq.${slug}&is_active=eq.true&limit=1`,
  );
  const service = rows[0];

  if (service) {
    return {
      title: service.title,
      slug: service.slug,
      shortDescription: service.short_description,
      fullDescription: service.full_description,
      highlights: service.category ? [service.category] : [],
      applications: service.category ? [service.category] : [],
      faqs: service.faqs ?? [],
      seoTitle: service.seo_title || service.title,
      seoDescription: service.seo_description || service.short_description,
    };
  }

  const fallback = services.find((item) => item.slug === slug);

  if (!fallback) {
    return null;
  }

  return fallback;
}

export async function getPublicPortfolioProjects() {
  const rows = await fetchPublicRows<PortfolioProjectRecord>(
    "portfolio_projects",
    "title,slug,category,short_description,is_featured,completion_date",
    "is_published=eq.true&order=created_at.desc",
  );

  if (!rows.length) {
    return portfolioProjects.map((project) => ({
      title: project.title,
      slug: project.slug,
      category: project.category,
      shortDescription: project.shortDescription,
      imageUrl: "",
    }));
  }

  return rows.map((project) => ({
    title: project.title,
    slug: project.slug,
    category: project.category,
    shortDescription:
      project.short_description || "Completed signage and branding project.",
    imageUrl: resolvePublicStorageUrl("portfolio-media", project.cover_image),
  }));
}

export async function getPublicPortfolioProjectBySlug(slug: string) {
  const rows = await fetchPublicRows<PortfolioProjectRecord>(
    "portfolio_projects",
    "id,title,slug,category,client_name,location,short_description,full_description,materials_used,service_type,cover_image,is_featured,is_published,completion_date",
    `slug=eq.${slug}&is_published=eq.true&limit=1`,
  );
  const project = rows[0];

  if (project) {
    const mediaRows = await fetchPublicRows<PortfolioMediaRecord>(
      "portfolio_media",
      "id,project_id,media_type,media_url,alt_text,sort_order,created_at",
      `project_id=eq.${project.id}&order=sort_order.asc`,
    );

    return {
      title: project.title,
      slug: project.slug,
      category: project.category,
      location: project.location || "Not specified",
      clientName: project.client_name || "Not specified",
      shortDescription:
        project.short_description || "Completed signage and branding project.",
      fullDescription:
        project.full_description || project.short_description || project.title,
      materials: splitList(project.materials_used),
      serviceType: project.service_type || project.category,
      highlights: [
        project.is_featured ? "Featured project" : "Portfolio project",
        project.completion_date
          ? `Completed on ${project.completion_date}`
          : "Completion date not specified",
      ],
      coverImage: resolvePublicStorageUrl("portfolio-media", project.cover_image),
      media: mediaRows.map((media) => ({
        id: media.id,
        type: media.media_type,
        url: resolvePublicStorageUrl("portfolio-media", media.media_url),
        altText: media.alt_text || project.title,
        sortOrder: media.sort_order,
      })),
      seoTitle: project.title,
      seoDescription:
        project.short_description || "B.Idea signage and branding project.",
    };
  }

  const fallback = portfolioProjects.find((item) => item.slug === slug);

  if (!fallback) {
    return null;
  }

  return fallback;
}

export async function getPublicBlogPosts() {
  const rows = await fetchPublicRows<BlogPostRecord>(
    "blog_posts",
    "title,slug,excerpt,author,published_at,keywords",
    "status=eq.published&order=published_at.desc",
  );

  if (!rows.length) {
    return blogPosts.map((post) => ({
      title: post.title,
      slug: post.slug,
      category: post.category,
      excerpt: post.excerpt,
      imageUrl: "",
    }));
  }

  return rows.map((post) => ({
    title: post.title,
    slug: post.slug,
    category: post.keywords?.[0] || "Signage Guide",
    excerpt: post.excerpt,
    imageUrl: resolvePublicStorageUrl("blog-images", post.cover_image),
  }));
}

export async function getPublicBlogPostBySlug(slug: string) {
  const rows = await fetchPublicRows<BlogPostRecord>(
    "blog_posts",
    "title,slug,excerpt,content,cover_image,author,status,seo_title,seo_description,keywords,published_at",
    `slug=eq.${slug}&status=eq.published&limit=1`,
  );
  const post = rows[0];

  if (post) {
    return {
      title: post.title,
      slug: post.slug,
      category: post.keywords?.[0] || "Signage Guide",
      excerpt: post.excerpt,
      author: post.author || "B.Idea Team",
      publishedDate: post.published_at
        ? new Intl.DateTimeFormat("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }).format(new Date(post.published_at))
        : "Published",
      readingTime: `${Math.max(1, Math.ceil(post.content.split(/\s+/).length / 220))} min read`,
      content: splitParagraphs(post.content),
      relatedServices: post.keywords ?? [],
      seoTitle: post.seo_title || post.title,
      seoDescription: post.seo_description || post.excerpt,
    };
  }

  const fallback = blogPosts.find((item) => item.slug === slug);

  if (!fallback) {
    return null;
  }

  return fallback;
}

export async function getPublicCareers() {
  const rows = await fetchPublicRows<CareerRecord>(
    "careers",
    "title,slug,department,location,job_type,experience_required,salary_range,job_description,requirements,is_active",
    "is_active=eq.true&order=created_at.desc",
  );

  if (!rows.length) {
    return careers.map((career) => ({
      title: career.title,
      slug: career.slug,
      department: career.department,
      location: career.location,
      jobType: career.jobType,
      experience: career.experience,
      summary: career.summary,
    }));
  }

  return rows.map((career) => ({
    title: career.title,
    slug: career.slug,
    department: career.department || "Role",
    location: career.location || "Not specified",
    jobType: career.job_type || "Full-time",
    experience: career.experience_required || "Not specified",
    summary: career.job_description,
  }));
}

export async function getPublicCareerBySlug(slug: string) {
  const rows = await fetchPublicRows<CareerRecord>(
    "careers",
    "title,slug,department,location,job_type,experience_required,salary_range,job_description,requirements,is_active",
    `slug=eq.${slug}&is_active=eq.true&limit=1`,
  );
  const career = rows[0];

  if (career) {
    return {
      title: career.title,
      slug: career.slug,
      department: career.department || "Role",
      location: career.location || "Not specified",
      jobType: career.job_type || "Full-time",
      experience: career.experience_required || "Not specified",
      salaryRange: career.salary_range || "To be discussed",
      summary: career.job_description,
      responsibilities: splitList(career.job_description),
      requirements: splitList(career.requirements),
      seoTitle: `${career.title} Career`,
      seoDescription: career.job_description,
    };
  }

  const fallback = careers.find((item) => item.slug === slug);

  if (!fallback) {
    return null;
  }

  return fallback;
}

function splitList(value: string | null) {
  if (!value) {
    return ["Details will be added by the B.Idea team."];
  }

  return value
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function splitParagraphs(value: string) {
  return value
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function resolvePublicStorageUrl(bucket: string, value: string | null) {
  if (!value) {
    return "";
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (!supabaseUrl) {
    return value;
  }

  const normalizedPath = value.replace(/^\/+/, "");
  const pathWithoutBucket = normalizedPath.startsWith(`${bucket}/`)
    ? normalizedPath.slice(bucket.length + 1)
    : normalizedPath;

  return `${supabaseUrl.replace(/\/$/, "")}/storage/v1/object/public/${bucket}/${pathWithoutBucket}`;
}
