import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { projects, type ProjectCategory } from "@/lib/mock-data";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Project Gallery — KDRALSALUATION SDN BHD" },
      {
        name: "description",
        content:
          "Browse residential, commercial and renovation projects delivered by KDRALSALUATION. Filter by category and see before/after comparisons.",
      },
      { property: "og:title", content: "Project Gallery — KDRALSALUATION" },
      {
        property: "og:description",
        content:
          "Residential, commercial, and renovation projects with before/after case studies.",
      },
    ],
  }),
  component: ProjectsPage,
});

const filters: (ProjectCategory | "All")[] = [
  "All",
  "Residential",
  "Commercial",
  "Renovation",
];

function ProjectsPage() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
            Portfolio
          </p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            340+ projects. Filter by what you're building.
          </h1>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-2 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 text-sm font-semibold rounded-sm transition ${
                  filter === f
                    ? "bg-ink text-white"
                    : "bg-secondary text-foreground hover:bg-muted"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((p) => (
              <Link
                key={p.id}
                to="/projects/$id"
                params={{ id: p.id }}
                className="group block"
              >
                {p.before && p.after ? (
                  <BeforeAfter
                    before={p.before}
                    after={p.after}
                    className="aspect-[4/3] w-full"
                  />
                ) : (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-muted">
                    <img
                      src={p.cover}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <span className="absolute top-3 left-3 bg-background/95 backdrop-blur text-xs font-semibold px-2.5 py-1 rounded-sm">
                      {p.category}
                    </span>
                  </div>
                )}
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-bold text-lg">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {p.location} · {p.year}
                    </p>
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
