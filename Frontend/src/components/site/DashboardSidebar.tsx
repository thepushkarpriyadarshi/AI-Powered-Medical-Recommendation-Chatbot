import { Link, useRouterState } from "@tanstack/react-router";
import { useState } from "react";
import {
  Activity,
  LayoutDashboard,
  Stethoscope,
  UserRound,
  HeartPulse,
  LogOut,
  CalendarCheck,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  exact?: boolean;
};

const desktopItems: NavItem[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/symptoms", label: "Symptoms", icon: Stethoscope },
  { to: "/dashboard/doctors", label: "Doctors", icon: UserRound },
  { to: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
  { to: "/dashboard/tips", label: "Health Tips", icon: HeartPulse },
];

const mobileMainItems: NavItem[] = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { to: "/dashboard/doctors", label: "Doctors", icon: UserRound },
  { to: "/dashboard/appointments", label: "Appointments", icon: CalendarCheck },
];

const mobileMoreItems: NavItem[] = [
  { to: "/dashboard/symptoms", label: "Symptoms", icon: Stethoscope },
  { to: "/dashboard/tips", label: "Health Tips", icon: HeartPulse },
];

export function DashboardSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [moreOpen, setMoreOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <>
      <aside className="hidden md:flex flex-col w-64 shrink-0 border-r border-sidebar-border bg-sidebar h-screen sticky top-0">
        <Link
          to="/"
          className="flex items-center gap-2 font-semibold text-lg px-5 h-16 border-b border-sidebar-border"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] text-primary-foreground">
            <Activity className="h-4 w-4" />
          </span>
          MediAssist <span className="text-primary">AI</span>
        </Link>

        <nav className="flex-1 p-3 space-y-1">
          {desktopItems.map((it) => {
            const active = it.exact
              ? pathname === it.to
              : pathname.startsWith(it.to);

            return (
              <Link
                key={it.to}
                to={it.to as any}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition",
                  active
                    ? "bg-[image:var(--gradient-hero)] text-primary-foreground shadow-[var(--shadow-soft)]"
                    : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                )}
              >
                <it.icon className="h-4 w-4" />
                {it.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-sidebar-border">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      {moreOpen && (
        <div className="md:hidden fixed bottom-20 right-3 z-[80]  w-48 rounded-2xl border border-border bg-background shadow-2xl p-2">
          {mobileMoreItems.map((it) => {
            const active = pathname.startsWith(it.to);

            return (
              <Link
                key={it.to}
                to={it.to as any}
                onClick={() => setMoreOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl text-sm",
                  active
                    ? "bg-[image:var(--gradient-hero)] text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                )}
              >
                <it.icon className="h-4 w-4" />
                {it.label}
              </Link>
            );
          })}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-red-600 hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      )}

      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur border-t border-border px-2 py-2">
        <div className="grid grid-cols-4 gap-1">
          {mobileMainItems.map((it) => {
            const active = it.exact
              ? pathname === it.to
              : pathname.startsWith(it.to);

            return (
              <Link
                key={it.to}
                to={it.to as any}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] transition",
                  active
                    ? "bg-[image:var(--gradient-hero)] text-primary-foreground"
                    : "text-muted-foreground"
                )}
              >
                <it.icon className="h-4 w-4" />
                <span>{it.label}</span>
              </Link>
            );
          })}

          <button
            onClick={() => setMoreOpen((prev) => !prev)}
            className={cn(
              "flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] transition",
              moreOpen
                ? "bg-[image:var(--gradient-hero)] text-primary-foreground"
                : "text-muted-foreground"
            )}
          >
            <MoreHorizontal className="h-4 w-4" />
            <span>More</span>
          </button>
        </div>
      </nav>
    </>
  );
}