import { Link } from "react-router-dom";
import {
  Shield,
  HardHat,
  Award,
  Wrench,
  ArrowUpRight,
  Play,
  Star,
  CheckCircle2,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { BeforeAfter } from "@/components/site/BeforeAfter";
import hero from "@/assets/hero.jpg";
import renoBefore from "@/assets/reno-before.jpg";
import renoAfter from "@/assets/reno-after.jpg";

const projects = [
  {
    id: "bukit-tunku-residence",
    title: "Bukit Tunku Private Residence",
    category: "Residential",
    location: "Kuala Lumpur",
    year: "2025",
    cover: "",
  },
  {
    id: "damansara-corporate-tower",
    title: "Damansara Corporate Tower",
    category: "Commercial",
    location: "Petaling Jaya",
    year: "2024",
    cover: "",
  },
  {
    id: "seri-hartamas-kitchen",
    title: "Seri Hartamas Kitchen Transformation",
    category: "Renovation",
    location: "Kuala Lumpur",
    year: "2025",
    cover: renoAfter,
  },
];

const services = [
  { slug: "residential", title: "Residential Construction", tagline: "Custom homes, built to last generations.", image: "" },
  { slug: "commercial", title: "Commercial Construction", tagline: "Office, retail, and industrial done on schedule.", image: "" },
  { slug: "renovation", title: "Renovation & Remodeling", tagline: "Live in your home. We handle everything else.", image: renoAfter },
  { slug: "roofing", title: "Roofing & Waterproofing", tagline: "The line between a home and the weather.", image: "" },
];

const testimonials = [
  { name: "Ahmad Rizal", role: "Homeowner, Bukit Tunku", quote: "The team handled a difficult hillside site with a level of care I did not expect." },
  { name: "Wong Mei Ling", role: "Property Director, Damansara Holdings", quote: "Delivered our office tower one month ahead of schedule with GBI Gold on the first submission." },
  { name: "Priya Kumar", role: "Homeowner, Seri Hartamas", quote: "We lived through the renovation with two kids at home. Their dust control made it genuinely tolerable." },
];

const stats = [
  { value: "22+", label: "Years in business" },
  { value: "340+", label: "Projects delivered" },
  { value: "CIDB G7", label: "Licensed & insured" },
  { value: "GBI", label: "Green-certified" },
];

const valueProps = [
  { icon: HardHat, title: "Self-performed trades", body: "Structural, M&E, and fit-out delivered by our own crews — not sub-sub-contracted out." },
  { icon: Shield, title: "Zero-incident safety culture", body: "42,000+ man-hours on our last major project with zero recordable incidents." },
  { icon: Award, title: "CIDB G7 · GBI-certified", body: "Highest CIDB grade for unlimited project value." },
  { icon: Wrench, title: "Digital site management", body: "Every site runs on a shared project board — daily photos, RFIs, and progress logs." },
];

export function HomePage() {
  return (
    <SiteLayout>
      <section className="relative bg-ink text-white overflow-hidden">
        <div className="absolute inset-0">
          <img src={hero} alt="" width={1920} height={1280} className="h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/70 to-ink" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-3 py-1 text-xs tracking-widest uppercase text-white/70 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-brand" />
              Licensed CIDB G7 · Since 2003
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.02] tracking-tight text-white">
              Trusted Construction<br />&amp; Renovation in{" "}
              <span className="text-amber-brand">Kuala Lumpur</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-white/70 max-w-xl leading-relaxed">
              For 22 years, KDRALSALUATION SDN BHD has built homes, offices and renovations that outlast the contractor.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <CTAButton to="/contact">Get a Free Quote</CTAButton>
              <button type="button" className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white/90 hover:text-white group">
                <span className="h-10 w-10 grid place-items-center rounded-full border border-white/25 group-hover:bg-amber-brand group-hover:border-transparent group-hover:text-ink transition">
                  <Play className="h-4 w-4 ml-0.5" />
                </span>
                Watch our story <span className="text-white/40">· 2 min</span>
              </button>
            </div>
          </div>
          <div className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-4 border-t border-ink-line">
            {stats.map((s) => (
              <div key={s.label} className="border-b md:border-b-0 md:border-r last:border-r-0 border-ink-line py-6 pr-6">
                <div className="font-display text-3xl md:text-4xl font-bold text-white">{s.value}</div>
                <div className="mt-1 text-xs uppercase tracking-widest text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-end mb-14">
            <div>
              <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">Why KDRALSALUATION</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">We don't sub-sub-contract<br /> the work you paid us to do.</h2>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md md:justify-self-end">
              Most contractors quote you a fixed price and then hand the job to three layers below.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-lg overflow-hidden border border-border">
            {valueProps.map((v) => (
              <div key={v.title} className="bg-background p-7 flex flex-col gap-4 hover:bg-muted transition-colors">
                <div className="h-11 w-11 grid place-items-center rounded-sm bg-ink text-white">
                  <v.icon className="h-5 w-5 text-amber-brand" />
                </div>
                <h3 className="font-display font-bold text-lg">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink text-white py-20 md:py-28 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">Our services</p>
              <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white">Four disciplines. One contract.</h2>
            </div>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-amber-brand hover:underline">
              View all services <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Link to="/services" key={s.slug} className={`group relative overflow-hidden rounded-md border border-ink-line bg-ink-soft hover:border-amber-brand transition ${i === 1 ? "md:translate-y-6" : ""} ${i === 3 ? "lg:translate-y-6" : ""}`}>
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={s.image || hero} alt={s.title} loading="lazy" className="h-full w-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display font-bold text-lg text-white">{s.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{s.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">Recent work</p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">Featured projects.</h2>
          </div>
          <div className="grid gap-10 lg:grid-cols-3">
            {projects.map((p) => (
              <Link key={p.id} to={`/projects/${p.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-muted">
                  <img src={p.cover || hero} alt={p.title} loading="lazy" className="h-full w-full object-cover group-hover:scale-105 transition duration-700" />
                  <span className="absolute top-4 left-4 bg-background/95 backdrop-blur text-xs font-semibold px-2.5 py-1 rounded-sm">{p.category}</span>
                </div>
                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display font-bold text-xl">{p.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{p.location} · {p.year}</p>
                  </div>
                  <ArrowUpRight className="h-5 w-5 mt-1 shrink-0 text-muted-foreground group-hover:text-amber-brand transition" />
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-16 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-center bg-secondary rounded-lg p-6 md:p-10">
            <BeforeAfter before={renoBefore} after={renoAfter} className="aspect-[4/3] w-full" />
            <div>
              <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">Renovation spotlight</p>
              <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold">Seri Hartamas Kitchen Transformation</h3>
              <p className="mt-4 text-muted-foreground leading-relaxed">8-week gut renovation delivered while the owners lived on site.</p>
              <ul className="mt-6 space-y-2 text-sm">
                {["Full tear-out + marble island rebuild", "Integrated appliances & new M&E", "Owners in residence throughout"].map((x) => (
                  <li key={x} className="flex gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5 text-amber-brand shrink-0" />{x}</li>
                ))}
              </ul>
              <div className="mt-6"><CTAButton to="/projects" variant="outline">View all projects</CTAButton></div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <figure key={t.name} className="bg-background border border-border rounded-md p-7 flex flex-col">
                <div className="flex gap-0.5 text-amber-brand mb-4">
                  {[0, 1, 2, 3, 4].map((i) => (<Star key={i} className="h-4 w-4 fill-current" />))}
                </div>
                <blockquote className="text-foreground leading-relaxed flex-1">"{t.quote}"</blockquote>
                <figcaption className="mt-6 pt-5 border-t border-border">
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center"><CTAButton to="/testimonials" variant="outline">Read all testimonials</CTAButton></div>
        </div>
      </section>

      <section className="bg-ink text-white py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 text-center">
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white leading-tight">Have a project in mind?<br /><span className="text-amber-brand">Let's cost it out.</span></h2>
          <p className="mt-5 text-white/70 max-w-xl mx-auto">Send us the scope. Within 5 working days we'll come back with a fixed-price quote.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <CTAButton to="/contact">Get a Free Quote</CTAButton>
            <CTAButton to="/projects" variant="ghost-light" arrow={false}>See our work</CTAButton>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
