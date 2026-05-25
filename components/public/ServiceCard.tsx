import Image from "next/image";
import Link from "next/link";

type ServiceCardProps = {
  title: string;
  href?: string;
  description?: string;
  imageUrl?: string;
};

export function ServiceCard({
  title,
  href = "/services",
  description = "Explore custom design, fabrication, finishing, and installation options.",
  imageUrl,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition hover:border-[#00D4FF]/70 hover:bg-[#121C21]"
    >
      {imageUrl ? (
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>
      ) : null}
      <div className="p-6">
        <span className="text-lg font-semibold text-white">{title}</span>
        <p className="mt-4 text-sm leading-6 text-[#A7A7A7]">{description}</p>
      </div>
    </Link>
  );
}
