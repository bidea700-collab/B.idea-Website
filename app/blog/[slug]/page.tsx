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
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPosts } from "@/data/blog";
import { getBlogPostingJsonLd } from "@/lib/seo/jsonLd";
import {
  getPublicBlogPostBySlug,
  getPublicBlogPosts,
  getPublicServices,
} from "@/lib/supabase/publicData";

type BlogDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Blog Post Not Found",
    };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const [post, services, allPosts] = await Promise.all([
    getPublicBlogPostBySlug(slug),
    getPublicServices(),
    getPublicBlogPosts(),
  ]);

  if (!post) {
    notFound();
  }

  const serviceLinks = getServiceLinks(post.relatedServices, services);
  const relatedPosts = getRelatedPosts(post.slug, post.category, allPosts);

  return (
    <>
      <PageViewEvent
        eventName="blog_post_viewed"
        parameters={{
          post_title: post.title,
          post_slug: post.slug,
          category: post.category,
        }}
      />
      <JsonLd
        data={getBlogPostingJsonLd({
          title: post.title,
          description: post.seoDescription,
          slug: post.slug,
          author: post.author,
          publishedDate: post.publishedDate,
        })}
      />
      <Header />
      <main className="min-h-screen bg-[#050505] text-[#F5F5F5]">
        <PageHero
          eyebrow={post.category}
          title={post.title}
          description={post.excerpt}
        />

        <Section eyebrow="Article" title="Practical guidance for signage decisions.">
          <article className="max-w-3xl">
            <div className="mb-8 flex flex-wrap gap-3 text-sm text-[#A7A7A7]">
              <span>{post.author}</span>
              <span>{post.publishedDate}</span>
              <span>{post.readingTime}</span>
            </div>
            <div className="grid gap-6 text-base leading-8 text-[#DCDCDC]">
              {post.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </article>
        </Section>

        <Section
          eyebrow="Related Services"
          title="Services connected to this topic."
          className="bg-[#0B0B0B]"
        >
          <div className="grid gap-3 sm:grid-cols-2">
            {serviceLinks.map((service) => (
              service.href ? (
                <Link
                  key={service.label}
                  href={service.href}
                  className="rounded-full border border-white/10 px-5 py-4 text-sm font-medium text-[#DCDCDC] transition hover:border-[#00D4FF]/70 hover:text-white"
                >
                  {service.label}
                </Link>
              ) : (
                <div
                  key={service.label}
                  className="rounded-full border border-white/10 px-5 py-4 text-sm font-medium text-[#DCDCDC]"
                >
                  {service.label}
                </div>
              )
            ))}
          </div>
        </Section>

        {relatedPosts.length ? (
          <Section
            eyebrow="Related Articles"
            title="More signage and display guidance."
          >
            <div className="grid gap-5 md:grid-cols-3">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.slug}
                  href={`/blog/${relatedPost.slug}`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-[#FFC857]/70"
                >
                  {relatedPost.imageUrl ? (
                    <div className="relative aspect-[16/10] w-full">
                      <Image
                        src={relatedPost.imageUrl}
                        alt={relatedPost.title}
                        fill
                        sizes="(min-width: 768px) 33vw, 100vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : null}
                  <div className="p-6">
                    <p className="text-sm uppercase tracking-[0.2em] text-[#FFC857]">
                      {relatedPost.category}
                    </p>
                    <h2 className="mt-5 text-2xl font-semibold text-white">
                      {relatedPost.title}
                    </h2>
                    <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </Section>
        ) : null}

        <Section className="pt-0">
          <CTASection
            title="Need help choosing the right signage or display solution?"
            actionLabel="Ask B.Idea"
          />
          <Link
            href="/blog"
            className="mt-8 inline-flex text-sm font-semibold text-[#00D4FF] transition hover:text-white"
          >
            Back to blog
          </Link>
        </Section>
      </main>
      <Footer />
    </>
  );
}

function getServiceLinks(
  relatedServices: string[],
  services: Awaited<ReturnType<typeof getPublicServices>>,
) {
  return relatedServices.map((label) => {
    const match = services.find(
      (service) => normalizeServiceName(service.title) === normalizeServiceName(label),
    );

    return {
      label,
      href: match ? `/services/${match.slug}` : "",
    };
  });
}

function normalizeServiceName(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function getRelatedPosts(
  currentSlug: string,
  category: string,
  posts: Awaited<ReturnType<typeof getPublicBlogPosts>>,
) {
  const categoryTerms = normalizeTerms(category);

  return posts
    .filter((post) => post.slug !== currentSlug)
    .sort((a, b) => {
      const aScore = scoreRelatedPost(a.category, a.title, categoryTerms);
      const bScore = scoreRelatedPost(b.category, b.title, categoryTerms);
      return bScore - aScore;
    })
    .slice(0, 3);
}

function scoreRelatedPost(title: string, category: string, terms: string[]) {
  const searchable = normalizeTerms(`${title} ${category}`);
  return terms.reduce(
    (score, term) => score + (searchable.includes(term) ? 1 : 0),
    0,
  );
}

function normalizeTerms(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((term) => term.length > 2);
}
