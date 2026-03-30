"use client";

import { motion } from "framer-motion";
import { contestants, formatCurrency } from "@/lib/data";

const sorted = [...contestants].sort((a, b) => b.winnings - a.winnings);
const top3 = sorted.slice(0, 3);

const medalColors = [
  "from-primary/30 to-primary/5 border-primary/30",
  "from-zinc-400/20 to-zinc-400/5 border-zinc-400/20",
  "from-amber-700/20 to-amber-700/5 border-amber-700/20",
];

const rankBg = [
  "bg-gradient-to-br from-primary to-gold-dim text-background",
  "bg-gradient-to-br from-zinc-300 to-zinc-500 text-background",
  "bg-gradient-to-br from-amber-600 to-amber-800 text-background",
];

export function TopWinners() {
  // Display: silver (left), gold (center), bronze (right)
  const display = [top3[1], top3[0], top3[2]];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
      {display.map((c, i) => {
        const actualRank = i === 0 ? 2 : i === 1 ? 1 : 3;
        const colorIdx = actualRank - 1;

        return (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
            className={`relative overflow-hidden rounded-xl border bg-gradient-to-b ${medalColors[colorIdx]} p-6 text-center`}
          >
            {actualRank === 1 && (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-primary)_0%,_transparent_70%)] opacity-[0.06] animate-pulse" />
            )}
            <div className="relative z-10">
              <div
                className={`mx-auto h-10 w-10 rounded-full ${rankBg[colorIdx]} flex items-center justify-center text-sm font-bold`}
              >
                {actualRank}
              </div>
              <h3 className="mt-4 text-lg font-bold text-foreground">
                {c.name}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                Season {c.season} &middot; {c.year}
              </p>
              <p className="mt-3 text-2xl font-extrabold text-primary">
                {formatCurrency(c.winnings)}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {c.occupation !== "Not Available" ? c.occupation : ""}
                {c.occupation !== "Not Available" && c.city !== "Not Available" ? " · " : ""}
                {c.city !== "Not Available" ? c.city : ""}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
