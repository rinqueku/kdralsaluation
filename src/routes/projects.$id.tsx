import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import { CTAButton } from "@/components/site/CTAButton";
import { findInquiry as _unused, findInquiry } from "@/lib/mock-data"; // eslint-disable-line
import { projects } from "@/lib/mock-data";
import { ArrowLeft, MapPin, Calendar, Ruler } from "lucide-react";

export const Route = createFileRoute("/projects/$id")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.id);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    if (!loaderData)
      return { meta: [{ title: "Project not found" }, { name: "robots", content: "noindex" }] };
    const { project } = loaderData;
    return {
      meta: [
        { title: `${project.title} — KDRALSALUATION` },
        { name: "description", content: project.result },
        { property: "og:title", content: project.title },
        { property: "og:description", content: project.result },
      ],
    };
  },
  component: ProjectDetail,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Project not found</h1>
        <p className="mt-2 text-muted-foreground">This case study may have been moved.</p>
        <div className="mt-6"><CTAButton to="/projects">Back to projects</CTAButton></div>
      </div>
    </SiteLayout>
  ),
});

function ProjectDetail() {
  const { project } = Route.useLoaderData();
  void _unused;

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-amber-brand mb-8"
          >
            <ArrowLeft className="h-4 w-4" /> Back to projects
          </Link>
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
            {project.category}
          </p>
          <h1 className="mt-3 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            {project.title}
          </h1>
          <div className="mt-8 flex flex-wrap gap-6 text-sm text-white/70">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-amber-brand" /> {project.location}</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4 text-amber-brand" /> {project.year}</span>
            <span className="flex items-center gap-2"><Ruler className="h-4 w-4 text-amber-brand" /> {project.timeline}</span>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          {project.before && project.after ? (
            <BeforeAfter
              before={project.before}
              after={project.after}
              className="aspect-[16/10] w-full"
            />
          ) : (
            <div className="aspect-[16/10] rounded-md overflow-hidden">
              <img
                src={project.cover}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          )}

          <div className="mt-12 grid md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-8">
              <Block title="Scope">{project.scope}</Block>
              <Block title="Challenge">{project.challenge}</Block>
              <Block title="Result">{project.result}</Block>
            </div>
            <aside className="border border-border rounded-md p-6 h-fit md:sticky md:top-24 space-y-4 bg-secondary">
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Category</div>
                <div className="mt-1 font-semibold">{project.category}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Timeline</div>
                <div className="mt-1 font-semibold">{project.timeline}</div>
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Location</div>
                <div className="mt-1 font-semibold">{project.location}</div>
              </div>
              <div className="pt-2">
                <CTAButton to="/contact">Start a similar project</CTAButton>
              </div>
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
