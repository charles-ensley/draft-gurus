"use client";

import { useState, useEffect } from "react";
import { DRAFT_START_TIME } from "@/types";

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!mounted) {
    return (
      <div className="flex gap-4 justify-center">
        {["Days", "Hours", "Min", "Sec"].map((label) => (
          <div key={label} className="text-center">
            <div className="text-4xl md:text-5xl font-bold tabular-nums bg-[var(--bg-card)] rounded-lg px-4 py-3 border border-[var(--border-color)] min-w-[80px]">
              --
            </div>
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (timeLeft.total <= 0) {
    return (
      <div className="text-center">
        <div className="text-2xl md:text-3xl font-bold text-[var(--accent-gold)] animate-pulse-glow inline-block px-6 py-3 rounded-lg border border-[var(--accent-gold)]/30">
          THE DRAFT IS LIVE
        </div>
      </div>
    );
  }

  const segments = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Min" },
    { value: timeLeft.seconds, label: "Sec" },
  ];

  return (
    <div className="flex gap-3 md:gap-4 justify-center">
      {segments.map(({ value, label }) => (
        <div key={label} className="text-center">
          <div className="text-3xl md:text-5xl font-bold tabular-nums bg-[var(--bg-card)] rounded-lg px-3 md:px-4 py-3 border border-[var(--border-color)] min-w-[64px] md:min-w-[80px]">
            {String(value).padStart(2, "0")}
          </div>
          <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mt-2">
            {label}
          </div>
        </div>
      ))}
    </div>
  );
}

function getTimeLeft() {
  const now = new Date();
  const total = DRAFT_START_TIME.getTime() - now.getTime();

  if (total <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  return {
    total,
    days: Math.floor(total / (1000 * 60 * 60 * 24)),
    hours: Math.floor((total / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((total / (1000 * 60)) % 60),
    seconds: Math.floor((total / 1000) % 60),
  };
}
