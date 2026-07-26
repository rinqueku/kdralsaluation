import { Link, useNavigate, useLocation } from "react-router-dom";
import { LayoutDashboard, Settings, LogOut, Bell } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "@/components/site/Logo";

export function AdminLayout({ children, newCount = 0 }: { children: ReactNode; newCount?: number }) {
  const navigate = useNavigate();
  const pathname = useLocation().pathname;

  const navItems = [
    { to: "/admin/dashboard" as const, label: "Inquiries", icon: LayoutDashboard, badge: newCount },
    { to: "/admin/dashboard" as const, label: "Settings", icon: Settings, disabled: true },
  ];

  return (
    <div className="min-h-screen flex bg-secondary">
      {/* Sidebar (desktop) */}
      <aside className="hidden lg:flex w-64 bg-ink text-white flex-col shrink-0">
        <div className="p-5 border-b border-ink-line">
          <Logo variant="light" />
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const active = !item.disabled && pathname.startsWith(item.to);
            if (item.disabled) {
              return (
                <span key={item.label} className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-sm text-sm text-white/30 cursor-not-allowed">
                  <span className="flex items-center gap-3">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </span>
                </span>
              );
            }
            return (
              <Link
                key={item.label}
                to={item.to}
                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-sm text-sm transition ${
                  active
                    ? "bg-amber-brand text-ink font-semibold"
                    : "text-white/70 hover:bg-ink-soft hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge ? (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${active ? "bg-ink text-amber-brand" : "bg-amber-brand text-ink"}`}>
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-ink-line">
          <button
                onClick={() => navigate("/admin/login")}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-white/70 hover:bg-ink-soft hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-background border-b border-border">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
            <div className="lg:hidden">
              <Logo />
            </div>
            <div className="hidden lg:block" />
            <div className="flex items-center gap-3">
              <button className="relative h-9 w-9 grid place-items-center rounded-sm hover:bg-muted">
                <Bell className="h-4 w-4" />
                {newCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-brand" />
                )}
              </button>
              <div className="flex items-center gap-2.5 pl-3 border-l border-border">
                <div className="h-8 w-8 rounded-full bg-ink text-amber-brand grid place-items-center text-xs font-bold">
                  AS
                </div>
                <div className="hidden sm:block leading-tight">
                  <div className="text-sm font-semibold">Ahmad Salihin</div>
                  <div className="text-xs text-muted-foreground">Admin</div>
                </div>
              </div>
              <button
            onClick={() => navigate("/admin/login")}
                className="lg:hidden h-9 w-9 grid place-items-center rounded-sm hover:bg-muted"
                aria-label="Log out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
