"use client";

import { motion } from "framer-motion";
import { Mic2, Tv, Calendar, Trophy } from "lucide-react";
import { hosts, seasons, formatCurrency, getTotalPrizeMoney, getTotalEpisodes } from "@/lib/data";

export default function HostsPage() {
  const totalPrize = getTotalPrizeMoney();
  const totalEpisodes = getTotalEpisodes();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Mic2 className="h-8 w-8 text-primary" />
          Hosts
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          The iconic hosts of Kaun Banega Crorepati
        </p>
      </div>

      {hosts.map((host) => (
        <motion.div
          key={host.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-xl border border-border bg-card overflow-hidden"
        >
          <div className="p-5 sm:p-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-8">
            <div className="h-28 w-28 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 flex items-center justify-center shrink-0">
              <span className="text-4xl font-bold text-primary">{host.image}</span>
            </div>
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl sm:text-3xl font-bold">{host.name}</h2>
              <p className="text-muted-foreground mt-1">
                The legendary host of KBC since its inception
              </p>
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 mt-4">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{host.yearsActive}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Tv className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{host.totalEpisodesHosted} episodes</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Trophy className="h-4 w-4 text-primary" />
                  <span className="text-muted-foreground">{host.seasons.length} seasons</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-border p-5">
            <h3 className="text-sm font-semibold mb-4">Seasons Hosted</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-3">
              {host.seasons.map((sNum) => {
                const season = seasons.find((s) => s.number === sNum)!;
                return (
                  <motion.div
                    key={sNum}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: sNum * 0.04 }}
                    className="rounded-lg bg-secondary/50 border border-border p-3 text-center hover:border-primary/30 transition-colors"
                  >
                    <p className="text-lg font-bold text-primary">S{sNum}</p>
                    <p className="text-xs text-muted-foreground mt-1">{season.year}</p>
                    <p className="text-[10px] text-muted-foreground">{season.episodes} eps</p>
                    <p className="text-xs font-medium text-emerald-400 mt-1">{formatCurrency(season.totalPrizeMoney)}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-border p-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-lg bg-primary/5 border border-primary/10 p-4 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-primary">{formatCurrency(totalPrize)}</p>
              <p className="text-xs text-muted-foreground mt-1">Total Prize Money Distributed</p>
            </div>
            <div className="rounded-lg bg-primary/5 border border-primary/10 p-4 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-primary">{totalEpisodes}</p>
              <p className="text-xs text-muted-foreground mt-1">Total Episodes Hosted</p>
            </div>
            <div className="rounded-lg bg-primary/5 border border-primary/10 p-4 text-center">
              <p className="text-2xl sm:text-3xl font-bold text-primary">{host.seasons.length}</p>
              <p className="text-xs text-muted-foreground mt-1">Consecutive Seasons</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
