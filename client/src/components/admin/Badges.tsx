import type { InquiryStatus, InquiryType } from "@/lib/mock-data";

const statusStyles: Record<InquiryStatus, string> = {
  New: "bg-[color:var(--status-new)]/15 text-[color:var(--status-new)] border-[color:var(--status-new)]/30",
  "In Progress": "bg-[color:var(--status-progress)]/15 text-[color:var(--status-progress)] border-[color:var(--status-progress)]/30",
  Resolved: "bg-[color:var(--status-resolved)]/15 text-[color:var(--status-resolved)] border-[color:var(--status-resolved)]/30",
  Archived: "bg-[color:var(--status-archived)]/15 text-[color:var(--status-archived)] border-[color:var(--status-archived)]/30",
};

export function StatusBadge({ status }: { status: InquiryStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border rounded-sm px-2 py-0.5 text-xs font-semibold ${statusStyles[status]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function TypeBadge({ type }: { type: InquiryType }) {
  const isQuote = type === "Quote Request";
  return (
    <span
      className={`inline-flex text-xs font-medium px-2 py-0.5 rounded-sm border ${
        isQuote
          ? "bg-amber-brand/10 text-[color:var(--amber)] border-[color:var(--amber)]/30"
          : "bg-muted text-muted-foreground border-border"
      }`}
    >
      {type}
    </span>
  );
}
