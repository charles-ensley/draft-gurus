"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { DRAFT_ORDER, TEAM_COLORS } from "@/data/draft-order";
import { PROSPECTS, getProspectById } from "@/data/prospects";
import { ActualPick, POSITION_COLORS } from "@/types";

export default function AdminPage() {
  const [adminSecret, setAdminSecret] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [actualPicks, setActualPicks] = useState<ActualPick[]>([]);
  const [loading, setLoading] = useState(false);
  const [selections, setSelections] = useState<Map<number, string>>(new Map());
  const [saving, setSaving] = useState<number | null>(null);

  const fetchActualPicks = useCallback(async () => {
    try {
      const res = await fetch("/api/actual-picks");
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setActualPicks(data.actualPicks);
      const map = new Map<number, string>();
      data.actualPicks.forEach((ap: ActualPick) => {
        map.set(ap.pickNumber, ap.prospectId);
      });
      setSelections(map);
    } catch {
      console.error("Failed to load actual picks");
    }
  }, []);

  useEffect(() => {
    if (authenticated) {
      fetchActualPicks();
    }
  }, [authenticated, fetchActualPicks]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminSecret.trim()) {
      setAuthenticated(true);
      setLoading(true);
      fetchActualPicks().finally(() => setLoading(false));
    }
  };

  const handleSavePick = async (pickNumber: number) => {
    const prospectId = selections.get(pickNumber);
    if (!prospectId) return;

    setSaving(pickNumber);
    try {
      const res = await fetch("/api/actual-picks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-admin-secret": adminSecret,
        },
        body: JSON.stringify({ pickNumber, prospectId }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to save");
        return;
      }

      await fetchActualPicks();
    } catch {
      alert("Failed to save pick");
    } finally {
      setSaving(null);
    }
  };

  const handleDeletePick = async (pickNumber: number) => {
    if (!confirm(`Remove the actual pick for #${pickNumber}?`)) return;

    try {
      const res = await fetch(
        `/api/actual-picks?pickNumber=${pickNumber}`,
        {
          method: "DELETE",
          headers: { "x-admin-secret": adminSecret },
        }
      );
      if (!res.ok) {
        const data = await res.json();
        alert(data.error || "Failed to delete");
        return;
      }
      await fetchActualPicks();
    } catch {
      alert("Failed to delete pick");
    }
  };

  const usedProspectIds = new Set(
    actualPicks.map((ap) => ap.prospectId)
  );

  if (!authenticated) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-8 max-w-sm w-full"
        >
          <h1 className="text-2xl font-bold mb-6 text-center">Admin Access</h1>
          <input
            type="password"
            placeholder="Enter admin secret"
            value={adminSecret}
            onChange={(e) => setAdminSecret(e.target.value)}
            className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg text-sm placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-gold)]/50 mb-4"
          />
          <button
            type="submit"
            className="w-full px-4 py-3 bg-[var(--accent-gold)] text-[var(--bg-primary)] font-bold rounded-lg hover:brightness-110 transition-all"
          >
            Log In
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Header */}
      <div className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-extrabold text-lg">
          DRAFT<span className="text-[var(--accent-gold)]"> GURUS</span>
          <span className="text-xs text-red-400 ml-2 font-normal">ADMIN</span>
        </Link>
        <div className="flex items-center gap-3 text-sm text-[var(--text-secondary)]">
          {actualPicks.length}/32 picks entered
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold mb-2">Enter Actual Draft Results</h1>
        <p className="text-sm text-[var(--text-secondary)] mb-6">
          Select the actual player drafted at each pick. Scores update in
          real-time on the leaderboard.
        </p>

        {loading ? (
          <div className="text-center py-8 text-[var(--text-secondary)]">
            Loading...
          </div>
        ) : (
          <div className="space-y-2">
            {DRAFT_ORDER.map((slot) => {
              const currentProspectId = selections.get(slot.pickNumber);
              const isLocked = actualPicks.some(
                (ap) => ap.pickNumber === slot.pickNumber
              );
              const teamColor = TEAM_COLORS[slot.teamAbbr] || "#666";

              return (
                <div
                  key={slot.pickNumber}
                  className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg overflow-hidden relative"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1"
                    style={{ backgroundColor: teamColor }}
                  />
                  <div className="pl-4 pr-3 py-3 flex items-center gap-3">
                    <span className="text-lg font-bold text-[var(--text-secondary)] tabular-nums w-7 shrink-0">
                      {slot.pickNumber}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)] font-medium w-10 shrink-0">
                      {slot.teamAbbr}
                    </span>

                    <select
                      value={currentProspectId || ""}
                      onChange={(e) => {
                        setSelections((prev) => {
                          const next = new Map(prev);
                          if (e.target.value) {
                            next.set(slot.pickNumber, e.target.value);
                          } else {
                            next.delete(slot.pickNumber);
                          }
                          return next;
                        });
                      }}
                      className="flex-1 px-3 py-1.5 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded text-sm focus:outline-none focus:border-[var(--accent-gold)]/50"
                    >
                      <option value="">Select player...</option>
                      {PROSPECTS.map((p) => {
                        const isUsedElsewhere =
                          usedProspectIds.has(p.id) &&
                          currentProspectId !== p.id;
                        return (
                          <option
                            key={p.id}
                            value={p.id}
                            disabled={isUsedElsewhere}
                          >
                            {p.name} ({p.position}, {p.school})
                            {isUsedElsewhere ? " ✓" : ""}
                          </option>
                        );
                      })}
                    </select>

                    {isLocked ? (
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-emerald-400 text-xs font-medium">
                          Saved
                        </span>
                        <button
                          onClick={() => handleDeletePick(slot.pickNumber)}
                          className="text-[var(--text-secondary)] hover:text-red-400 text-xs transition-colors"
                        >
                          Undo
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleSavePick(slot.pickNumber)}
                        disabled={
                          !currentProspectId || saving === slot.pickNumber
                        }
                        className="px-3 py-1.5 bg-[var(--accent-gold)] text-[var(--bg-primary)] font-bold text-xs rounded hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
                      >
                        {saving === slot.pickNumber ? "..." : "Save"}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
