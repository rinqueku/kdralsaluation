import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { testimonials } from "@/lib/mock-data";
import { Play, Quote, Star } from "lucide-react";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Client Testimonials — KDRALSALUATION SDN BHD" },
      {
        name: "description",
        content:
          "What our clients say — homeowners, developers, and operations directors from projects across Kuala Lumpur and Selangor.",
      },
      { property: "og:title", content: "Client Testimonials" },
      {
        property: "og:description",
        content:
          "Real feedback from residential and commercial clients we've delivered for.",
      },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const featured = testimonials.find((t) => t.featuredVideo);
  const rest = testimonials.filter((t) => !t.featuredVideo);

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-20 pb-16 md:pt-28 md:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
            Testimonials
          </p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            The clients who came back — <span className="text-amber-brand">and sent us their friends.</span>
          </h1>
        </div>
      </section>

      {/* Video feature */}
      {featured && (
        <section className="py-14 md:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="relative rounded-lg overflow-hidden bg-ink aspect-video grid place-items-center">
              <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink-soft to-ink" />
              <button
                type="button"
                className="relative z-10 flex flex-col items-center gap-4 text-white group"
              >
                <span className="h-20 w-20 grid place-items-center rounded-full bg-amber-brand text-ink group-hover:scale-110 transition">
                  <Play className="h-7 w-7 ml-1" />
                </span>
                <span className="text-sm font-semibold tracking-wide">
                  Video testimonial · {featured.name}
                </span>
              </button>
              <div className="absolute bottom-0 inset-x-0 p-6 md:p-10 z-10">
                <p className="text-white/90 text-lg md:text-xl max-w-3xl italic">
                  "{featured.quote}"
                </p>
                <div className="mt-4 text-sm text-white/60">
                  {featured.name} · {featured.role}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="pb-20 md:pb-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((t) => (
            <figure
              key={t.name}
              className="border border-border rounded-md p-7 bg-background flex flex-col"
            >
              <Quote className="h-6 w-6 text-amber-brand" />
              <blockquote className="mt-4 flex-1 text-foreground leading-relaxed">
                {t.quote}
              </blockquote>
              <div className="mt-5 flex gap-0.5 text-amber-brand">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4 pt-4 border-t border-border">
                <div className="font-semibold text-sm">{t.name}</div>
                <div className="text-xs text-muted-foreground mt-0.5">
                  {t.role}
                </div>
                <div className="text-xs mt-2 inline-block bg-secondary px-2 py-0.5 rounded-sm">
                  {t.projectType}
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white">
            Want to be our next testimonial?
          </h2>
          <div className="mt-6 flex justify-center">
            <CTAButton to="/contact">Start a project</CTAButton>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
