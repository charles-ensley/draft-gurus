import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { buildLeaderboard } from "@/lib/scoring";
import { DRAFT_START_TIME } from "@/types";

export async function GET() {
  const now = new Date();
  const isDraftStarted = now >= DRAFT_START_TIME;

  const [predictionsRes, actualPicksRes] = await Promise.all([
    supabase
      .from("predictions")
      .select("*")
      .order("created_at", { ascending: true }),
    supabase
      .from("actual_picks")
      .select("*")
      .order("pick_number", { ascending: true }),
  ]);

  if (predictionsRes.error) {
    return NextResponse.json(
      { error: predictionsRes.error.message },
      { status: 500 }
    );
  }
  if (actualPicksRes.error) {
    return NextResponse.json(
      { error: actualPicksRes.error.message },
      { status: 500 }
    );
  }

  const predictions = predictionsRes.data.map((row) => ({
    id: row.id,
    playerName: row.player_name,
    picks: row.picks,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

  const actualPicks = actualPicksRes.data.map((row) => ({
    pickNumber: row.pick_number,
    prospectId: row.prospect_id,
    announcedAt: row.announced_at,
  }));

  if (!isDraftStarted) {
    const entries = predictions.map((p) => ({
      id: p.id,
      playerName: p.playerName,
      score: 0,
      maxPossible: 320,
      picksScored: 0,
      totalPicks: 32,
      submittedAt: p.createdAt,
    }));
    return NextResponse.json({
      leaderboard: entries,
      isDraftStarted,
      totalActualPicks: 0,
    });
  }

  const leaderboard = buildLeaderboard(predictions, actualPicks);

  return NextResponse.json({
    leaderboard,
    isDraftStarted,
    totalActualPicks: actualPicks.length,
  });
}
