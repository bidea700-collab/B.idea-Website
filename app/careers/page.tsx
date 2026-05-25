import type { Metadata } from "next";
import { CareersFilterGrid } from "@/components/public/CareersFilterGrid";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";
import { getPublicCareers } from "@/lib/supabase/publicData";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore career opportunities at B.Idea across signage fabrication, design, sales, operations, and commercial branding project support.",
};

export default async function CareersPage() {
  const careers = await getPublicCareers();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow="Careers"
          title="Build visible brands with B.Idea."
          description="Join a team working across fabrication, design, sales, operations, and commercial signage project delivery."
        />
        <Section
          eyebrow="Open Positions"
          title="Current openings at B.Idea."
        >
          <CareersFilterGrid careers={careers} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
