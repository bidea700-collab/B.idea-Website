import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CareerApplicationForm } from "@/components/forms/CareerApplicationForm";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";
import { careers } from "@/data/careers";
import { getPublicCareerBySlug } from "@/lib/supabase/publicData";

type CareerDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return careers.map((career) => ({
    slug: career.slug,
  }));
}

export async function generateMetadata({
  params,
}: CareerDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const career = await getPublicCareerBySlug(slug);

  if (!career) {
    return {
      title: "Career Not Found",
    };
  }

  return {
    title: career.seoTitle,
    description: career.seoDescription,
  };
}

export default async function CareerDetailPage({
  params,
}: CareerDetailPageProps) {
  const { slug } = await params;
  const career = await getPublicCareerBySlug(slug);

  if (!career) {
    notFound();
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow={career.department}
          title={career.title}
          description={career.summary}
        />

        <Section eyebrow="Role Details" title="Role information.">
          <div className="grid gap-5 lg:grid-cols-4">
            {[
              ["Location", career.location],
              ["Job Type", career.jobType],
              ["Experience", career.experience],
              ["Salary", career.salaryRange],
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

        <Section
          eyebrow="Responsibilities"
          title="What this role will support."
          className="bg-[#0B0B0B]"
        >
          <div className="grid gap-4 md:grid-cols-3">
            {career.responsibilities.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <p className="text-base leading-7 text-[#DCDCDC]">{item}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Requirements" title="Helpful experience and fit.">
          <div className="grid gap-4 md:grid-cols-3">
            {career.requirements.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-[#111111] p-6"
              >
                <p className="text-base leading-7 text-[#DCDCDC]">{item}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="pt-0">
          <CareerApplicationForm jobTitle={career.title} jobSlug={career.slug} />
          <Link
            href="/careers"
            className="mt-8 inline-flex text-sm font-semibold text-[#00D4FF] transition hover:text-white"
          >
            Back to careers
          </Link>
        </Section>
      </main>
      <Footer />
    </>
  );
}
