create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now()
);

create table if not exists public.app_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  preferred_split text not null default 'Upper / Lower',
  rest_timer_seconds integer not null default 120,
  auto_progression boolean not null default true,
  deload_sensitivity text not null default 'Balanced',
  preferred_language text not null default 'en',
  updated_at timestamptz not null default now()
);

create table if not exists public.goals (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  target text not null,
  progress integer not null default 0 check (progress >= 0 and progress <= 100),
  created_at timestamptz not null default now()
);

create table if not exists public.workout_sessions (
  id text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  date date not null,
  duration_minutes integer not null,
  focus text not null,
  energy text not null,
  notes text not null default '',
  exercises jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.app_settings enable row level security;
alter table public.goals enable row level security;
alter table public.workout_sessions enable row level security;

create policy "profiles_select_own" on public.profiles
for select to authenticated using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
for insert to authenticated with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
for update to authenticated using (auth.uid() = id);

create policy "settings_select_own" on public.app_settings
for select to authenticated using (auth.uid() = user_id);
create policy "settings_insert_own" on public.app_settings
for insert to authenticated with check (auth.uid() = user_id);
create policy "settings_update_own" on public.app_settings
for update to authenticated using (auth.uid() = user_id);

create policy "goals_select_own" on public.goals
for select to authenticated using (auth.uid() = user_id);
create policy "goals_insert_own" on public.goals
for insert to authenticated with check (auth.uid() = user_id);
create policy "goals_update_own" on public.goals
for update to authenticated using (auth.uid() = user_id);

create policy "sessions_select_own" on public.workout_sessions
for select to authenticated using (auth.uid() = user_id);
create policy "sessions_insert_own" on public.workout_sessions
for insert to authenticated with check (auth.uid() = user_id);
create policy "sessions_update_own" on public.workout_sessions
for update to authenticated using (auth.uid() = user_id);
