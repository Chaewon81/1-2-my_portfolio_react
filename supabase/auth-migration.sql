-- Run once in the Supabase SQL Editor to enable the login bonus on an
-- existing project database. It preserves existing rows and makes them read-only.
alter table public.projects
  add column if not exists user_id uuid references auth.users(id) on delete cascade;

alter table public.projects enable row level security;
grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

drop policy if exists "Public demo can manage projects" on public.projects;
drop policy if exists "Anyone can view projects" on public.projects;
drop policy if exists "Users can add their projects" on public.projects;
drop policy if exists "Users can update their projects" on public.projects;
drop policy if exists "Users can delete their projects" on public.projects;

create policy "Anyone can view projects"
on public.projects for select to anon, authenticated using (true);

create policy "Users can add their projects"
on public.projects for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "Users can update their projects"
on public.projects for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "Users can delete their projects"
on public.projects for delete to authenticated
using ((select auth.uid()) = user_id);
