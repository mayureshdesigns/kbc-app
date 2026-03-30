"use client";

import { motion } from "framer-motion";
import { HelpCircle, Search, Filter } from "lucide-react";
import { questions } from "@/lib/data";
import { useState } from "react";

const categories = [...new Set(questions.map((q) => q.category))].sort();
const difficulties = ["Easy", "Medium", "Hard"];

export default function QuestionsPage() {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<string | null>(null);
  const [seasonFilter, setSeasonFilter] = useState<number | null>(null);

  const filtered = questions.filter((q) => {
    const matchesSearch = q.text.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter ? q.category === categoryFilter : true;
    const matchesDifficulty = difficultyFilter ? q.difficulty === difficultyFilter : true;
    const matchesSeason = seasonFilter ? q.season === seasonFilter : true;
    return matchesSearch && matchesCategory && matchesDifficulty && matchesSeason;
  });

  const difficultyColors: Record<string, string> = {
    Easy: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    Medium: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    Hard: "bg-red-500/10 text-red-400 border-red-500/20",
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <HelpCircle className="h-8 w-8 text-primary" />
          Questions Bank
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Browse all questions by season, episode, category & difficulty
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search questions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-card pl-10 pr-4 py-2.5 text-sm outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Season:</span>
            <div className="flex gap-1.5">
              <button
                onClick={() => setSeasonFilter(null)}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  !seasonFilter ? "bg-primary text-background" : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                All
              </button>
              {[9, 10, 11, 12, 13, 14, 15].map((s) => (
                <button
                  key={s}
                  onClick={() => setSeasonFilter(seasonFilter === s ? null : s)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                    seasonFilter === s ? "bg-primary text-background" : "bg-secondary text-muted-foreground hover:text-foreground"
                  }`}
                >
                  S{s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Difficulty:</span>
            <div className="flex gap-1.5">
              {difficulties.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficultyFilter(difficultyFilter === d ? null : d)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all border ${
                    difficultyFilter === d ? difficultyColors[d] : "bg-secondary text-muted-foreground border-transparent hover:text-foreground"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Category:</span>
            <select
              value={categoryFilter || ""}
              onChange={(e) => setCategoryFilter(e.target.value || null)}
              className="rounded-md border border-border bg-card px-2.5 py-1 text-xs outline-none focus:border-primary/50"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">{filtered.length} questions found</p>

      <div className="space-y-3">
        {filtered.map((q, i) => (
          <motion.div
            key={q.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, delay: i * 0.02 }}
            className="rounded-xl border border-border bg-card p-5 hover:border-primary/20 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground leading-relaxed">
                  {q.text}
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt) => (
                    <div
                      key={opt}
                      className={`text-xs px-3 py-2 rounded-lg border ${
                        opt === q.correctAnswer
                          ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                          : "bg-secondary/50 border-border text-muted-foreground"
                      }`}
                    >
                      {opt}
                      {opt === q.correctAnswer && " ✓"}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex sm:flex-col items-start sm:items-end gap-2 shrink-0">
                <span className={`text-[10px] px-2.5 py-1 rounded-full border font-medium ${difficultyColors[q.difficulty]}`}>
                  {q.difficulty}
                </span>
                <span className="text-[10px] bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                  {q.category}
                </span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-border/50 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
              <span>Season {q.season}</span>
              <span>Episode {q.episode}</span>
              <span>Year {q.year}</span>
              <span>Prize: {q.prizeLevel}</span>
              <span className="ml-auto text-primary font-medium">
                Asked {q.timesAsked}x
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
