-- AURORA DATABASE SETUP SCRIPT
-- Run this in your Supabase SQL Editor (https://supabase.com/dashboard/project/_/sql)

-- 1. Enable necessary extensions
create extension if not exists "uuid-ossp";

-- 2. Create PROFILES table
create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  auth_user_id uuid unique not null references auth.users(id) on delete cascade,
  name text not null,
  age integer,
  gender text,
  height_cm integer,
  weight_kg integer,
  activity_level text,
  wake_up_time time,
  bed_time time,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 3. Create USER GOALS table
create table if not exists public.user_goals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  goal_type text not null,
  created_at timestamp with time zone default now()
);

-- 4. Create USER PREFERENCES table
create table if not exists public.user_preferences (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique not null references public.profiles(id) on delete cascade,
  hydration_reminders boolean default true,
  sleep_reminders boolean default true,
  habit_reminders boolean default true,
  daily_insights boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 5. Create HYDRATION LOGS table
create table if not exists public.hydration_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount_ml integer not null,
  logged_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

-- 6. Create SLEEP LOGS table
create table if not exists public.sleep_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  sleep_start timestamp with time zone,
  sleep_end timestamp with time zone,
  duration_minutes integer,
  created_at timestamp with time zone default now()
);

-- 7. Create HABITS table
create table if not exists public.habits (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  frequency text default 'daily',
  is_active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 8. Create HABIT LOGS table
create table if not exists public.habit_logs (
  id uuid primary key default uuid_generate_v4(),
  habit_id uuid not null references public.habits(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  status text not null,
  logged_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

-- 9. Create NUTRITION LOGS table
create table if not exists public.nutrition_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  meal_type text not null,
  meal_name text,
  calories integer,
  protein integer,
  carbohydrates integer,
  fat integer,
  logged_at timestamp with time zone default now(),
  created_at timestamp with time zone default now()
);

-- 10. Create DAILY INSIGHTS table
create table if not exists public.daily_insights (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  insight text not null,
  created_at timestamp with time zone default now()
);

-- 11. Create STREAKS table
create table if not exists public.streaks (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  streak_type text not null,
  current_streak integer default 0,
  longest_streak integer default 0,
  updated_at timestamp with time zone default now()
);

-- ENABLE ROW LEVEL SECURITY (RLS)
alter table public.profiles enable row level security;
alter table public.user_goals enable row level security;
alter table public.user_preferences enable row level security;
alter table public.hydration_logs enable row level security;
alter table public.sleep_logs enable row level security;
alter table public.habits enable row level security;
alter table public.habit_logs enable row level security;
alter table public.nutrition_logs enable row level security;
alter table public.daily_insights enable row level security;
alter table public.streaks enable row level security;

-- CREATE RLS POLICIES
-- Profiles: Users can only see/edit their own profile
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = auth_user_id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = auth_user_id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = auth_user_id);

-- Other tables: Access controlled via user_id link to profile
-- Note: Using auth.uid() directly against auth_user_id in profiles via subquery for security
create policy "Users can manage own goals" on public.user_goals for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own preferences" on public.user_preferences for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own hydration" on public.hydration_logs for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own sleep" on public.sleep_logs for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own habits" on public.habits for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own habit logs" on public.habit_logs for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own nutrition" on public.nutrition_logs for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own insights" on public.daily_insights for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));
create policy "Users can manage own streaks" on public.streaks for all using (user_id in (select id from public.profiles where auth_user_id = auth.uid()));

-- Create indexes for performance
create index if not exists idx_profiles_auth_user_id on public.profiles(auth_user_id);
create index if not exists idx_hydration_user_logged on public.hydration_logs(user_id, logged_at);
create index if not exists idx_sleep_user_created on public.sleep_logs(user_id, created_at);
create index if not exists idx_habits_user on public.habits(user_id);
create index if not exists idx_habit_logs_habit on public.habit_logs(habit_id);
create index if not exists idx_nutrition_user_logged on public.nutrition_logs(user_id, logged_at);
