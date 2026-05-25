import type { Metadata } from "next";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { Section } from "@/components/public/Section";
import { ServiceCard } from "@/components/public/ServiceCard";
import { getPublicServices } from "@/lib/supabase/publicData";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore B.Idea services including LED screen solutions, glow sign boards, ACP board signage, acrylic signage, SS golden letters, 3D letters, and branding displays.",
};

export default async function ServicesPage() {
  const services = await getPublicServices();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <Section
          eyebrow="Services"
          title="LED, signage, fabrication, and branding display solutions."
          description="Explore the main service categories B.Idea will expand into detailed SEO-ready pages in the next phases."
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard
                key={service.slug}
                title={service.title}
                href={`/services/${service.slug}`}
                description={service.shortDescription}
                imageUrl={service.imageUrl}
              />
            ))}
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
