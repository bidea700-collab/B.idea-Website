import { TrackedLink } from "./TrackedLink";

type CTASectionProps = {
  eyebrow?: string;
  title: string;
  href?: string;
  actionLabel?: string;
};

export function CTASection({
  eyebrow = "Start Your Project",
  title,
  href = "/contact",
  actionLabel = "Request Consultation",
}: CTASectionProps) {
  return (
    <div className="rounded-[2rem] border border-[#D6A84F]/30 bg-[#111111] p-8 sm:p-12 lg:p-16">
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#FFC857]">
        {eyebrow}
      </p>
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <h2 className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-5xl">
          {title}
        </h2>
        <TrackedLink
          href={href}
          eventName="cta_click"
          eventParams={{
            label: actionLabel,
            href,
          }}
          className="inline-flex justify-center rounded-full bg-[#D6A84F] px-7 py-4 text-sm font-semibold text-[#050505] transition hover:bg-[#FFC857]"
        >
          {actionLabel}
        </TrackedLink>
      </div>
    </div>
  );
}
