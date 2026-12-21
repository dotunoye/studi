create table if not exists public.study_state (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.study_state enable row level security;

revoke all on table public.study_state from anon, authenticated;
grant select, insert, update on table public.study_state to authenticated;

drop policy if exists "Users can read their study state" on public.study_state;
create policy "Users can read their study state"
  on public.study_state for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can insert their study state" on public.study_state;
create policy "Users can insert their study state"
  on public.study_state for insert to authenticated
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their study state" on public.study_state;
create policy "Users can update their study state"
  on public.study_state for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
