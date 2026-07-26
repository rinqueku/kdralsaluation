import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { CTAButton } from "@/components/site/CTAButton";
import { Award, Play } from "lucide-react";
import team from "@/assets/team.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — KDRALSALUATION SDN BHD" },
      {
        name: "description",
        content:
          "22 years, three generations of trade knowledge, and a team of 60 in-house professionals. Meet the people behind KDRALSALUATION.",
      },
      { property: "og:title", content: "About KDRALSALUATION SDN BHD" },
      {
        property: "og:description",
        content:
          "Founded in 2003. CIDB G7 licensed. 60 in-house professionals delivering construction and renovation across Malaysia.",
      },
    ],
  }),
  component: AboutPage,
});

const values = [
  {
    title: "Own the outcome.",
    body: "We don't blame the sub. If it's on our site, it's on us — cost, schedule, and quality.",
  },
  {
    title: "Say the hard thing early.",
    body: "Budget mismatch, buildability issues, schedule risk — we surface them before you commit, not after.",
  },
  {
    title: "Site is sacred.",
    body: "Clean, safe, orderly. A messy site is a leading indicator of a project that will end badly.",
  },
  {
    title: "Fix it before handover.",
    body: "Punch lists are closed before you get the keys, not six months after.",
  },
];

const teamMembers = [
  { name: "Dato' Ahmad Salihin", role: "Founder & Managing Director" },
  { name: "Ir. Chen Wei Ming", role: "Head of Engineering (P.E.)" },
  { name: "Nurul Farahin", role: "Head of Project Delivery" },
  { name: "Rajesh Selvam", role: "Site Operations Director" },
  { name: "Lim Kok Wai", role: "Head of Estimating" },
  { name: "Aisha Rahman", role: "Head of Safety & Quality" },
];

const credentials = [
  "CIDB Grade G7 (Unlimited project value)",
  "ISO 9001:2015 Quality Management",
  "OSH-MS 1722 Occupational Safety Certified",
  "GBI Accredited Facilitator (Green Building Index)",
  "Public Liability Insurance up to RM 20M",
  "SPAN & Bomba registered installer",
];

function AboutPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-ink text-white pt-20 pb-24 md:pt-28 md:pb-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
            About KDRALSALUATION
          </p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            22 years of building things that last{" "}
            <span className="text-amber-brand">longer than the contract.</span>
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          <div>
            <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
              Our story
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-bold leading-tight">
              Founded on a site. Still run from one.
            </h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                KDRALSALUATION SDN BHD was founded in 2003 by Dato' Ahmad
                Salihin — a working-site foreman who left a larger firm because
                his crew kept being sent to fix work another sub had done wrong.
                He started with six people, one lorry, and one commitment: the
                crew that quotes the job is the crew that builds it.
              </p>
              <p>
                Twenty-two years later, we are 60 people strong. We hold CIDB
                Grade G7, the highest classification in Malaysia. We've
                delivered 340+ projects — private homes, corporate towers,
                warehouses, and renovations you can still visit today.
              </p>
              <p>
                But the rule hasn't changed. The crew that quotes the job is
                still the crew that builds it. That's the whole business.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-md bg-ink">
              <img
                src={team}
                alt="KDRALSALUATION SDN BHD team"
                width={1200}
                height={800}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <button
              type="button"
              className="absolute -bottom-6 -left-6 hidden md:flex items-center gap-3 bg-amber-brand text-ink px-5 py-4 rounded-sm shadow-xl font-semibold text-sm"
            >
              <span className="h-9 w-9 grid place-items-center rounded-full bg-ink text-amber-brand">
                <Play className="h-4 w-4 ml-0.5" />
              </span>
              Watch: 2-min company intro
            </button>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
              Values
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">
              Four rules we don't compromise on.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="bg-background border border-border rounded-md p-8 flex gap-6"
              >
                <div className="font-display text-3xl font-bold text-amber-brand shrink-0">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="font-display font-bold text-xl">{v.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed">
                    {v.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
              Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold leading-tight">
              The people running your job.
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {teamMembers.map((m) => (
              <div
                key={m.name}
                className="border border-border rounded-md overflow-hidden bg-background"
              >
                <div className="aspect-square bg-ink-soft grid place-items-center">
                  <div className="font-display text-5xl font-bold text-amber-brand/40">
                    {m.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                  </div>
                </div>
                <div className="p-4">
                  <div className="font-semibold text-sm">{m.name}</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    {m.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="bg-ink text-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
              Licenses & insurance
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-5xl font-bold text-white leading-tight">
              Everything paperwork-checked, before we mobilise.
            </h2>
            <div className="mt-8">
              <CTAButton to="/contact">Request our compliance pack</CTAButton>
            </div>
          </div>
          <ul className="space-y-3">
            {credentials.map((c) => (
              <li
                key={c}
                className="flex items-start gap-3 border-b border-ink-line pb-3"
              >
                <Award className="h-5 w-5 mt-0.5 text-amber-brand shrink-0" />
                <span className="text-white/85">{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteLayout>
  );
}
