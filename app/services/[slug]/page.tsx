import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageViewEvent } from "@/components/analytics/PageViewEvent";
import { CTASection } from "@/components/public/CTASection";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { PortfolioCard } from "@/components/public/PortfolioCard";
import { Section } from "@/components/public/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/data/services";
import { getServiceJsonLd } from "@/lib/seo/jsonLd";
import {
  getPublicPortfolioProjects,
  getPublicServiceBySlug,
} from "@/lib/supabase/publicData";

type ServicePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.seoTitle,
    description: service.seoDescription,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const [service, portfolioProjects] = await Promise.all([
    getPublicServiceBySlug(slug),
    getPublicPortfolioProjects(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedProjects = getRelatedProjects(service.title, portfolioProjects);

  return (
    <>
      <PageViewEvent
        eventName="service_page_viewed"
        parameters={{
          service_title: service.title,
          service_slug: service.slug,
        }}
      />
      {getServiceJsonLd({
        title: service.title,
        description: service.seoDescription,
        slug: service.slug,
        faqs: service.faqs,
      }).map((data, index) => (
        <JsonLd key={index} data={data} />
      ))}
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow="Service"
          title={service.title}
          description={service.fullDescription}
        />

        <Section
          eyebrow="Service Focus"
          title="Built around visibility, durability, and brand impact."
        >
          <div className="grid gap-5 lg:grid-cols-3">
            {service.highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-2xl border border-white/10 bg-[#111111] p-6"
              >
                <p className="text-lg font-semibold text-white">{highlight}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Applications"
          title="Where this solution works best."
          className="bg-[#0B0B0B]"
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {service.applications.map((application) => (
              <div
                key={application}
                className="rounded-full border border-white/10 px-5 py-4 text-sm font-medium text-[#DCDCDC]"
              >
                {application}
              </div>
            ))}
          </div>
        </Section>

        <Section
          eyebrow="FAQs"
          title="Quick answers before a project discussion."
        >
          <div className="grid gap-5 md:grid-cols-2">
            {service.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <h2 className="text-xl font-semibold text-white">
                  {faq.question}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {relatedProjects.length ? (
          <Section
            eyebrow="Related Work"
            title={`Portfolio projects connected to ${service.title.toLowerCase()}.`}
            className="bg-[#0B0B0B]"
          >
            <div className="grid gap-4 md:grid-cols-3">
              {relatedProjects.map((project) => (
                <PortfolioCard
                  key={project.slug}
                  category={project.category}
                  title={project.title}
                  description={project.shortDescription}
                  imageUrl={project.imageUrl}
                  href={`/portfolio/${project.slug}`}
                />
              ))}
            </div>
          </Section>
        ) : null}

        <Section className="pt-0">
          <CTASection
            title={`Need ${service.title.toLowerCase()} for your business?`}
            actionLabel="Request Service Quote"
          />
          <Link
            href="/services"
            className="mt-8 inline-flex text-sm font-semibold text-[#00D4FF] transition hover:text-white"
          >
            Back to all services
          </Link>
        </Section>
      </main>
      <Footer />
    </>
  );
}

function getRelatedProjects(
  serviceTitle: string,
  projects: Awaited<ReturnType<typeof getPublicPortfolioProjects>>,
) {
  const serviceTerms = normalizeTerms(serviceTitle);

  return projects
    .filter((project) => {
      const projectTerms = normalizeTerms(
        `${project.title} ${project.category} ${project.shortDescription}`,
      );

      return serviceTerms.some((term) => projectTerms.includes(term));
    })
    .slice(0, 3);
}

function normalizeTerms(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((term) => term.length > 2 && !["signage", "solutions"].includes(term));
}
