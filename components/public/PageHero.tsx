type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_20%,rgba(0,212,255,0.18),transparent_30%),radial-gradient(circle_at_12%_85%,rgba(214,168,79,0.12),transparent_28%)]" />
      <div className="mx-auto max-w-7xl">
        <p className="mb-6 text-xs font-semibold uppercase tracking-[0.28em] text-[#00D4FF]">
          {eyebrow}
        </p>
        <h1 className="max-w-5xl text-5xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-8 max-w-3xl text-lg leading-8 text-[#C9C9C9]">
          {description}
        </p>
      </div>
    </section>
  );
}
