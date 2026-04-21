"use client";

import { ScoredPick, POSITION_COLORS } from "@/types";
import { DRAFT_ORDER } from "@/data/draft-order";
import { getProspectById } from "@/data/prospects";

const RESULT_STYLES: Record<string, { bg: string; text: string; label: string }> = {
  exact: { bg: "bg-emerald-900/40", text: "text-emerald-400", label: "Exact" },
  within1: { bg: "bg-blue-900/40", text: "text-blue-400", label: "±1" },
  within2_3: { bg: "bg-yellow-900/40", text: "text-yellow-400", label: "±2-3" },
  far: { bg: "bg-orange-900/40", text: "text-orange-400", label: "4+" },
  undrafted: { bg: "bg-red-900/40", text: "text-red-400", label: "Miss" },
  pending: { bg: "bg-gray-900/40", text: "text-gray-400", label: "—" },
};

interface ScoreBreakdownProps {
  scoredPicks: ScoredPick[];
}

export default function ScoreBreakdown({ scoredPicks }: ScoreBreakdownProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 p-3">
      {scoredPicks.map((sp) => {
        const prospect = getProspectById(sp.prospectId);
        const slot = DRAFT_ORDER.find((s) => s.pickNumber === sp.pickNumber);
        const style = RESULT_STYLES[sp.result];

        return (
          <div
            key={sp.pickNumber}
            className={`${style.bg} rounded px-3 py-1.5 flex items-center gap-2 text-sm`}
          >
            <span className="font-bold tabular-nums w-6 text-right text-[var(--text-secondary)]">
              {sp.pickNumber}
            </span>
            <span className="text-xs text-[var(--text-secondary)] w-8">
              {slot?.teamAbbr}
            </span>
            {prospect && (
              <>
                <span
                  className={`${POSITION_COLORS[prospect.position]} text-white text-[9px] font-bold px-1 py-0.5 rounded`}
                >
                  {prospect.position}
                </span>
                <span className="truncate flex-1">{prospect.name}</span>
              </>
            )}
            <span className={`${style.text} font-bold tabular-nums text-xs w-10 text-right`}>
              {sp.result === "pending" ? "—" : `+${sp.points}`}
            </span>
            <span className={`${style.text} text-[10px] font-medium w-10 text-right`}>
              {style.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
