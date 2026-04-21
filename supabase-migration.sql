-- Draft Gurus: Predict the Pick
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard)

-- Predictions submitted by users
create table if not exists predictions (
  id uuid primary key default gen_random_uuid(),
  player_name text not null,
  picks jsonb not null,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Actual draft results entered by admin
create table if not exists actual_picks (
  pick_number integer primary key check (pick_number between 1 and 32),
  prospect_id text not null,
  announced_at timestamptz default now()
);

-- Index for leaderboard queries
create index if not exists idx_predictions_player_name on predictions(player_name);
create index if not exists idx_predictions_created_at on predictions(created_at);

-- Enable realtime for both tables
alter publication supabase_realtime add table predictions;
alter publication supabase_realtime add table actual_picks;

-- Row Level Security
alter table predictions enable row level security;
alter table actual_picks enable row level security;

-- Anyone can insert predictions
create policy "Anyone can insert predictions"
  on predictions for insert
  with check (true);

-- Anyone can read predictions (visibility logic handled in app)
create policy "Anyone can read predictions"
  on predictions for select
  using (true);

-- Anyone can update their own predictions (matched by player_name)
create policy "Anyone can update predictions"
  on predictions for update
  using (true);

-- Anyone can read actual picks
create policy "Anyone can read actual picks"
  on actual_picks for select
  using (true);

-- Anyone can insert actual picks (admin auth handled in app via ADMIN_SECRET)
create policy "Admin can insert actual picks"
  on actual_picks for insert
  with check (true);

-- Anyone can update actual picks (admin auth handled in app)
create policy "Admin can update actual picks"
  on actual_picks for update
  using (true);

-- Allow delete on actual picks for corrections
create policy "Admin can delete actual picks"
  on actual_picks for delete
  using (true);
