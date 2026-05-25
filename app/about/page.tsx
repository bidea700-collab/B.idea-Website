import type { Metadata } from "next";
import { CTASection } from "@/components/public/CTASection";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about B.Idea, a premium signage and LED display company focused on durable fabrication, clean finishing, and high-impact brand visibility.",
};

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow="About B.Idea"
          title="Premium signage and LED display work for brands that need to be seen."
          description="B.Idea helps businesses shape physical brand visibility through LED screens, glow sign boards, ACP boards, acrylic signage, SS letters, and custom display solutions."
        />
        <Section
          eyebrow="Company Direction"
          title="Built around visibility, durability, and clean finishing."
        >
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              "Helping businesses stand out through high-impact signage.",
              "Becoming a trusted LED and branding partner for commercial spaces.",
              "Delivering durable materials, sharp finishing, and practical installation.",
            ].map((item, index) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <h2 className="text-2xl font-semibold text-white">
                  {["Mission", "Vision", "Quality"][index]}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </Section>
        <Section
          eyebrow="Industries Served"
          title="Designed for business spaces where visibility matters."
          className="bg-[#0B0B0B]"
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.industries.map((industry) => (
              <div
                key={industry}
                className="rounded-full border border-white/10 px-5 py-4 text-sm font-medium text-[#DCDCDC]"
              >
                {industry}
              </div>
            ))}
          </div>
        </Section>
        <Section className="pt-0">
          <CTASection title="Planning a signage upgrade for your store, office, mall, or showroom?" />
        </Section>
      </main>
      <Footer />
    </>
  );
}
