"use client";

import { DraftSlot, Prospect, POSITION_COLORS } from "@/types";
import { TEAM_COLORS } from "@/data/draft-order";

interface PickSlotProps {
  slot: DraftSlot;
  prospect: Prospect | null;
  isSelected: boolean;
  onClick: () => void;
  onClear: () => void;
}

export default function PickSlot({
  slot,
  prospect,
  isSelected,
  onClick,
  onClear,
}: PickSlotProps) {
  const teamColor = TEAM_COLORS[slot.teamAbbr] || "#666";

  return (
    <button
      onClick={onClick}
      className={`w-full text-left rounded-lg border transition-all relative overflow-hidden ${
        isSelected
          ? "border-[var(--accent-gold)] bg-[var(--bg-card-hover)] shadow-lg shadow-[var(--accent-gold)]/10"
          : prospect
            ? "border-[var(--border-color)] bg-[var(--bg-card)]"
            : "border-dashed border-[var(--border-color)] bg-[var(--bg-secondary)] hover:border-[var(--accent-gold)]/30"
      }`}
    >
      <div
        className="absolute left-0 top-0 bottom-0 w-1"
        style={{ backgroundColor: teamColor }}
      />
      <div className="pl-4 pr-3 py-2.5 flex items-center gap-3">
        <div className="text-lg font-bold text-[var(--text-secondary)] tabular-nums w-7 shrink-0">
          {slot.pickNumber}
        </div>
        <div className="min-w-0 flex-1">
          <div className="text-xs text-[var(--text-secondary)] font-medium">
            {slot.teamAbbr}
            {slot.originalTeam && (
              <span className="text-[var(--text-secondary)]/50">
                {" "}
                (from {slot.originalTeam})
              </span>
            )}
          </div>
          {prospect ? (
            <div className="flex items-center gap-2 mt-0.5">
              <span
                className={`${POSITION_COLORS[prospect.position]} text-white text-[10px] font-bold px-1.5 py-0.5 rounded`}
              >
                {prospect.position}
              </span>
              <span className="font-medium text-sm truncate">
                {prospect.name}
              </span>
            </div>
          ) : (
            <div className="text-sm text-[var(--text-secondary)]/50 mt-0.5 italic">
              Select a prospect
            </div>
          )}
        </div>
        {prospect && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClear();
            }}
            className="text-[var(--text-secondary)] hover:text-red-400 transition-colors p-1 shrink-0"
            title="Remove pick"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-4 h-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        )}
      </div>
    </button>
  );
}
