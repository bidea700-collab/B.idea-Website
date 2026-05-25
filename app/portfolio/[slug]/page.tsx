import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageViewEvent } from "@/components/analytics/PageViewEvent";
import { CTASection } from "@/components/public/CTASection";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";
import { portfolioProjects } from "@/data/portfolio";
import { getPublicPortfolioProjectBySlug } from "@/lib/supabase/publicData";

type PortfolioDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicPortfolioProjectBySlug(slug);

  if (!project) {
    return {
      title: "Portfolio Project Not Found",
    };
  }

  return {
    title: project.seoTitle,
    description: project.seoDescription,
  };
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { slug } = await params;
  const project = await getPublicPortfolioProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <PageViewEvent
        eventName="portfolio_project_viewed"
        parameters={{
          project_title: project.title,
          project_slug: project.slug,
          category: project.category,
        }}
      />
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow={project.category}
          title={project.title}
          description={project.fullDescription}
        />

        <Section eyebrow="Project Overview" title="Project scope and context.">
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              ["Location", project.location],
              ["Client", project.clientName ?? "Not specified"],
              ["Service", project.serviceType],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-[#111111] p-6"
              >
                <p className="text-sm uppercase tracking-[0.22em] text-[#00D4FF]">
                  {label}
                </p>
                <p className="mt-4 text-xl font-semibold text-white">{value}</p>
              </div>
            ))}
          </div>
        </Section>

        {"media" in project && project.media.length ? (
          <Section
            eyebrow="Gallery"
            title="Project media from the B.Idea portfolio."
            className="bg-[#0B0B0B]"
          >
            <div className="grid gap-5 lg:grid-cols-2">
              {project.media.map((media) => (
                <figure
                  key={media.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]"
                >
                  {media.type === "video" ? (
                    <video
                      src={media.url}
                      controls
                      className="aspect-video w-full bg-black object-cover"
                    />
                  ) : (
                    <div className="relative aspect-video w-full">
                      <Image
                        src={media.url}
                        alt={media.altText}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  <figcaption className="px-5 py-4 text-sm text-[#A7A7A7]">
                    {media.altText}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        ) : null}

        <Section
          eyebrow="Materials"
          title="Materials and production details."
          className={"media" in project && project.media.length ? "" : "bg-[#0B0B0B]"}
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {project.materials.map((material) => (
              <div
                key={material}
                className="rounded-full border border-white/10 px-5 py-4 text-sm font-medium text-[#DCDCDC]"
              >
                {material}
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Highlights" title="Project outcomes and delivery notes.">
          <div className="grid gap-5 md:grid-cols-3">
            {project.highlights.map((highlight) => (
              <div
                key={highlight}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <p className="text-lg font-semibold text-white">{highlight}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="pt-0">
          <CTASection
            title="Need similar signage or display work for your business?"
            actionLabel="Discuss Similar Work"
          />
          <Link
            href="/portfolio"
            className="mt-8 inline-flex text-sm font-semibold text-[#00D4FF] transition hover:text-white"
          >
            Back to portfolio
          </Link>
        </Section>
      </main>
      <Footer />
    </>
  );
}
