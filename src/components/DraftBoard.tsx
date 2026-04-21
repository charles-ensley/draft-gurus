"use client";

import { DRAFT_ORDER } from "@/data/draft-order";
import { getProspectById } from "@/data/prospects";
import { Pick } from "@/types";
import PickSlot from "./PickSlot";

interface DraftBoardProps {
  picks: Map<number, string>;
  selectedSlot: number | null;
  onSlotClick: (pickNumber: number) => void;
  onClearSlot: (pickNumber: number) => void;
}

export default function DraftBoard({
  picks,
  selectedSlot,
  onSlotClick,
  onClearSlot,
}: DraftBoardProps) {
  const filledCount = picks.size;

  return (
    <div className="flex flex-col h-full">
      <div className="p-3 border-b border-[var(--border-color)] flex items-center justify-between">
        <h3 className="font-bold text-sm uppercase tracking-wider text-[var(--accent-gold)]">
          Your Mock Draft
        </h3>
        <span className="text-xs text-[var(--text-secondary)] tabular-nums">
          <span className={filledCount === 32 ? "text-emerald-400 font-bold" : ""}>
            {filledCount}
          </span>
          /32 picks
        </span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1 scrollbar-thin">
        {DRAFT_ORDER.map((slot) => {
          const prospectId = picks.get(slot.pickNumber);
          const prospect = prospectId ? getProspectById(prospectId) ?? null : null;

          return (
            <PickSlot
              key={slot.pickNumber}
              slot={slot}
              prospect={prospect}
              isSelected={selectedSlot === slot.pickNumber}
              onClick={() => onSlotClick(slot.pickNumber)}
              onClear={() => onClearSlot(slot.pickNumber)}
            />
          );
        })}
      </div>
    </div>
  );
}
