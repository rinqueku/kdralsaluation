import { useParams, Link } from "react-router-dom";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { ArrowLeft, MapPin, Calendar, Ruler } from "lucide-react";

const projects = [
  {
    id: "bukit-tunku-residence", title: "Bukit Tunku Private Residence", category: "Residential",
    location: "Kuala Lumpur", year: "2025", timeline: "14 months",
    scope: "New-build 2-storey bungalow, 8,400 sqft, structural + M&E + fit-out",
    challenge: "Sloped hillside site with limited road access required custom retaining walls.",
    result: "Delivered on schedule with zero safety incidents across 42,000 man-hours.",
  },
  {
    id: "damansara-corporate-tower", title: "Damansara Corporate Tower", category: "Commercial",
    location: "Petaling Jaya", year: "2024", timeline: "26 months",
    scope: "12-storey Grade-A office tower, curtain wall facade, GBI-certified",
    challenge: "Aggressive completion window with an active adjacent site.",
    result: "Handed over one month ahead of schedule, achieved GBI Gold certification.",
  },
  {
    id: "seri-hartamas-kitchen", title: "Seri Hartamas Kitchen Transformation", category: "Renovation",
    location: "Kuala Lumpur", year: "2025", timeline: "8 weeks",
    scope: "Full kitchen tear-out and rebuild, marble island, integrated appliances",
    challenge: "Occupied home renovation with strict dust and noise controls.",
    result: "Delivered inside 8 weeks with owners remaining in residence throughout.",
  },
  {
    id: "shah-alam-warehouse", title: "Shah Alam Distribution Facility", category: "Commercial",
    location: "Shah Alam", year: "2023", timeline: "11 months",
    scope: "Steel-frame warehouse, 92,000 sqft, loading bays, ancillary office",
    challenge: "Soft-soil site required piling redesign midway.",
    result: "Value-engineered a shallower pile solution and recovered the schedule.",
  },
  {
    id: "tropicana-townhouses", title: "Tropicana Townhouse Cluster", category: "Residential",
    location: "Petaling Jaya", year: "2024", timeline: "20 months",
    scope: "18-unit gated townhouse cluster with shared amenity deck",
    challenge: "Standardizing quality across 18 units while allowing per-buyer interior variations.",
    result: "Delivered every unit within the same 2-week window, zero major defect callbacks.",
  },
  {
    id: "mont-kiara-condo-reno", title: "Mont Kiara Condo Full Renovation", category: "Renovation",
    location: "Kuala Lumpur", year: "2024", timeline: "14 weeks",
    scope: "Complete gut renovation, structural wall changes, new M&E throughout",
    challenge: "High-rise access with strict management corporation rules.",
    result: "Coordinated 6 trades within the building's approved windows.",
  },
];

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <SiteLayout>
        <div className="mx-auto max-w-3xl px-4 py-24 text-center">
          <h1 className="font-display text-3xl font-bold">Project not found</h1>
          <p className="mt-2 text-muted-foreground">This case study may have been moved.</p>
          <div className="mt-6"><CTAButton to="/projects">Back to projects</CTAButton></div>
        </div>
      </SiteLayout>
    );
  }

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-amber-brand mb-8">
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">{project.category}</p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">{project.title}</h1>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/70">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-amber-brand" /> {project.location}</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-amber-brand" /> {project.year}</span>
            <span className="flex items-center gap-2"><Ruler className="h-4 w-4 text-amber-brand" /> {project.timeline}</span>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="aspect-[16/10] rounded-md overflow-hidden bg-ink-soft grid place-items-center text-white/30">
            {project.title} — project image
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-8">
              <Block title="Scope">{project.scope}</Block>
              <Block title="Challenge">{project.challenge}</Block>
              <Block title="Result">{project.result}</Block>
            </div>
            <aside className="border border-border rounded-md p-6 h-fit md:sticky md:top-24 space-y-4 bg-secondary">
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Category</div><div className="mt-1 font-semibold">{project.category}</div></div>
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Timeline</div><div className="mt-1 font-semibold">{project.timeline}</div></div>
              <div><div className="text-xs uppercase tracking-widest text-muted-foreground">Location</div><div className="mt-1 font-semibold">{project.location}</div></div>
              <div className="pt-2"><CTAButton to="/contact">Start a similar project</CTAButton></div>
            </aside>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-widest text-amber-brand font-semibold">{title}</div>
      <p className="mt-2 text-lg leading-relaxed text-foreground">{children}</p>
    </div>
  );
}
