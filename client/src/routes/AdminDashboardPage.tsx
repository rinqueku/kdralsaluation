import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { Search, Inbox, Eye, Loader2 } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge, TypeBadge } from "@/components/admin/Badges";
import { getInquiries } from "@/lib/api";

type InquiryStatus = "New" | "In Progress" | "Resolved" | "Archived";
type InquiryType = "Contact" | "Quote Request";

type InquiryRow = {
  id: string;
  status: InquiryStatus;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  projectType?: string;
  budget?: string;
  submittedAt: string;
};

const statusFilters: (InquiryStatus | "All")[] = ["All", "New", "In Progress", "Resolved", "Archived"];
const typeFilters: (InquiryType | "All")[] = ["All", "Contact", "Quote Request"];

function fmtDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function AdminDashboardPage() {
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<(typeof statusFilters)[number]>("All");
  const [type, setType] = useState<(typeof typeFilters)[number]>("All");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [q, setQ] = useState("");

  useEffect(() => {
    loadInquiries();
  }, []);

  async function loadInquiries() {
    try {
      const data = await getInquiries();
      setInquiries(
        (data.inquiries || []).map((i: Record<string, unknown>) => ({
          id: i.id as string,
          status: i.status as InquiryStatus,
          type: i.type as InquiryType,
          name: i.name as string,
          email: i.email as string,
          phone: i.phone as string,
          projectType: i.project_type as string | undefined,
          budget: i.budget as string | undefined,
          submittedAt: i.createdAt as string,
        })),
      );
      setTotal(data.total || 0);
    } catch {
      // handled by interceptor
    } finally {
      setLoading(false);
    }
  }

  const filtered = useMemo(() => {
    let out = [...inquiries];
    if (status !== "All") out = out.filter((i) => i.status === status);
    if (type !== "All") out = out.filter((i) => i.type === type);
    if (q.trim()) {
      const s = q.toLowerCase();
      out = out.filter((i) => i.name.toLowerCase().includes(s) || i.email.toLowerCase().includes(s));
    }
    out.sort((a, b) => {
      const t = new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime();
      return sort === "newest" ? -t : t;
    });
    return out;
  }, [inquiries, status, type, sort, q]);

  const newCount = inquiries.filter((i) => i.status === "New").length;

  if (loading) {
    return (
    <AdminLayout newCount={newCount}>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl md:text-3xl font-bold">Inquiries</h1>
            {newCount > 0 && <span className="inline-flex items-center gap-1.5 bg-amber-brand text-ink text-xs font-bold px-2 py-0.5 rounded-full">{newCount} new</span>}
          </div>
          <p className="text-sm text-muted-foreground mt-0.5">Showing {filtered.length} of {total} total</p>
        </div>
      </div>

      <div className="bg-background border border-border rounded-md p-4 mb-4 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name or email" className="w-full h-10 pl-10 pr-3 border border-input rounded-sm bg-background text-sm focus:outline-none focus:ring-2 focus:ring-amber-brand" />
        </div>
        <div className="flex flex-wrap gap-4 items-start">
          <FilterGroup label="Status">
            {statusFilters.map((f) => (<Chip key={f} active={status === f} onClick={() => setStatus(f)}>{f}</Chip>))}
          </FilterGroup>
          <FilterGroup label="Type">
            {typeFilters.map((f) => (<Chip key={f} active={type === f} onClick={() => setType(f)}>{f}</Chip>))}
          </FilterGroup>
          <FilterGroup label="Sort">
            <select value={sort} onChange={(e) => setSort(e.target.value as "newest" | "oldest")} className="h-8 border border-input rounded-sm bg-background px-2 text-xs font-medium">
              <option value="newest">Newest first</option><option value="oldest">Oldest first</option>
            </select>
          </FilterGroup>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-background border border-border rounded-md p-12 text-center">
          <Inbox className="h-10 w-10 mx-auto text-muted-foreground" />
          <h3 className="mt-4 font-display font-bold text-lg">No inquiries match your filters</h3>
          <p className="mt-1 text-sm text-muted-foreground">Try clearing your search or resetting the status filter.</p>
        </div>
      ) : (
        <>
          <div className="hidden md:block bg-background border border-border rounded-md overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-secondary">
                <tr className="text-left text-xs uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Name</th>
                  <th className="px-4 py-3 font-semibold">Contact</th>
                  <th className="px-4 py-3 font-semibold">Project</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                  <th className="px-4 py-3 font-semibold sr-only">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((i) => (
                  <tr key={i.id} className="border-t border-border hover:bg-secondary/50">
                    <td className="px-4 py-3"><StatusBadge status={i.status} /></td>
                    <td className="px-4 py-3"><TypeBadge type={i.type} /></td>
                    <td className="px-4 py-3 font-semibold">{i.name}</td>
                    <td className="px-4 py-3 text-muted-foreground"><div>{i.email}</div><div className="text-xs">{i.phone}</div></td>
                    <td className="px-4 py-3 text-muted-foreground">{i.projectType || "—"}</td>
                    <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{fmtDate(i.submittedAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <Link to={`/admin/inquiries/${i.id}`} className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-border rounded-sm text-xs font-semibold hover:bg-ink hover:text-white hover:border-ink transition">
                        <Eye className="h-3.5 w-3.5" /> View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="md:hidden space-y-3">
            {filtered.map((i) => (
              <Link key={i.id} to={`/admin/inquiries/${i.id}`} className="block bg-background border border-border rounded-md p-4">
                <div className="flex items-center gap-2 mb-2"><StatusBadge status={i.status} /><TypeBadge type={i.type} /></div>
                <div className="font-semibold">{i.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{i.email}</div>
                {i.projectType && <div className="text-xs mt-1">{i.projectType} · {i.budget}</div>}
                <div className="text-xs text-muted-foreground mt-2">{fmtDate(i.submittedAt)}</div>
              </Link>
            ))}
          </div>
        </>
      )}
    </AdminLayout>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-1.5">{label}</div>
      <div className="flex flex-wrap gap-1.5">{children}</div>
    </div>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`px-2.5 h-8 rounded-sm text-xs font-semibold transition ${active ? "bg-ink text-white" : "bg-secondary text-foreground hover:bg-muted"}`}>{children}</button>
  );
}
