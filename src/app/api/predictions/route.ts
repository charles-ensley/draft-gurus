import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { DRAFT_START_TIME } from "@/types";

export async function GET() {
  const { data, error } = await supabase
    .from("predictions")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const now = new Date();
  const isDraftStarted = now >= DRAFT_START_TIME;

  const predictions = data.map((row) => ({
    id: row.id,
    playerName: row.player_name,
    picks: isDraftStarted ? row.picks : [],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  }));

  return NextResponse.json({ predictions, isDraftStarted });
}

export async function POST(request: NextRequest) {
  const now = new Date();
  if (now >= DRAFT_START_TIME) {
    return NextResponse.json(
      { error: "Predictions are locked. The draft has started." },
      { status: 403 }
    );
  }

  const body = await request.json();
  const { playerName, picks } = body;

  if (!playerName || !picks || !Array.isArray(picks) || picks.length !== 32) {
    return NextResponse.json(
      { error: "Must provide playerName and exactly 32 picks." },
      { status: 400 }
    );
  }

  const { data: existing } = await supabase
    .from("predictions")
    .select("id")
    .eq("player_name", playerName)
    .maybeSingle();

  if (existing) {
    const { data, error } = await supabase
      .from("predictions")
      .update({ picks, updated_at: new Date().toISOString() })
      .eq("id", existing.id)
      .select()
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
    return NextResponse.json({
      prediction: {
        id: data.id,
        playerName: data.player_name,
        picks: data.picks,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      },
      updated: true,
    });
  }

  const { data, error } = await supabase
    .from("predictions")
    .insert({ player_name: playerName, picks })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json(
    {
      prediction: {
        id: data.id,
        playerName: data.player_name,
        picks: data.picks,
        createdAt: data.created_at,
        updatedAt: data.updated_at,
      },
      updated: false,
    },
    { status: 201 }
  );
}
