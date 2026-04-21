"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { DRAFT_START_TIME, Pick } from "@/types";
import ProspectPool from "@/components/ProspectPool";
import DraftBoard from "@/components/DraftBoard";

export default function PredictPage() {
  const [picks, setPicks] = useState<Map<number, string>>(new Map());
  const [selectedSlot, setSelectedSlot] = useState<number | null>(1);
  const [playerName, setPlayerName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isLocked, setIsLocked] = useState(false);

  useEffect(() => {
    const check = () => setIsLocked(new Date() >= DRAFT_START_TIME);
    check();
    const timer = setInterval(check, 10000);
    return () => clearInterval(timer);
  }, []);

  const usedProspectIds = new Set(picks.values());

  const handleSlotClick = useCallback((pickNumber: number) => {
    setSelectedSlot((prev) => (prev === pickNumber ? null : pickNumber));
  }, []);

  const handleSelectProspect = useCallback(
    (prospectId: string) => {
      if (selectedSlot === null) return;
      setPicks((prev) => {
        const next = new Map(prev);
        for (const [k, v] of next) {
          if (v === prospectId) next.delete(k);
        }
        next.set(selectedSlot, prospectId);

        // Auto-advance to next empty slot based on updated state
        let nextSlot: number | null = null;
        for (let i = selectedSlot + 1; i <= 32; i++) {
          if (!next.has(i)) { nextSlot = i; break; }
        }
        if (nextSlot === null) {
          for (let i = 1; i < selectedSlot; i++) {
            if (!next.has(i)) { nextSlot = i; break; }
          }
        }
        setSelectedSlot(nextSlot);

        return next;
      });
    },
    [selectedSlot]
  );

  const handleClearSlot = useCallback((pickNumber: number) => {
    setPicks((prev) => {
      const next = new Map(prev);
      next.delete(pickNumber);
      return next;
    });
  }, []);

  const handleSubmit = async () => {
    if (picks.size !== 32) {
      setError("You must fill all 32 picks before submitting.");
      return;
    }
    if (!playerName.trim()) {
      setError("Enter your name to submit.");
      return;
    }

    setError("");
    setSubmitting(true);

    const picksArray: Pick[] = Array.from(picks.entries()).map(
      ([pickNumber, prospectId]) => ({
        pickNumber,
        prospectId,
      })
    );
    picksArray.sort((a, b) => a.pickNumber - b.pickNumber);

    try {
      const res = await fetch("/api/predictions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerName: playerName.trim(), picks: picksArray }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to submit");
      }

      const data = await res.json();
      setSubmitted(true);
      if (data.updated) {
        setError("");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit");
    } finally {
      setSubmitting(false);
    }
  };

  if (isLocked) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">🔒</div>
          <h1 className="text-3xl font-bold mb-4">Predictions Locked</h1>
          <p className="text-[var(--text-secondary)] mb-8">
            The draft has started. Predictions can no longer be submitted or
            modified.
          </p>
          <Link
            href="/leaderboard"
            className="px-8 py-3 bg-[var(--accent-gold)] text-[var(--bg-primary)] font-bold rounded-lg hover:brightness-110 transition-all"
          >
            View Leaderboard
          </Link>
        </div>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-3xl font-bold mb-2">Picks Submitted!</h1>
          <p className="text-[var(--text-secondary)] mb-2">
            <strong className="text-[var(--text-primary)]">{playerName}</strong>,
            your 32 first-round picks have been locked in.
          </p>
          <p className="text-sm text-[var(--text-secondary)] mb-8">
            You can re-submit before the draft starts to update your picks.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-3 bg-[var(--bg-card)] text-[var(--text-primary)] font-bold rounded-lg border border-[var(--border-color)] hover:bg-[var(--bg-card-hover)] transition-all"
            >
              Edit Picks
            </button>
            <Link
              href="/leaderboard"
              className="px-6 py-3 bg-[var(--accent-gold)] text-[var(--bg-primary)] font-bold rounded-lg hover:brightness-110 transition-all"
            >
              View Leaderboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 flex items-center justify-between shrink-0">
        <Link href="/" className="font-extrabold text-lg">
          DRAFT<span className="text-[var(--accent-gold)]"> GURUS</span>
        </Link>
        <div className="flex items-center gap-3">
          <input
            type="text"
            placeholder="Your name"
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            className="px-3 py-1.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg text-sm w-36 md:w-48 placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-gold)]/50"
          />
          <button
            onClick={handleSubmit}
            disabled={submitting || picks.size !== 32 || !playerName.trim()}
            className="px-4 py-1.5 bg-[var(--accent-gold)] text-[var(--bg-primary)] font-bold text-sm rounded-lg hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {submitting ? "Submitting..." : "Submit Picks"}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-900/30 border-b border-red-800/50 text-red-300 text-sm text-center py-2 px-4">
          {error}
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        {/* Draft Board */}
        <div className="flex-1 border-r border-[var(--border-color)] overflow-hidden flex flex-col md:w-1/2">
          <DraftBoard
            picks={picks}
            selectedSlot={selectedSlot}
            onSlotClick={handleSlotClick}
            onClearSlot={handleClearSlot}
          />
        </div>

        {/* Prospect Pool */}
        <div className="flex-1 overflow-hidden flex flex-col md:w-1/2 border-t md:border-t-0 border-[var(--border-color)]">
          <ProspectPool
            usedProspectIds={usedProspectIds}
            onSelectProspect={handleSelectProspect}
          />
        </div>
      </div>

      {/* Mobile: show selected slot hint */}
      {selectedSlot && (
        <div className="md:hidden bg-[var(--bg-secondary)] border-t border-[var(--border-color)] px-4 py-2 text-center text-sm">
          Selecting for <strong>Pick #{selectedSlot}</strong> — tap a prospect
          above
        </div>
      )}
    </main>
  );
}
