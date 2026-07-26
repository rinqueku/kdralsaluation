import { NavLink, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Projects" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? "bg-background/95 backdrop-blur border-b border-border"
          : "bg-background/70 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 py-3">
        <Logo />

        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-foreground font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href="tel:+60312345678"
            className="flex items-center gap-1.5 text-sm font-medium text-foreground"
          >
            <Phone className="h-4 w-4 text-amber-brand" />
            +60 3-1234 5678
          </a>
          <Link
            to="/contact"
            className="inline-flex items-center bg-amber-brand hover:brightness-95 px-4 py-2 rounded-sm text-sm font-semibold transition"
          >
            Get a Free Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-border"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="flex flex-col p-4 gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `px-3 py-3 text-base font-medium rounded-sm ${
                    isActive
                      ? "bg-muted text-foreground"
                      : "hover:bg-muted"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="tel:+60312345678"
              className="mt-2 flex items-center gap-2 px-3 py-3 text-base font-medium border-t border-border pt-4"
            >
              <Phone className="h-4 w-4 text-amber-brand" />
              +60 3-1234 5678
            </a>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-2 text-center bg-amber-brand px-4 py-3 rounded-sm text-sm font-semibold"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
