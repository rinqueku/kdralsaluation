import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, MapPin, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-14 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo variant="light" />
          <p className="mt-4 text-sm text-white/60 max-w-xs">
            Building trust — one project at a time. Licensed, insured, and grounded in over
            two decades of on-site expertise.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Facebook" className="h-9 w-9 grid place-items-center rounded-sm border border-ink-line hover:bg-amber-brand hover:text-ink transition">
              <Facebook className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Instagram" className="h-9 w-9 grid place-items-center rounded-sm border border-ink-line hover:bg-amber-brand hover:text-ink transition">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="h-9 w-9 grid place-items-center rounded-sm border border-ink-line hover:bg-amber-brand hover:text-ink transition">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wide">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-amber-brand">About us</Link></li>
            <li><Link to="/services" className="hover:text-amber-brand">Services</Link></li>
            <li><Link to="/projects" className="hover:text-amber-brand">Projects</Link></li>
            <li><Link to="/testimonials" className="hover:text-amber-brand">Testimonials</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wide">Services</h4>
          <ul className="space-y-2 text-sm">
            <li>Residential Construction</li>
            <li>Commercial Construction</li>
            <li>Renovation & Remodeling</li>
            <li>Roofing & Waterproofing</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white text-sm font-semibold mb-4 tracking-wide">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber-brand" /> No. 12, Jalan Industri, Petaling Jaya, Selangor</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 shrink-0 mt-0.5 text-amber-brand" /> +60 3-1234 5678</li>
            <li className="flex gap-2"><Mail className="h-4 w-4 shrink-0 mt-0.5 text-amber-brand" /> hello@kdralsaluation.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ink-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row justify-between gap-2 text-xs text-white/50">
          <p>© {new Date().getFullYear()} KDRALSALUATION SDN BHD (Reg. 200301XXXXXX). All rights reserved.</p>
          <p>Licensed CIDB G7 · Fully Insured</p>
        </div>
      </div>
    </footer>
  );
}
