import { siteConfig } from "@/data/site";
import { getSiteUrl } from "./siteUrl";

export function getLocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    areaServed: "India",
    knowsAbout: [
      "LED screens",
      "Glow sign boards",
      "ACP board signage",
      "Acrylic signage",
      "SS golden letters",
      "3D letter signage",
      "Indoor branding",
      "Outdoor branding",
    ],
    makesOffer: [
      "LED screen solutions",
      "Glow sign boards",
      "ACP board signage",
      "Acrylic signage",
      "SS golden letters",
      "3D letter signage",
      "Indoor branding",
      "Outdoor branding",
    ],
  };
}

export function getWebsiteJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
  };
}

export function getServiceJsonLd({
  title,
  description,
  slug,
  faqs,
}: {
  title: string;
  description: string;
  slug: string;
  faqs: { question: string; answer: string }[];
}) {
  const siteUrl = getSiteUrl();

  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: title,
      description,
      provider: {
        "@type": "LocalBusiness",
        name: siteConfig.name,
        url: siteUrl,
      },
      areaServed: "India",
      serviceType: title,
      url: `${siteUrl}/services/${slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];
}

export function getBlogPostingJsonLd({
  title,
  description,
  slug,
  author,
  publishedDate,
}: {
  title: string;
  description: string;
  slug: string;
  author: string;
  publishedDate: string;
}) {
  const siteUrl = getSiteUrl();
  const isValidDate = !Number.isNaN(Date.parse(publishedDate));

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    author: {
      "@type": "Organization",
      name: author || siteConfig.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/blog/${slug}`,
    url: `${siteUrl}/blog/${slug}`,
    datePublished: isValidDate ? new Date(publishedDate).toISOString() : undefined,
  };
}
