-- vercel_pro/supabase/prompt_schema.sql
-- Production-grade Prompt Registry

create table if not exists prompts (
  id text primary key,
  name text not null,
  category text not null,
  version int not null,
  role text check (role in ('system', 'developer')) not null,
  content text not null,
  hash text not null,
  tags text[],
  active boolean default true,
  created_at timestamp with time zone default now()
);

-- Index for unique version pinning
create unique index if not exists prompts_version_idx on prompts (id, version);

-- RLS: Only authenticated users can read prompts (or public if required)
alter table prompts enable row level security;

create policy "Enable read access for all users" on prompts
  for select using (true);

-- Utility to get latest version (optional)
create or replace view latest_prompts as
select distinct on (id) *
from prompts
order by id, version desc;
