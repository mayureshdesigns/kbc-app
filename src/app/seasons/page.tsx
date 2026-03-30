"use client";

import { motion } from "framer-motion";
import { Tv, Calendar, Trophy, Film } from "lucide-react";
import { seasons, contestants, formatCurrency, formatFullCurrency } from "@/lib/data";

export default function SeasonsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Tv className="h-8 w-8 text-primary" />
          Seasons
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Detailed breakdown of each season
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5">
        {seasons.map((s, i) => {
          const seasonContestants = contestants
            .filter((c) => c.season === s.number)
            .sort((a, b) => b.winnings - a.winnings);

          return (
            <motion.div
              key={s.number}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card overflow-hidden"
            >
              <div className="p-5 border-b border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">S{s.number}</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">Season {s.number}</h3>
                    <p className="text-xs text-muted-foreground flex items-center gap-3">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> {s.premiereDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Film className="h-3 w-3" /> {s.episodes} episodes
                      </span>
                    </p>
                  </div>
                </div>
                <div className="sm:text-right">
                  <p className="text-2xl font-bold text-primary">{formatCurrency(s.totalPrizeMoney)}</p>
                  <p className="text-xs text-muted-foreground">Total prize money</p>
                </div>
              </div>

              <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg bg-secondary/30 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Host</p>
                  <p className="text-sm font-medium mt-1">{s.host}</p>
                </div>
                <div className="rounded-lg bg-secondary/30 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Top Winner</p>
                  <p className="text-sm font-medium mt-1">{s.topWinner}</p>
                </div>
                <div className="rounded-lg bg-secondary/30 p-3">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Top Prize</p>
                  <p className="text-sm font-medium mt-1 text-emerald-400">{formatFullCurrency(s.topPrize)}</p>
                </div>
              </div>

              {seasonContestants.length > 0 && (
                <div className="px-5 pb-5">
                  <p className="text-xs text-muted-foreground mb-2 font-medium">Notable Contestants</p>
                  <div className="flex flex-wrap gap-2">
                    {seasonContestants.map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center gap-2 bg-secondary/50 rounded-lg px-3 py-2 border border-border/50"
                      >
                        <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center text-[10px] font-bold text-primary">
                          {c.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-xs font-medium">{c.name}</p>
                          <p className="text-[10px] text-emerald-400">{formatFullCurrency(c.winnings)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
