-- Learning project schema. Run this in the Supabase SQL Editor.
-- This open policy lets the unauthenticated demo perform CRUD from the browser.
-- Use only non-sensitive portfolio examples in this project.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  summary text not null,
  kind text not null default 'Learning project',
  role text not null default '',
  learning text not null default '',
  tools text[] not null default '{}',
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
grant select, insert, update, delete on public.projects to anon, authenticated;

drop policy if exists "Public demo can manage projects" on public.projects;
create policy "Public demo can manage projects"
on public.projects
for all
to anon, authenticated
using (true)
with check (true);

insert into public.projects (title, summary, kind, role, learning, tools)
values
  ('Industrial Equipment Project Experience', 'An anonymized view of technical sales and project coordination for industrial equipment.', 'Professional experience', 'Specification review, technical and commercial proposals, stakeholder coordination, and delivery follow-up.', 'Engineering context and clear communication support coordination across project stakeholders.', array['Engineering', 'Technical sales', 'Project coordination']),
  ('Hydrogen & Cryogenic Technology', 'Experience related to hydrogen facilities and cryogenic high-pressure equipment.', 'Professional experience', 'Equipment investment and purchasing review, P&ID and HAZOP review, and development-related work.', 'Considering technical requirements and commercial context together.', array['Hydrogen', 'Cryogenic equipment', 'P&ID']),
  ('Sales Data Analytics', 'A learning project exploring clear summaries for sales and shipment patterns.', 'Learning project', 'Practice data cleanup, analysis, and reporting with synthetic or approved anonymized data.', 'Explore how clear summaries can support business review and decision-making.', array['Excel', 'Power BI']);
