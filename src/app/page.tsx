"use client";

import { Trophy, Tv, HelpCircle, IndianRupee, Users, Zap } from "lucide-react";
import { StatCard } from "@/components/stat-card";
import { TopWinners } from "@/components/top-winners";
import {
  seasons,
  contestants,
  questions,
  getTotalPrizeMoney,
  getTotalEpisodes,
  formatCurrency,
  formatFullCurrency,
  getCategoryCounts,
} from "@/lib/data";
import { motion } from "framer-motion";

export default function Dashboard() {
  const totalPrize = getTotalPrizeMoney();
  const totalEpisodes = getTotalEpisodes();
  const categoryCounts = getCategoryCounts();
  const sortedCategories = Object.entries(categoryCounts).sort(
    (a, b) => b[1] - a[1]
  );
  const maxCatCount = sortedCategories[0]?.[1] || 1;

  const categoryColors: Record<string, string> = {
    Science: "bg-blue-500",
    "General Knowledge": "bg-primary",
    Geography: "bg-emerald-500",
    History: "bg-orange-500",
    Entertainment: "bg-pink-500",
    Sports: "bg-violet-500",
    Culture: "bg-teal-500",
    Mythology: "bg-amber-600",
    Polity: "bg-red-500",
    Literature: "bg-cyan-500",
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Dashboard
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Overview of Kaun Banega Crorepati — Seasons 9 to 15
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <StatCard
          label="Total Seasons"
          value="7"
          subtitle="Season 9 – 15"
          icon={Tv}
          delay={0}
        />
        <StatCard
          label="Total Prize Money"
          value={formatCurrency(totalPrize)}
          subtitle="Across all seasons"
          icon={IndianRupee}
          delay={0.05}
        />
        <StatCard
          label="Crorepati Winners"
          value={`${contestants.length}`}
          subtitle="Verified ₹1Cr+ winners"
          icon={Trophy}
          delay={0.1}
        />
        <StatCard
          label="Total Episodes"
          value={totalEpisodes.toString()}
          subtitle="All seasons combined"
          icon={Users}
          delay={0.15}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          Top Winners
        </h2>
        <TopWinners />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-3 rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            Prize Money by Season
          </h3>
          <div className="flex items-end gap-4 h-48">
            {seasons.map((s) => {
              const maxPrize = Math.max(...seasons.map((s) => s.totalPrizeMoney));
              const height = (s.totalPrizeMoney / maxPrize) * 100;
              return (
                <motion.div
                  key={s.number}
                  className="flex-1 flex flex-col items-center gap-2"
                  initial={{ opacity: 0, scaleY: 0 }}
                  animate={{ opacity: 1, scaleY: 1 }}
                  transition={{ duration: 0.5, delay: s.number * 0.05 }}
                  style={{ transformOrigin: "bottom" }}
                >
                  <span className="text-[10px] text-muted-foreground">
                    {formatCurrency(s.totalPrizeMoney)}
                  </span>
                  <div
                    className="w-full rounded-t-md bg-gradient-to-t from-primary/60 to-primary"
                    style={{ height: `${height}%` }}
                  />
                  <span className="text-xs text-muted-foreground font-medium">
                    S{s.number}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Question Categories</h3>
          <div className="space-y-3">
            {sortedCategories.slice(0, 7).map(([cat, count]) => (
              <div key={cat} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{cat}</span>
                  <span className="text-foreground font-medium">{count}</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className={`h-full rounded-full ${categoryColors[cat] || "bg-primary"}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxCatCount) * 100}%` }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h3 className="text-sm font-semibold">Recent Top Contestants</h3>
        </div>
        <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Rank</th>
              <th className="text-left px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Contestant</th>
              <th className="text-left px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Winnings</th>
              <th className="text-left px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Season</th>
              <th className="text-left px-5 py-3 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">City</th>
            </tr>
          </thead>
          <tbody>
            {[...contestants].sort((a, b) => b.winnings - a.winnings).slice(0, 7).map((c, i) => (
              <motion.tr
                key={c.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-5 py-3 text-sm font-bold text-primary">#{i + 1}</td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">
                      {c.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.occupation}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3 text-sm font-semibold text-emerald-400">
                  {formatFullCurrency(c.winnings)}
                </td>
                <td className="px-5 py-3">
                  <span className="text-xs bg-secondary px-2.5 py-1 rounded-md text-muted-foreground">
                    S{c.season}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-muted-foreground">{c.city}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
