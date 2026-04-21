"use client";

import { useState } from "react";
import { LeaderboardEntry } from "@/types";
import ScoreBreakdown from "./ScoreBreakdown";

interface LeaderboardProps {
  entries: LeaderboardEntry[];
  isDraftStarted: boolean;
  totalActualPicks: number;
}

export default function Leaderboard({
  entries,
  isDraftStarted,
  totalActualPicks,
}: LeaderboardProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (entries.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-4xl mb-4">📋</div>
        <p className="text-lg text-[var(--text-secondary)]">
          No predictions submitted yet.
        </p>
        <p className="text-sm text-[var(--text-secondary)] mt-2">
          Be the first to make your picks!
        </p>
      </div>
    );
  }

  if (!isDraftStarted) {
    return (
      <div>
        <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg p-6 mb-6 text-center">
          <div className="text-2xl mb-2">🔒</div>
          <p className="text-[var(--text-secondary)]">
            Picks are hidden until the draft begins. Scores will appear here
            once Round 1 starts.
          </p>
        </div>
        <div className="space-y-2">
          {entries.map((entry, i) => (
            <div
              key={entry.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg px-4 py-3 flex items-center gap-4"
            >
              <span className="text-lg font-bold text-[var(--text-secondary)] tabular-nums w-8">
                {i + 1}
              </span>
              <span className="font-medium flex-1">{entry.playerName}</span>
              <span className="text-xs text-[var(--text-secondary)]">
                Submitted {new Date(entry.submittedAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {totalActualPicks < 32 && (
        <div className="bg-[var(--accent-gold)]/10 border border-[var(--accent-gold)]/30 rounded-lg p-4 mb-6 text-center text-sm">
          <strong className="text-[var(--accent-gold)]">Draft in progress</strong>
          <span className="text-[var(--text-secondary)]">
            {" "}&middot; {totalActualPicks} of 32 picks announced
          </span>
        </div>
      )}
      <div className="space-y-2">
        {entries.map((entry, i) => {
          const isExpanded = expandedId === entry.id;

          return (
            <div
              key={entry.id}
              className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedId(isExpanded ? null : entry.id)
                }
                className="w-full text-left px-4 py-3 flex items-center gap-4 hover:bg-[var(--bg-card-hover)] transition-colors"
              >
                <span
                  className={`text-xl font-bold tabular-nums w-8 ${
                    i === 0
                      ? "text-[var(--accent-gold)]"
                      : i === 1
                        ? "text-gray-300"
                        : i === 2
                          ? "text-amber-700"
                          : "text-[var(--text-secondary)]"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium">{entry.playerName}</div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {entry.picksScored}/{entry.totalPicks} picks scored
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold tabular-nums">
                    {entry.score}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    / {entry.maxPossible}
                  </div>
                </div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className={`w-5 h-5 text-[var(--text-secondary)] transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
              {isExpanded && entry.scoredPicks && (
                <div className="border-t border-[var(--border-color)]">
                  <ScoreBreakdown scoredPicks={entry.scoredPicks} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
