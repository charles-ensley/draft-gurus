import Link from "next/link";
import Countdown from "@/components/Countdown";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* Hero */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <div className="mb-2 text-sm uppercase tracking-[0.3em] text-[var(--accent-gold)] font-medium">
            2026 NFL Draft &middot; Pittsburgh
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-2">
            DRAFT
            <span className="text-[var(--accent-gold)]"> GURUS</span>
          </h1>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-10">
            Predict every first-round pick. Compete with friends.
          </p>

          {/* Countdown */}
          <div className="mb-12">
            <div className="text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-4">
              Round 1 starts in
            </div>
            <Countdown />
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/predict"
              className="px-8 py-4 bg-[var(--accent-gold)] text-[var(--bg-primary)] font-bold text-lg rounded-lg hover:brightness-110 transition-all shadow-lg shadow-[var(--accent-gold)]/20"
            >
              Make Your Picks
            </Link>
            <Link
              href="/leaderboard"
              className="px-8 py-4 bg-[var(--bg-card)] text-[var(--text-primary)] font-bold text-lg rounded-lg border border-[var(--border-color)] hover:bg-[var(--bg-card-hover)] transition-all"
            >
              Leaderboard
            </Link>
          </div>
        </div>
      </div>

      {/* Scoring Rules */}
      <div className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)]">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-center mb-8">How Scoring Works</h2>
          <p className="text-center text-[var(--text-secondary)] mb-8 max-w-xl mx-auto">
            Only the <strong className="text-[var(--text-primary)]">player and pick number</strong> matter.
            Teams aren&apos;t part of the scoring because draft-day trades shuffle the order.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {[
              { pts: 10, label: "Exact Pick", desc: "Right player, right slot", color: "text-emerald-400" },
              { pts: 7, label: "Within 1", desc: "Off by one slot", color: "text-blue-400" },
              { pts: 5, label: "Within 2–3", desc: "Close range", color: "text-yellow-400" },
              { pts: 3, label: "4+ Away", desc: "Right player, wrong area", color: "text-orange-400" },
              { pts: 0, label: "Not in Rd 1", desc: "Player missed the round", color: "text-red-400" },
            ].map((tier) => (
              <div
                key={tier.label}
                className="bg-[var(--bg-card)] rounded-lg p-4 border border-[var(--border-color)] text-center"
              >
                <div className={`text-3xl font-bold ${tier.color}`}>
                  {tier.pts}
                </div>
                <div className="text-sm font-semibold mt-1">{tier.label}</div>
                <div className="text-xs text-[var(--text-secondary)] mt-1">
                  {tier.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-6 text-sm text-[var(--text-secondary)]">
            Maximum possible score: <strong className="text-[var(--text-primary)]">320 pts</strong> (32 picks &times; 10 pts)
            &nbsp;&middot;&nbsp; Tiebreaker: earliest submission
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] text-center py-6 text-xs text-[var(--text-secondary)]">
        Draft Gurus &middot; Not affiliated with the NFL
      </footer>
    </main>
  );
}
