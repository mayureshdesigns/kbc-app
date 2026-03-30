"use client";

import { motion } from "framer-motion";
import { Trophy, Search } from "lucide-react";
import { contestants, formatFullCurrency } from "@/lib/data";
import { useState } from "react";

export default function LeaderboardPage() {
  const [search, setSearch] = useState("");
  const [seasonFilter, setSeasonFilter] = useState<number | null>(null);

  const filtered = contestants
    .filter((c) => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.city.toLowerCase().includes(search.toLowerCase());
      const matchesSeason = seasonFilter ? c.season === seasonFilter : true;
      return matchesSearch && matchesSeason;
    })
    .sort((a, b) => b.winnings - a.winnings);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Trophy className="h-8 w-8 text-primary" />
          Leaderboard
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          All contestants ranked by winnings
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search contestants..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setSeasonFilter(null)}
            className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              !seasonFilter
                ? "bg-primary text-background"
                : "bg-secondary text-muted-foreground hover:text-foreground"
            }`}
          >
            All
          </button>
          {[9, 10, 11, 12, 13, 14, 15].map((s) => (
            <button
              key={s}
              onClick={() => setSeasonFilter(seasonFilter === s ? null : s)}
              className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                seasonFilter === s
                  ? "bg-primary text-background"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              S{s}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Rank</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Contestant</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Winnings</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Season</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Episode</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">City</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Occupation</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Questions</th>
              <th className="text-left px-5 py-3.5 text-[11px] uppercase tracking-wider text-muted-foreground font-medium">Lifelines</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c, i) => (
              <motion.tr
                key={c.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.2, delay: i * 0.02 }}
                className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-5 py-3.5">
                  <span className={`text-sm font-bold ${i < 3 ? "text-primary" : "text-muted-foreground"}`}>
                    #{i + 1}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className={`h-9 w-9 rounded-full flex items-center justify-center text-xs font-bold ${
                      i === 0
                        ? "bg-gradient-to-br from-primary to-gold-dim text-background"
                        : i === 1
                        ? "bg-gradient-to-br from-zinc-300 to-zinc-500 text-background"
                        : i === 2
                        ? "bg-gradient-to-br from-amber-600 to-amber-800 text-background"
                        : "bg-primary/10 text-primary"
                    }`}>
                      {c.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <span className="text-sm font-medium">{c.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm font-semibold text-emerald-400">
                  {formatFullCurrency(c.winnings)}
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-xs bg-secondary px-2.5 py-1 rounded-md">S{c.season}</span>
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">Ep {c.episode}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{c.city !== "Not Available" ? c.city : "—"}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{c.occupation !== "Not Available" ? c.occupation : "—"}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">{c.questionsAnswered}</td>
                <td className="px-5 py-3.5">
                  <div className="flex gap-1 flex-wrap">
                    {c.lifelinesUsed.map((l) => (
                      <span key={l} className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        {l}
                      </span>
                    ))}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
