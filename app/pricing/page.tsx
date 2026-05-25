import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/public/CTASection";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Understand B.Idea's custom quote-based pricing for signage, LED display, glow sign board, ACP board, acrylic signage, and premium branding projects.",
};

const plans = [
  {
    title: "Starter Signage",
    items: ["Acrylic boards", "Basic glow boards", "Small shop branding"],
  },
  {
    title: "Premium Branding",
    items: ["ACP boards", "3D signage", "SS golden letters"],
  },
  {
    title: "LED Display Solutions",
    items: ["Indoor LED screens", "Outdoor displays", "Site consultation"],
  },
];

export default function PricingPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow="Pricing"
          title="Custom quote-based pricing for custom signage work."
          description="Final pricing depends on size, material, lighting style, installation complexity, site condition, and customization requirements."
        />
        <Section
          eyebrow="Pricing Categories"
          title="Choose the closest project type, then request a tailored quote."
        >
          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <div
                key={plan.title}
                className="rounded-2xl border border-white/10 bg-[#111111] p-7"
              >
                <h2 className="text-2xl font-semibold text-white">
                  {plan.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                  Planned for flexible project discussions instead of fixed
                  template pricing.
                </p>
                <ul className="mt-6 grid gap-3 text-sm text-[#DCDCDC]">
                  {plan.items.map((item) => (
                    <li key={item} className="border-t border-white/10 pt-3">
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-8 inline-flex rounded-full bg-[#D6A84F] px-5 py-3 text-sm font-semibold text-[#050505]"
                >
                  Request Quote
                </Link>
              </div>
            ))}
          </div>
        </Section>
        <Section className="pt-0">
          <CTASection
            eyebrow="Pricing Disclaimer"
            title="Share the size, material, location, and lighting need so B.Idea can prepare a realistic estimate."
            actionLabel="Start Quote Request"
          />
        </Section>
      </main>
      <Footer />
    </>
  );
}
