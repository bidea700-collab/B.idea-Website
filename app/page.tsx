import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/public/CTASection";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { Section } from "@/components/public/Section";
import { ServiceCard } from "@/components/public/ServiceCard";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Premium LED Screens & Signage Solutions",
  description:
    "B.Idea designs and installs LED screens, glow sign boards, ACP boards, acrylic signage, SS golden letters, and branding displays for commercial spaces.",
};

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <section className="relative isolate overflow-hidden px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_22%,rgba(0,212,255,0.22),transparent_30%),radial-gradient(circle_at_18%_76%,rgba(214,168,79,0.16),transparent_28%)]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#00D4FF]">
                Premium Signage & LED Display Solutions
              </p>
              <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
                Premium LED screens and signage solutions that make brands
                impossible to ignore.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-[#C9C9C9]">
                B.Idea designs, manufactures, and installs LED screens, glow
                sign boards, ACP boards, acrylic signage, SS golden letters,
                and custom branding displays for commercial spaces.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex justify-center rounded-full bg-[#00D4FF] px-7 py-4 text-sm font-semibold text-[#050505] transition hover:bg-white"
                >
                  Get Free Quote
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex justify-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:border-[#D6A84F] hover:text-[#FFC857]"
                >
                  View Our Work
                </Link>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-4 shadow-2xl shadow-cyan-500/10">
              <div className="aspect-[4/5] rounded-[1.5rem] border border-white/10 bg-[linear-gradient(145deg,#111111,#1A1A1A_48%,#071C24)] p-6">
                <div className="flex h-full flex-col justify-between">
                  <div className="grid gap-3">
                    <div className="h-20 rounded-2xl bg-[#00D4FF]/80 shadow-[0_0_42px_rgba(0,212,255,0.45)]" />
                    <div className="h-20 rounded-2xl bg-[#D6A84F]/80 shadow-[0_0_42px_rgba(214,168,79,0.32)]" />
                    <div className="h-20 rounded-2xl bg-white/80" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-[#A7A7A7]">
                      Visual Branding
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      Designed for visibility, built for impact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Section
          eyebrow="Services"
          title="Signage and display solutions for every commercial space."
          description="From illuminated storefront boards to large LED display systems, B.Idea helps businesses turn physical spaces into powerful brand touchpoints."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                href={`/services/${service.slug}`}
                description={service.shortDescription}
              />
            ))}
          </div>
        </Section>

        <Section
          eyebrow="Industries"
          title="Built for stores, malls, offices, events, and high-visibility brands."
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

        <Section
          eyebrow="Process"
          title="A clear path from first conversation to final installation."
          description="The production workflow keeps the project practical, visual, and installation-ready from the beginning."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {siteConfig.process.map((step, index) => (
              <div
                key={step}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6"
              >
                <span className="text-sm font-semibold text-[#FFC857]">
                  0{index + 1}
                </span>
                <p className="mt-4 text-xl font-semibold text-white">{step}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section className="pt-0">
          <CTASection title="Need signage or an LED display that makes your brand stand out?" />
        </Section>
      </main>
      <Footer />
    </>
  );
}
