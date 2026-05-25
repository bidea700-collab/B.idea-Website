"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteConfig } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050505]/85 px-6 backdrop-blur-xl sm:px-10 lg:px-16">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-8">
        <Link
          href="/"
          onClick={closeMenu}
          className="text-xl font-semibold tracking-wide text-white"
        >
          {siteConfig.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 text-sm font-medium text-[#A7A7A7] lg:flex"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`transition-colors hover:text-white ${
                pathname === item.href ? "text-white" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contact"
          className="hidden rounded-full border border-[#00D4FF]/50 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#00D4FF] hover:bg-[#00D4FF]/10 sm:inline-flex"
        >
          Get Free Quote
        </Link>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className="grid gap-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>
      </div>

      {isOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto grid max-w-7xl gap-2 border-t border-white/10 py-5 text-sm font-medium text-[#A7A7A7] lg:hidden"
        >
          {siteConfig.navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className={`rounded-xl px-4 py-3 transition hover:bg-white/5 hover:text-white ${
                pathname === item.href ? "bg-white/5 text-white" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
