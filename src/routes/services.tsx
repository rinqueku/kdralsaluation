import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { services } from "@/lib/mock-data";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Construction, Renovation, Roofing | KDRALSALUATION" },
      {
        name: "description",
        content:
          "Residential and commercial construction, renovation and roofing services — self-performed and delivered under one contract.",
      },
      { property: "og:title", content: "Our Services — KDRALSALUATION" },
      {
        property: "og:description",
        content:
          "Four disciplines, one contract: residential, commercial, renovation, and roofing.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
            Services
          </p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            Four disciplines. One accountable contract.
          </h1>
          <p className="mt-6 text-white/70 max-w-2xl">
            We self-perform every scope below with our own in-house crews. That
            means one point of accountability, tighter schedules, and no
            finger-pointing when something on site doesn't go to plan.
          </p>
        </div>
      </section>

      {services.map((s, i) => (
        <section
          key={s.slug}
          className={`py-16 md:py-24 ${i % 2 === 1 ? "bg-secondary" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="aspect-[5/4] overflow-hidden rounded-md">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
                0{i + 1} / {String(services.length).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">
                {s.title}
              </h2>
              <p className="mt-3 text-lg text-muted-foreground italic">
                {s.tagline}
              </p>
              <p className="mt-5 text-muted-foreground leading-relaxed">
                {s.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {s.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 text-sm">
                    <CheckCircle2 className="h-5 w-5 text-amber-brand shrink-0 mt-0.5" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <CTAButton to="/contact">Request a quote for {s.title.split(" ")[0]}</CTAButton>
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-ink text-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">
            Don't see your scope?
          </h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">
            We take on structural, M&E, and fit-out work in any combination. Send
            us the brief and we'll tell you within 48 hours whether we're the
            right fit.
          </p>
          <div className="mt-8 flex justify-center">
            <CTAButton to="/contact">Talk to us</CTAButton>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
