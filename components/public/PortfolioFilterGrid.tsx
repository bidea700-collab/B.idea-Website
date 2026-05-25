"use client";

import { useMemo, useState } from "react";
import { PortfolioCard } from "./PortfolioCard";

type PortfolioListItem = {
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  imageUrl?: string;
};

type PortfolioFilterGridProps = {
  projects: PortfolioListItem[];
};

export function PortfolioFilterGrid({ projects }: PortfolioFilterGridProps) {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((project) => project.category)))],
    [projects],
  );
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category === activeCategory);
  }, [activeCategory, projects]);

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap gap-3">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              activeCategory === category
                ? "border-[#00D4FF] bg-[#00D4FF] text-[#050505]"
                : "border-white/10 text-[#DCDCDC] hover:border-[#00D4FF]/70 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {filteredProjects.length ? (
        <div className="grid gap-4 md:grid-cols-3">
          {filteredProjects.map((project) => (
            <PortfolioCard
              key={project.slug}
              category={project.category}
              title={project.title}
              description={project.shortDescription}
              imageUrl={project.imageUrl}
              href={`/portfolio/${project.slug}`}
            />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-sm text-[#A7A7A7]">
          No projects found for this category.
        </p>
      )}
    </div>
  );
}
