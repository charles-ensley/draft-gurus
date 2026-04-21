"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { LeaderboardEntry } from "@/types";
import LeaderboardComponent from "@/components/Leaderboard";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [isDraftStarted, setIsDraftStarted] = useState(false);
  const [totalActualPicks, setTotalActualPicks] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchLeaderboard = useCallback(async () => {
    try {
      const res = await fetch("/api/leaderboard");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setEntries(data.leaderboard);
      setIsDraftStarted(data.isDraftStarted);
      setTotalActualPicks(data.totalActualPicks);
    } catch {
      console.error("Failed to fetch leaderboard");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLeaderboard();
    const interval = setInterval(fetchLeaderboard, 15000);
    return () => clearInterval(interval);
  }, [fetchLeaderboard]);

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-lg">
          DRAFT<span className="text-[var(--accent-gold)]"> GURUS</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/predict"
            className="px-4 py-1.5 bg-[var(--bg-card)] text-[var(--text-primary)] font-bold text-sm rounded-lg border border-[var(--border-color)] hover:bg-[var(--bg-card-hover)] transition-all"
          >
            Make Picks
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-extrabold mb-6">Leaderboard</h1>

        {loading ? (
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg h-16 animate-shimmer"
              />
            ))}
          </div>
        ) : (
          <LeaderboardComponent
            entries={entries}
            isDraftStarted={isDraftStarted}
            totalActualPicks={totalActualPicks}
          />
        )}
      </div>
    </main>
  );
}
