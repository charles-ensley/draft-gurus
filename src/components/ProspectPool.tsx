"use client";

import { useState } from "react";
import { PROSPECTS } from "@/data/prospects";
import { Position } from "@/types";
import ProspectCard from "./ProspectCard";

const POSITIONS: (Position | "ALL")[] = [
  "ALL",
  "QB",
  "RB",
  "WR",
  "TE",
  "OT",
  "IOL",
  "EDGE",
  "DL",
  "LB",
  "CB",
  "S",
];

interface ProspectPoolProps {
  usedProspectIds: Set<string>;
  onSelectProspect: (prospectId: string) => void;
}

export default function ProspectPool({
  usedProspectIds,
  onSelectProspect,
}: ProspectPoolProps) {
  const [search, setSearch] = useState("");
  const [posFilter, setPosFilter] = useState<Position | "ALL">("ALL");

  const filtered = PROSPECTS.filter((p) => {
    if (posFilter !== "ALL" && p.position !== posFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.school.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-[var(--border-color)] space-y-2">
        <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--accent-gold)]">
          Prospects
        </h3>
        <input
          type="text"
          placeholder="Search by name or school..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg text-sm placeholder:text-[var(--text-secondary)] focus:outline-none focus:border-[var(--accent-gold)]/50"
        />
        <div className="flex flex-wrap gap-1">
          {POSITIONS.map((pos) => (
            <button
              key={pos}
              onClick={() => setPosFilter(pos)}
              className={`px-2 py-0.5 text-[10px] font-bold rounded transition-all ${
                posFilter === pos
                  ? "bg-[var(--accent-gold)] text-[var(--bg-primary)]"
                  : "bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {pos}
            </button>
          ))}
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
        {filtered.length === 0 ? (
          <div className="text-center text-sm text-[var(--text-secondary)] py-8">
            No prospects match your filter.
          </div>
        ) : (
          filtered.map((prospect) => (
            <ProspectCard
              key={prospect.id}
              prospect={prospect}
              isUsed={usedProspectIds.has(prospect.id)}
              onClick={() => onSelectProspect(prospect.id)}
            />
          ))
        )}
      </div>
    </div>
  );
}
