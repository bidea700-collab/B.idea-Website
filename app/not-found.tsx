import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#050505] px-6 text-white">
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[#00D4FF]">
          Page Not Found
        </p>
        <h1 className="mt-5 text-4xl font-semibold sm:text-6xl">
          This page is not available.
        </h1>
        <p className="mt-5 text-sm leading-7 text-[#A7A7A7]">
          The page may have moved, or the content may not be published yet.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[#00D4FF] px-6 py-3 text-sm font-semibold text-[#050505] transition hover:bg-white"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
