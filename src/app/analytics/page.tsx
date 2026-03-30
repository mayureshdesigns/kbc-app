"use client";

import { motion } from "framer-motion";
import { BarChart3, TrendingUp, PieChart, Users, Zap } from "lucide-react";
import {
  seasons,
  contestants,
  questions,
  getCategoryCounts,
  getDifficultyCounts,
  formatCurrency,
  getTotalPrizeMoney,
  getTotalEpisodes,
} from "@/lib/data";

export default function AnalyticsPage() {
  const categoryCounts = getCategoryCounts();
  const difficultyCounts = getDifficultyCounts();
  const totalPrize = getTotalPrizeMoney();
  const totalEpisodes = getTotalEpisodes();
  const avgPrizePerSeason = totalPrize / seasons.length;
  const totalWinnerPrize = contestants.reduce((s, c) => s + c.winnings, 0);
  const crorepatiCount = contestants.length;

  const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
  const maxCat = sortedCategories[0]?.[1] || 1;

  const categoryColors: Record<string, string> = {
    Science: "#3b82f6",
    "General Knowledge": "#e8b84b",
    Geography: "#10b981",
    History: "#f97316",
    Entertainment: "#ec4899",
    Sports: "#8b5cf6",
    Culture: "#14b8a6",
    Mythology: "#d97706",
    Polity: "#ef4444",
    Literature: "#06b6d4",
  };

  const difficultyColors: Record<string, string> = {
    Easy: "#10b981",
    Medium: "#f59e0b",
    Hard: "#ef4444",
  };

  // Lifeline usage across all contestants
  const lifelineUsage: Record<string, number> = {};
  contestants.forEach((c) => {
    c.lifelinesUsed.forEach((l) => {
      lifelineUsage[l] = (lifelineUsage[l] || 0) + 1;
    });
  });
  const sortedLifelines = Object.entries(lifelineUsage).sort((a, b) => b[1] - a[1]);
  const maxLifeline = sortedLifelines[0]?.[1] || 1;

  // City distribution
  const cityCounts: Record<string, number> = {};
  contestants.forEach((c) => {
    cityCounts[c.city] = (cityCounts[c.city] || 0) + 1;
  });
  const topCities = Object.entries(cityCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);

  // Occupation distribution
  const occupationCounts: Record<string, number> = {};
  contestants.forEach((c) => {
    occupationCounts[c.occupation] = (occupationCounts[c.occupation] || 0) + 1;
  });
  const topOccupations = Object.entries(occupationCounts).sort((a, b) => b[1] - a[1]);
  const maxOcc = topOccupations[0]?.[1] || 1;

  // Questions asked frequency
  const mostRepeated = [...questions].sort((a, b) => b.timesAsked - a.timesAsked).slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <BarChart3 className="h-8 w-8 text-primary" />
          Analytics
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          In-depth analytics across all seasons
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Prize Money", value: formatCurrency(totalPrize) },
          { label: "Avg Prize / Season", value: formatCurrency(avgPrizePerSeason) },
          { label: "Crorepati Winners", value: crorepatiCount.toString() },
          { label: "Total Crorepati Winnings", value: formatCurrency(totalWinnerPrize) },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="rounded-xl border border-border bg-card p-4"
          >
            <p className="text-[10px] uppercase tracking-widest text-muted-foreground">{stat.label}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Prize Money Trend */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
            <TrendingUp className="h-4 w-4 text-primary" />
            Prize Money Trend
          </h3>
          <div className="flex items-end gap-4 h-52">
            {seasons.map((s) => {
              const max = Math.max(...seasons.map((s) => s.totalPrizeMoney));
              const h = (s.totalPrizeMoney / max) * 100;
              return (
                <div key={s.number} className="flex-1 flex flex-col items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">{formatCurrency(s.totalPrizeMoney)}</span>
                  <motion.div
                    className="w-full rounded-t-md bg-gradient-to-t from-primary/50 to-primary"
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.6, delay: s.number * 0.04 }}
                  />
                  <div className="text-center">
                    <span className="text-xs font-medium">S{s.number}</span>
                    <p className="text-[10px] text-muted-foreground">{s.year}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Question Categories */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
            <PieChart className="h-4 w-4 text-primary" />
            Question Categories
          </h3>
          <div className="space-y-3">
            {sortedCategories.map(([cat, count]) => (
              <div key={cat} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{cat}</span>
                  <span className="font-medium">{count} ({Math.round((count / questions.length) * 100)}%)</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ backgroundColor: categoryColors[cat] || "#e8b84b" }}
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxCat) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Distribution */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Difficulty Distribution</h3>
          <div className="flex flex-wrap items-center gap-8 justify-center py-6">
            {Object.entries(difficultyCounts).map(([diff, count]) => (
              <div key={diff} className="text-center">
                <div className="relative mx-auto w-24 h-24">
                  <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="#1a1a1f" strokeWidth="10" />
                    <motion.circle
                      cx="50" cy="50" r="40" fill="none"
                      stroke={difficultyColors[diff]}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray={`${(count / questions.length) * 251.2} 251.2`}
                      initial={{ strokeDashoffset: 251.2 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 0.8 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{count}</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{diff}</p>
                <p className="text-[10px] text-muted-foreground">{Math.round((count / questions.length) * 100)}%</p>
              </div>
            ))}
          </div>
        </div>

        {/* Lifeline Usage */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
            <Zap className="h-4 w-4 text-primary" />
            Lifeline Usage
          </h3>
          <div className="space-y-3">
            {sortedLifelines.map(([lifeline, count]) => (
              <div key={lifeline} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">{lifeline}</span>
                  <span className="font-medium">{count} uses</span>
                </div>
                <div className="h-2.5 rounded-full bg-secondary overflow-hidden">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxLifeline) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contestant Occupations */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold flex items-center gap-2 mb-4">
            <Users className="h-4 w-4 text-primary" />
            Contestant Occupations
          </h3>
          <div className="space-y-3">
            {topOccupations.map(([occ, count]) => (
              <div key={occ} className="flex items-center gap-3">
                <div className="h-2.5 rounded-full bg-secondary overflow-hidden flex-1">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${(count / maxOcc) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-24 text-right truncate">{occ}</span>
                <span className="text-xs font-medium w-6 text-right">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Most Repeated Questions */}
        <div className="rounded-xl border border-border bg-card p-5">
          <h3 className="text-sm font-semibold mb-4">Most Repeated Questions</h3>
          <div className="space-y-3">
            {mostRepeated.map((q, i) => (
              <div key={q.id} className="flex items-start gap-3 p-3 rounded-lg bg-secondary/30">
                <span className="text-lg font-bold text-primary shrink-0">{q.timesAsked}x</span>
                <div>
                  <p className="text-xs font-medium leading-relaxed">{q.text}</p>
                  <div className="flex gap-2 mt-1.5">
                    <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full">{q.category}</span>
                    <span className="text-[10px] text-muted-foreground">Ans: {q.correctAnswer}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
