export function AdminPlaceholder({
  moduleName,
  description,
}: {
  moduleName: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#111111] p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#00D4FF]">
        CMS Module
      </p>
      <h2 className="mt-4 text-2xl font-semibold text-white">{moduleName}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-[#A7A7A7]">
        {description}
      </p>
      <div className="mt-8 rounded-xl border border-[#D6A84F]/30 bg-[#D6A84F]/10 p-4 text-sm text-[#FFE4A3]">
        List, filters, detail view, edit actions, and status updates will be
        added in the CMS phase after the admin foundation is verified.
      </div>
    </div>
  );
}
