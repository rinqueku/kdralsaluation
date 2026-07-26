import { Link } from "react-router-dom";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { ArrowUpRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import renoBefore from "@/assets/reno-before.jpg";
import renoAfter from "@/assets/reno-after.jpg";

type ProjectCategory = "Residential" | "Commercial" | "Renovation";

const projects = [
  { id: "bukit-tunku-residence", title: "Bukit Tunku Private Residence", category: "Residential" as ProjectCategory, location: "Kuala Lumpur", year: "2025" },
  { id: "damansara-corporate-tower", title: "Damansara Corporate Tower", category: "Commercial" as ProjectCategory, location: "Petaling Jaya", year: "2024" },
  { id: "seri-hartamas-kitchen", title: "Seri Hartamas Kitchen Transformation", category: "Renovation" as ProjectCategory, location: "Kuala Lumpur", year: "2025", before: renoBefore, after: renoAfter },
  { id: "shah-alam-warehouse", title: "Shah Alam Distribution Facility", category: "Commercial" as ProjectCategory, location: "Shah Alam", year: "2023" },
  { id: "tropicana-townhouses", title: "Tropicana Townhouse Cluster", category: "Residential" as ProjectCategory, location: "Petaling Jaya", year: "2024" },
  { id: "mont-kiara-condo-reno", title: "Mont Kiara Condo Full Renovation", category: "Renovation" as ProjectCategory, location: "Kuala Lumpur", year: "2024", before: renoBefore, after: renoAfter },
];

const filters: (ProjectCategory | "All")[] = ["All", "Residential", "Commercial", "Renovation"];

export function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">Portfolio</p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">340+ projects. Filter by what you're building.</h1>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button key={f} onClick={() => setFilter(f)} className={`px-4 py-2 text-sm font-semibold rounded-sm transition ${filter === f ? "bg-ink text-white" : "bg-secondary text-foreground hover:bg-muted"}`}>{f}</button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <Link key={p.id} to={`/projects/${p.id}`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                  <div className="h-full w-full bg-ink-soft grid place-items-center text-white/30 text-sm">{p.title}</div>
                  <span className="absolute top-3 left-3 bg-background/95 backdrop-blur text-xs font-semibold px-2.5 py-1 rounded-sm">{p.category}</span>
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">{p.location} · {p.year}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 mt-1 text-muted-foreground group-hover:text-amber-brand transition shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
