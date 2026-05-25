import type { Metadata } from "next";
import { BlogFilterGrid } from "@/components/public/BlogFilterGrid";
import { Footer } from "@/components/public/Footer";
import { Header } from "@/components/public/Header";
import { PageHero } from "@/components/public/PageHero";
import { Section } from "@/components/public/Section";
import { getPublicBlogPosts } from "@/lib/supabase/publicData";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read B.Idea signage and LED display guides covering glow sign boards, acrylic signage, ACP boards, LED screens, and business branding ideas.",
};

export default async function BlogPage() {
  const blogPosts = await getPublicBlogPosts();

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow="Blog"
          title="SEO stories and guides for signage, displays, and branding."
          description="B.Idea's blog will educate customers about signage materials, LED screens, branding choices, and maintenance tips."
        />
        <Section
          eyebrow="Articles"
          title="Helpful content for customers comparing signage options."
        >
          <BlogFilterGrid posts={blogPosts} />
        </Section>
      </main>
      <Footer />
    </>
  );
}
