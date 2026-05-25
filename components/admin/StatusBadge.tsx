const toneByStatus: Record<string, string> = {
  new: "border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#9BEFFF]",
  contacted: "border-blue-300/30 bg-blue-300/10 text-blue-100",
  quoted: "border-[#D6A84F]/30 bg-[#D6A84F]/10 text-[#FFE4A3]",
  converted: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  lost: "border-red-400/30 bg-red-400/10 text-red-200",
  "follow-up required":
    "border-purple-300/30 bg-purple-300/10 text-purple-100",
  pending: "border-[#00D4FF]/30 bg-[#00D4FF]/10 text-[#9BEFFF]",
  confirmed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-200",
  cancelled: "border-red-400/30 bg-red-400/10 text-red-200",
  completed: "border-[#D6A84F]/30 bg-[#D6A84F]/10 text-[#FFE4A3]",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
        toneByStatus[status] ?? "border-white/10 bg-white/5 text-[#DCDCDC]"
      }`}
    >
      {status}
    </span>
  );
}
