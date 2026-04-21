import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "draft-gurus-admin-2026";

function isAuthorized(request: NextRequest): boolean {
  const auth = request.headers.get("x-admin-secret");
  return auth === ADMIN_SECRET;
}

export async function GET() {
  const { data, error } = await supabase
    .from("actual_picks")
    .select("*")
    .order("pick_number", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const actualPicks = data.map((row) => ({
    pickNumber: row.pick_number,
    prospectId: row.prospect_id,
    announcedAt: row.announced_at,
  }));

  return NextResponse.json({ actualPicks });
}

export async function POST(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { pickNumber, prospectId } = body;

  if (!pickNumber || !prospectId) {
    return NextResponse.json(
      { error: "Must provide pickNumber and prospectId." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("actual_picks")
    .upsert(
      {
        pick_number: pickNumber,
        prospect_id: prospectId,
        announced_at: new Date().toISOString(),
      },
      { onConflict: "pick_number" }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    actualPick: {
      pickNumber: data.pick_number,
      prospectId: data.prospect_id,
      announcedAt: data.announced_at,
    },
  });
}

export async function DELETE(request: NextRequest) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const pickNumber = searchParams.get("pickNumber");

  if (!pickNumber) {
    return NextResponse.json(
      { error: "Must provide pickNumber." },
      { status: 400 }
    );
  }

  const { error } = await supabase
    .from("actual_picks")
    .delete()
    .eq("pick_number", parseInt(pickNumber));

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
