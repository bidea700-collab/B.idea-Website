import type { Metadata } from "next";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PortfolioFilterGrid } from "@/components/public/PortfolioFilterGrid";
import { Section } from "@/components/public/Section";
import { getPublicPortfolioProjects } from "@/lib/supabase/publicData";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "View B.Idea portfolio categories for LED screens, glow sign boards, ACP boards, acrylic signage, SS golden letters, 3D letters, and branding projects.",
};

export default async function PortfolioPage() {
  const portfolioProjects = await getPublicPortfolioProjects();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <Section
          eyebrow="Portfolio"
          title="Completed signage, display, and branding work."
          description="Explore B.Idea projects across LED screens, glow sign boards, ACP boards, acrylic signage, premium letters, and commercial branding."
        >
          <PortfolioFilterGrid projects={portfolioProjects} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
