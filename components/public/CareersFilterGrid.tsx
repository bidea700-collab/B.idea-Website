"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

type CareerListItem = {
  title: string;
  slug: string;
  department: string;
  location: string;
  jobType: string;
  experience: string;
  summary: string;
};

type CareersFilterGridProps = {
  careers: CareerListItem[];
};

export function CareersFilterGrid({ careers }: CareersFilterGridProps) {
  const departments = useMemo(
    () => ["All", ...Array.from(new Set(careers.map((career) => career.department)))],
    [careers],
  );
  const jobTypes = useMemo(
    () => ["All", ...Array.from(new Set(careers.map((career) => career.jobType)))],
    [careers],
  );
  const [department, setDepartment] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [search, setSearch] = useState("");

  const filteredCareers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return careers.filter((career) => {
      const matchesDepartment =
        department === "All" || career.department === department;
      const matchesJobType = jobType === "All" || career.jobType === jobType;
      const matchesSearch =
        !normalizedSearch ||
        [
          career.title,
          career.department,
          career.location,
          career.jobType,
          career.experience,
          career.summary,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedSearch);

      return matchesDepartment && matchesJobType && matchesSearch;
    });
  }, [careers, department, jobType, search]);

  return (
    <div className="grid gap-6">
      <div className="grid gap-4 lg:grid-cols-[1fr_220px_220px]">
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search roles, skills, location"
          className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition placeholder:text-[#6F6F6F] focus:border-[#00D4FF]"
        />
        <select
          value={department}
          onChange={(event) => setDepartment(event.target.value)}
          className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
        >
          {departments.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All departments" : item}
            </option>
          ))}
        </select>
        <select
          value={jobType}
          onChange={(event) => setJobType(event.target.value)}
          className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-white outline-none transition focus:border-[#00D4FF]"
        >
          {jobTypes.map((item) => (
            <option key={item} value={item}>
              {item === "All" ? "All job types" : item}
            </option>
          ))}
        </select>
      </div>

      {filteredCareers.length ? (
        <div className="grid gap-5 lg:grid-cols-3">
          {filteredCareers.map((career) => (
            <Link
              key={career.slug}
              href={`/careers/${career.slug}`}
              className="rounded-2xl border border-white/10 bg-[#111111] p-7 transition hover:border-[#00D4FF]/70"
            >
              <p className="text-sm uppercase tracking-[0.2em] text-[#FFC857]">
                {career.department}
              </p>
              <h2 className="mt-5 text-2xl font-semibold text-white">
                {career.title}
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#A7A7A7]">
                {career.summary}
              </p>
              <div className="mt-6 grid gap-2 text-sm text-[#DCDCDC]">
                <span>{career.location}</span>
                <span>{career.jobType}</span>
                <span>{career.experience}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="rounded-2xl border border-white/10 bg-[#111111] p-6 text-sm text-[#A7A7A7]">
          No openings match these filters.
        </p>
      )}
    </div>
  );
}
