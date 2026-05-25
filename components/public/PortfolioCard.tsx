import Image from "next/image";
import Link from "next/link";

type PortfolioCardProps = {
  category: string;
  title?: string;
  href?: string;
  description?: string;
  imageUrl?: string;
};

export function PortfolioCard({
  category,
  title,
  href,
  description,
  imageUrl,
}: PortfolioCardProps) {
  const content = (
    <div className="flex h-full flex-col justify-between p-6">
      <p className="text-sm uppercase tracking-[0.22em] text-[#00D4FF]">
        {category}
      </p>
      <div>
        <h2 className="text-2xl font-semibold text-white">
          {title ?? "Project showcase coming soon"}
        </h2>
        {description && (
          <p className="mt-4 text-sm leading-6 text-[#A7A7A7]">{description}</p>
        )}
      </div>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="group overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,#111111,#1A1A1A)] transition hover:border-[#00D4FF]/70"
      >
        {imageUrl ? <CardImage title={title ?? category} imageUrl={imageUrl} /> : null}
        {content}
      </Link>
    );
  }

  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,#111111,#1A1A1A)] transition hover:border-[#00D4FF]/70">
      {imageUrl ? <CardImage title={title ?? category} imageUrl={imageUrl} /> : null}
      {content}
    </div>
  );
}

function CardImage({ title, imageUrl }: { title: string; imageUrl: string }) {
  return (
    <div className="relative aspect-[16/10] w-full">
      <Image
        src={imageUrl}
        alt={title}
        fill
        sizes="(min-width: 768px) 33vw, 100vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}
