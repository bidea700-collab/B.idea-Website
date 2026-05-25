"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";

type BlogListItem = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  imageUrl?: string;
};

type BlogFilterGridProps = {
  posts: BlogListItem[];
};

export function BlogFilterGrid({ posts }: BlogFilterGridProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(posts.map((post) => post.category)))],
    [posts],
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredPosts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return posts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      const matchesSearch =
        !normalizedSearch ||
        [post.title, post.category, post.excerpt]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, posts, search]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search signage topics"
          className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
        />
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeCategory === category
                  ? "border-[#FFC857] bg-[#FFC857] text-[#050505]"
                  : "border-white/10 text-[#DCDCDC] hover:border-[#FFC857]/70 hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredPosts.length ? (
        <div className="grid gap-5 md:grid-cols-3">
          {filteredPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition hover:border-[#FFC857]/70"
            >
              {post.imageUrl ? (
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={post.imageUrl}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              ) : null}
              <div className="p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-[#FFC857]">
                  {post.category}
                </p>
                <h2 className="mt-5 text-2xl font-semibold text-white">
                  {post.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                  {post.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-sm text-[#A7A7A7]">
          No articles match this search.
        </p>
      )}
    </div>
  );
}
