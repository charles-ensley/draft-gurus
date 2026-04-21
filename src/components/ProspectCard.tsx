"use client";

import { Prospect, POSITION_COLORS } from "@/types";

interface ProspectCardProps {
  prospect: Prospect;
  isUsed: boolean;
  onClick: () => void;
  compact?: boolean;
}

export default function ProspectCard({
  prospect,
  isUsed,
  onClick,
  compact,
}: ProspectCardProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-2 text-sm">
        <span
          className={`${POSITION_COLORS[prospect.position]} text-white text-[10px] font-bold px-1.5 py-0.5 rounded`}
        >
          {prospect.position}
        </span>
        <span className="font-medium truncate">{prospect.name}</span>
        <span className="text-[var(--text-secondary)] text-xs truncate">
          {prospect.school}
        </span>
      </div>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={isUsed}
      className={`w-full text-left px-3 py-2.5 rounded-lg border transition-all ${
        isUsed
          ? "opacity-30 cursor-not-allowed border-transparent bg-[var(--bg-secondary)]"
          : "border-[var(--border-color)] bg-[var(--bg-card)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--accent-gold)]/40 cursor-pointer"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`${POSITION_COLORS[prospect.position]} text-white text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0`}
        >
          {prospect.position}
        </span>
        <div className="min-w-0">
          <div className="font-medium text-sm truncate">{prospect.name}</div>
          <div className="text-xs text-[var(--text-secondary)] truncate">
            {prospect.school}
          </div>
        </div>
      </div>
    </button>
  );
}
