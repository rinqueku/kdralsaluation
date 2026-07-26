import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Phone, Mail, MapPin, Clock, Upload, CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Get a Quote — KDRALSALUATION SDN BHD" },
      {
        name: "description",
        content:
          "Get a fixed-price quote in 5 working days. Call, email, or fill out our quote form with your project scope.",
      },
      { property: "og:title", content: "Contact KDRALSALUATION" },
      {
        property: "og:description",
        content:
          "Send us your project scope and get a fixed-price quote within 5 working days.",
      },
    ],
  }),
  component: ContactPage,
});

type Mode = "contact" | "quote";

function ContactPage() {
  const [mode, setMode] = useState<Mode>("quote");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <SiteLayout>
      <section className="bg-ink text-white pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="text-xs tracking-widest uppercase text-amber-brand font-semibold">
            Contact
          </p>
          <h1 className="mt-4 font-display text-4xl md:text-6xl font-bold text-white max-w-4xl leading-tight">
            Send us your scope. Get a fixed-price quote in{" "}
            <span className="text-amber-brand">5 working days.</span>
          </h1>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid lg:grid-cols-[1.4fr_1fr] gap-12">
          {/* Form */}
          <div>
            <div className="inline-flex p-1 bg-secondary rounded-sm mb-8">
              <button
                onClick={() => {
                  setMode("quote");
                  setSubmitted(false);
                }}
                className={`px-5 py-2 text-sm font-semibold rounded-sm transition ${
                  mode === "quote" ? "bg-ink text-white" : "text-foreground"
                }`}
              >
                Request a quote
              </button>
              <button
                onClick={() => {
                  setMode("contact");
                  setSubmitted(false);
                }}
                className={`px-5 py-2 text-sm font-semibold rounded-sm transition ${
                  mode === "contact" ? "bg-ink text-white" : "text-foreground"
                }`}
              >
                General contact
              </button>
            </div>

            {submitted ? (
              <div className="border border-border rounded-md p-10 text-center bg-secondary">
                <CheckCircle2 className="h-10 w-10 text-amber-brand mx-auto" />
                <h2 className="mt-4 font-display text-2xl font-bold">Message sent.</h2>
                <p className="mt-2 text-muted-foreground">
                  We'll be in touch within one working day. For urgent matters
                  call +60 3-1234 5678.
                </p>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Full name" name="name" required touched={touched} setTouched={setTouched} />
                  <Field label="Email" name="email" type="email" required touched={touched} setTouched={setTouched} />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Phone" name="phone" type="tel" required touched={touched} setTouched={setTouched} />
                  {mode === "quote" && (
                    <Field label="Project location" name="location" placeholder="City / area" touched={touched} setTouched={setTouched} />
                  )}
                </div>

                {mode === "quote" && (
                  <>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Project type</label>
                        <select
                          name="projectType"
                          className="w-full h-11 border border-input rounded-sm bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-brand"
                          defaultValue=""
                        >
                          <option value="" disabled>Select project type</option>
                          <option>Residential Construction</option>
                          <option>Commercial Construction</option>
                          <option>Renovation</option>
                          <option>Roofing & Waterproofing</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-1.5">Budget range</label>
                        <select
                          name="budget"
                          className="w-full h-11 border border-input rounded-sm bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-brand"
                          defaultValue=""
                        >
                          <option value="" disabled>Select budget</option>
                          <option>Under RM 100k</option>
                          <option>RM 100k – RM 300k</option>
                          <option>RM 300k – RM 1M</option>
                          <option>RM 1M – RM 5M</option>
                          <option>RM 5M+</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    {mode === "quote" ? "Project description" : "Message"}
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    required
                    onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                    placeholder={
                      mode === "quote"
                        ? "Tell us about the scope, site, timeline, and anything unusual we should know."
                        : "How can we help?"
                    }
                    className="w-full border border-input rounded-sm bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-brand invalid:border-destructive"
                  />
                </div>

                {mode === "quote" && (
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Attach photo / floor plan (optional)</label>
                    <label className="flex items-center gap-3 border border-dashed border-input rounded-sm px-4 py-4 text-sm text-muted-foreground cursor-pointer hover:border-amber-brand transition">
                      <Upload className="h-4 w-4" />
                      <span>Click to upload — JPG, PNG or PDF, max 10MB</span>
                      <input type="file" className="hidden" accept="image/*,application/pdf" />
                    </label>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3 items-start">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center bg-amber-brand text-[color:var(--amber-foreground)] px-6 py-3 rounded-sm text-sm font-semibold hover:brightness-95 transition"
                  >
                    {mode === "quote" ? "Send quote request" : "Send message"}
                  </button>
                  <p className="text-xs text-muted-foreground">
                    We reply within 1 working day. Quotes returned within 5 working days.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Info */}
          <aside className="space-y-6">
            <div className="border border-border rounded-md p-6 bg-secondary">
              <h3 className="font-display font-bold text-lg">Talk to us directly</h3>
              <ul className="mt-4 space-y-4 text-sm">
                <li className="flex gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-amber-brand" />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Phone</div>
                    <a href="tel:+60312345678" className="font-semibold hover:text-amber-brand">+60 3-1234 5678</a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-amber-brand" />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Email</div>
                    <a href="mailto:hello@kdralsaluation.com" className="font-semibold hover:text-amber-brand">hello@kdralsaluation.com</a>
                  </div>
                </li>
                <li className="flex gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-amber-brand" />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Office</div>
                    <div className="font-semibold">No. 12, Jalan Industri<br />46200 Petaling Jaya, Selangor</div>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-amber-brand" />
                  <div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wide">Hours</div>
                    <div className="font-semibold">Mon–Fri 9:00–18:00<br />Sat 9:00–13:00</div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="aspect-[4/3] rounded-md overflow-hidden border border-border bg-ink-soft relative grid place-items-center text-white/60 text-sm">
              <div className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 12px, rgba(255,255,255,0.1) 12px, rgba(255,255,255,0.1) 13px)`,
                }} />
              <div className="relative text-center">
                <MapPin className="h-8 w-8 text-amber-brand mx-auto" />
                <div className="mt-2 font-semibold text-white">Map placeholder</div>
                <div className="text-xs text-white/50">Petaling Jaya, Selangor</div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </SiteLayout>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  touched,
  setTouched,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  touched: Record<string, boolean>;
  setTouched: (fn: (t: Record<string, boolean>) => Record<string, boolean>) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium mb-1.5">
        {label} {required && <span className="text-amber-brand">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        onBlur={() => setTouched((t) => ({ ...t, [name]: true }))}
        className={`w-full h-11 border rounded-sm bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-amber-brand ${
          touched[name] ? "invalid:border-destructive" : "border-input"
        }`}
      />
    </div>
  );
}
