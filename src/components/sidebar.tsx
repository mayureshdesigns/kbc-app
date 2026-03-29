"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Trophy,
  HelpCircle,
  Tv,
  BarChart3,
  Mic2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
  { label: "Questions", href: "/questions", icon: HelpCircle },
  { label: "Seasons", href: "/seasons", icon: Tv },
  { label: "Analytics", href: "/analytics", icon: BarChart3 },
  { label: "Hosts", href: "/hosts", icon: Mic2 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r border-border bg-sidebar flex flex-col">
      <div className="p-6 pb-2">
        <Link href="/" className="block">
          <h1 className="text-2xl font-bold tracking-tight text-primary">
            KBC
          </h1>
          <p className="text-[11px] uppercase tracking-[3px] text-muted-foreground mt-0.5">
            Kaun Banega Crorepati
          </p>
        </Link>
      </div>

      <div className="h-px bg-border mx-4 my-3" />

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                isActive
                  ? "bg-primary/10 text-primary border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mx-3 mb-4 rounded-lg bg-secondary/50 border border-border">
        <p className="text-xs text-muted-foreground">Seasons 9–15</p>
        <p className="text-xs text-muted-foreground mt-0.5">2017 — 2023</p>
      </div>
    </aside>
  );
}
