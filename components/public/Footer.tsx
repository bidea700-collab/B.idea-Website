import Link from "next/link";
import { getPublicServices, getPublicSiteSettings } from "@/lib/supabase/publicData";
import { siteConfig } from "@/data/site";

export async function Footer() {
  const [settings, footerServices] = await Promise.all([
    getPublicSiteSettings(),
    getPublicServices(),
  ]);

  return (
    <footer className="border-t border-white/10 bg-[#050505] px-6 py-12 sm:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="text-xl font-semibold text-white">
            {settings.businessName}
          </p>
          <p className="mt-4 max-w-md text-sm leading-7 text-[#A7A7A7]">
            {settings.footerText}
          </p>
          <div className="mt-5 grid gap-2 text-sm text-[#A7A7A7]">
            {settings.phone ? <span>{settings.phone}</span> : null}
            {settings.email ? <span>{settings.email}</span> : null}
            {settings.address ? <span>{settings.address}</span> : null}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
            Quick Links
          </p>
          <div className="mt-5 grid gap-3 text-sm text-[#A7A7A7]">
            {siteConfig.navItems.slice(1).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white">
            Core Services
          </p>
          <div className="mt-5 grid gap-3 text-sm text-[#A7A7A7]">
            {footerServices.slice(0, 5).map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="transition-colors hover:text-white"
              >
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
