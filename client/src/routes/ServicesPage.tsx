import { SiteLayout } from "@/components/site/SiteLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { CheckCircle2 } from "lucide-react";
import hero from "@/assets/hero.jpg";

const services = [
  {
    slug: "residential", title: "Residential Construction",
    tagline: "Custom homes, built to last generations.",
    description: "From bungalows to gated cluster homes, we self-perform structural, M&E, and fit-out.",
    capabilities: ["New-build bungalows & semi-Ds", "Multi-unit residential clusters", "Structural + M&E + fit-out under one contract", "GBI-ready design coordination"],
    image: "",
  },
  {
    slug: "commercial", title: "Commercial Construction",
    tagline: "Office, retail, and industrial done on schedule.",
    description: "Grade-A offices, retail centres, warehouses and factories. Certified for CIDB G7 works.",
    capabilities: ["Grade-A office towers up to 20 storeys", "Warehousing & light-industrial facilities", "Retail fit-out & interior packages", "Green Building Index (GBI) certified delivery"],
    image: "",
  },
  {
    slug: "renovation", title: "Renovation & Remodeling",
    tagline: "Live in your home. We handle everything else.",
    description: "Occupied-home renovations executed with strict dust, noise and access controls.",
    capabilities: ["Full-home gut renovations", "Kitchen & bathroom transformations", "Structural wall & layout changes", "Heritage & conservation work"],
    image: "",
  },
  {
    slug: "roofing", title: "Roofing & Waterproofing",
    tagline: "The line between a home and the weather.",
    description: "Metal, tile and flat-roof systems installed by trained roofers, backed by a 10-year workmanship warranty.",
    capabilities: ["Metal & concrete tile re-roofing", "Flat-roof & torch-on waterproofing", "Gutter & downpipe replacement", "10-year workmanship warranty"],
    image: "",
  },
];

export function ServicesPage() {
  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">Services</p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">Four disciplines. One accountable contract.</h1>
          <p className="mt-6 text-white/70 max-w-2xl">We self-perform every scope below with our own in-house crews.</p>
        </div>
      </section>

      {services.map((s, i) => (
        <section key={s.slug} className={`py-16 md:py-24 ${i % 2 === 1 ? "bg-secondary" : ""}`}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="aspect-[5/4] overflow-hidden rounded-md">
                <div className="h-full w-full bg-ink-soft grid place-items-center text-white/40 text-sm">{s.title}</div>
              </div>
            </div>
            <div>
              <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">0{i + 1} / {String(services.length).padStart(2, "0")}</p>
              <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">{s.title}</h2>
              <p className="mt-3 text-lg text-muted-foreground italic">{s.tagline}</p>
              <p className="mt-5 text-muted-foreground leading-relaxed">{s.description}</p>
              <ul className="mt-6 space-y-2.5">
                {s.capabilities.map((c) => (
                  <li key={c} className="flex gap-3 text-sm"><CheckCircle2 className="h-5 w-5 text-amber-brand shrink-0 mt-0.5" /><span>{c}</span></li>
                ))}
              </ul>
              <div className="mt-8"><CTAButton to="/contact">Request a quote for {s.title.split(" ")[0]}</CTAButton></div>
            </div>
          </div>
        </section>
      ))}

      <section className="bg-ink text-white py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">Don't see your scope?</h2>
          <p className="mt-4 text-white/70 max-w-xl mx-auto">We take on structural, M&E, and fit-out work in any combination.</p>
          <div className="mt-8 flex justify-center"><CTAButton to="/contact">Talk to us</CTAButton></div>
        </div>
      </section>
    </SiteLayout>
  );
}
