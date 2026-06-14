-- AURORA DATABASE CACHE & PERMISSION REPAIR SCRIPT
-- Run this in your Supabase SQL Editor to fix the 'PGRST205' (Schema Cache) error.

-- 1. Grant necessary permissions on the public schema
grant usage on schema public to postgres, anon, authenticated, service_role;
grant all privileges on all tables in schema public to postgres, anon, authenticated, service_role;
grant all privileges on all sequences in schema public to postgres, anon, authenticated, service_role;
grant all privileges on all functions in schema public to postgres, anon, authenticated, service_role;

-- 2. Force PostgREST to reload the schema cache
-- This is the direct command to tell Supabase's API to look for your new tables.
notify pgrst, 'reload schema';

-- 3. Ensure RLS is active but has a bypass for testing if needed (optional, but good for debug)
-- We already have policies, but let's make sure the cache sees them.
alter table public.profiles enable row level security;

-- 4. Final verification: Check if the table exists in the current session
do $$
begin
  if not exists (select from pg_tables where schemaname = 'public' and tablename = 'profiles') then
    raise notice 'Table public.profiles still not found!';
  else
    raise notice 'Table public.profiles is correctly visible.';
  end if;
end $$;
