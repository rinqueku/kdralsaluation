import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { ArrowLeft, Mail, Phone, MapPin, Calendar, ImageIcon, Loader2 } from "lucide-react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { StatusBadge, TypeBadge } from "@/components/admin/Badges";
import { getInquiry, updateInquiryStatus, saveInquiryNotes } from "@/lib/api";

type InquiryStatus = "New" | "In Progress" | "Resolved" | "Archived";
type InquiryType = "Contact" | "Quote Request";

type InquiryData = {
  id: string;
  status: InquiryStatus;
  type: InquiryType;
  name: string;
  email: string;
  phone: string;
  location?: string;
  project_type?: string;
  budget?: string;
  message: string;
  has_photo?: boolean;
  notes?: string;
  createdAt: string;
};

const statuses: InquiryStatus[] = ["New", "In Progress", "Resolved", "Archived"];

export function AdminInquiryDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [inquiry, setInquiry] = useState<InquiryData | null>(null);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState<InquiryStatus>("New");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    loadInquiry();
  }, [id]);

  async function loadInquiry() {
    try {
      const data = await getInquiry(id!);
      setInquiry(data);
      setStatus(data.status);
      setNotes(data.notes || "");
    } catch {
      setInquiry(null);
    } finally {
      setLoading(false);
    }
  }

  async function handleStatusChange(newStatus: string) {
    setStatus(newStatus as InquiryStatus);
    try {
      await updateInquiryStatus(id!, newStatus);
    } catch {
      loadInquiry();
    }
  }

  async function handleSaveNotes() {
    setSaving(true);
    try {
      await saveInquiryNotes(id!, notes);
    } catch {
      // handled by interceptor
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </AdminLayout>
    );
  }

  if (!inquiry) {
    return (
      <AdminLayout>
        <div className="text-center py-20">
          <h1 className="font-display text-2xl font-bold">Inquiry not found</h1>
          <Link to="/admin/dashboard" className="mt-4 inline-block text-amber-brand underline">Back to inquiries</Link>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="max-w-5xl">
        <Link to="/admin/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-4">
          <ArrowLeft className="h-4 w-4" /> Back to inquiries
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <StatusBadge status={status} />
              <TypeBadge type={inquiry.type} />
              <span className="text-xs text-muted-foreground font-mono">{inquiry.id}</span>
            </div>
            <h1 className="font-display text-2xl md:text-3xl font-bold">{inquiry.name}</h1>
            <div className="text-sm text-muted-foreground mt-1 flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              Submitted {new Date(inquiry.createdAt).toLocaleString()}
            </div>
          </div>
          <label className="flex items-center gap-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-muted-foreground">Status</span>
            <select value={status} onChange={(e) => handleStatusChange(e.target.value)} className="h-10 px-3 border border-input rounded-sm bg-background text-sm font-semibold">
              {statuses.map((s) => (<option key={s} value={s}>{s}</option>))}
            </select>
          </label>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-6">
          <div className="space-y-6">
            <Card title="Message">
              <p className="text-foreground leading-relaxed whitespace-pre-wrap">{inquiry.message}</p>
            </Card>
            {inquiry.type === "Quote Request" && (
              <Card title="Project details">
                <dl className="grid sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                  <Field label="Project type" value={inquiry.project_type} />
                  <Field label="Budget range" value={inquiry.budget} />
                  <Field label="Location" value={inquiry.location} />
                  <Field label="Attachment" value={inquiry.has_photo ? <div className="mt-1 flex items-center gap-2 border border-dashed border-border rounded-sm p-3"><div className="h-14 w-14 bg-secondary rounded-sm grid place-items-center"><ImageIcon className="h-5 w-5 text-muted-foreground" /></div><div><div className="text-sm font-semibold">floor-plan.jpg</div><div className="text-xs text-muted-foreground">Uploaded with submission</div></div></div> : "No attachment"} />
                </dl>
              </Card>
            )}
            <Card title="Internal notes">
              <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes only visible to your team — call outcomes, next steps, quote references, etc." rows={4} className="w-full border border-input rounded-sm bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-brand" />
              <div className="mt-3 flex justify-end">
                <button onClick={handleSaveNotes} disabled={saving} className="px-4 py-2 bg-ink text-white rounded-sm text-sm font-semibold hover:bg-ink-soft disabled:opacity-50 flex items-center gap-2">
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  Save note
                </button>
              </div>
            </Card>
          </div>
          <aside className="space-y-4">
            <Card title="Contact">
              <ul className="space-y-3 text-sm">
                <li className="flex gap-2.5"><Mail className="h-4 w-4 mt-0.5 text-amber-brand shrink-0" /><a href={`mailto:${inquiry.email}`} className="hover:text-amber-brand break-all">{inquiry.email}</a></li>
                <li className="flex gap-2.5"><Phone className="h-4 w-4 mt-0.5 text-amber-brand shrink-0" /><a href={`tel:${inquiry.phone}`} className="hover:text-amber-brand">{inquiry.phone}</a></li>
                {inquiry.location && <li className="flex gap-2.5"><MapPin className="h-4 w-4 mt-0.5 text-amber-brand shrink-0" /><span>{inquiry.location}</span></li>}
              </ul>
            </Card>
            <Card title="Quick actions">
              <div className="space-y-2">
                <a href={`mailto:${inquiry.email}`} className="block text-center w-full bg-amber-brand text-ink font-semibold text-sm py-2.5 rounded-sm hover:brightness-95">Reply by email</a>
                <a href={`tel:${inquiry.phone}`} className="block text-center w-full border border-border font-semibold text-sm py-2.5 rounded-sm hover:bg-secondary">Call now</a>
              </div>
            </Card>
          </aside>
        </div>
      </div>
    </AdminLayout>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="bg-background border border-border rounded-md p-5">
      <h2 className="text-xs uppercase tracking-widest font-bold text-muted-foreground mb-3">{title}</h2>
      {children}
    </section>
  );
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground font-semibold">{label}</dt>
      <dd className="mt-1 text-sm font-medium">{value || "—"}</dd>
    </div>
  );
}
