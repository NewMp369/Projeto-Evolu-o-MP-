-- Projeto Evolução 2.0 — personal workspace foundation.
-- Run only in a NEW Supabase project after reviewing the SQL.
-- No service_role key belongs in the browser.

create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  kind text not null default 'personal' check (kind in ('personal')),
  owner_user_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists one_personal_workspace_per_owner
  on public.workspaces(owner_user_id) where kind = 'personal';

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'owner' check (role in ('owner')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create table if not exists public.sync_records (
  id uuid primary key,
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  owner_user_id uuid not null references auth.users(id) on delete restrict,
  pillar text not null check (pillar in ('body','mind','spirit','finance','personal','shared')),
  record_type text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'active' check (status in ('active','archived')),
  version bigint not null default 1 check (version > 0),
  deleted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (workspace_id, record_type, id),
  constraint sync_records_owner_matches_workspace foreign key (workspace_id, owner_user_id)
    references public.workspace_members(workspace_id, user_id) on delete cascade
);

create index if not exists sync_records_owner_updated_idx on public.sync_records(owner_user_id, updated_at desc);
create index if not exists sync_records_workspace_pillar_idx on public.sync_records(workspace_id, pillar, updated_at desc);

alter table public.workspaces enable row level security;
alter table public.workspace_members enable row level security;
alter table public.sync_records enable row level security;

-- Users can see only their own personal workspace and membership.
create policy "workspace_select_owner" on public.workspaces
  for select to authenticated using (owner_user_id = auth.uid());

create policy "membership_select_self" on public.workspace_members
  for select to authenticated using (user_id = auth.uid());

create policy "records_select_owner" on public.sync_records
  for select to authenticated using (owner_user_id = auth.uid() and exists (
    select 1 from public.workspace_members m
    where m.workspace_id = sync_records.workspace_id and m.user_id = auth.uid() and m.role = 'owner'
  ));

create policy "records_insert_owner" on public.sync_records
  for insert to authenticated with check (owner_user_id = auth.uid() and exists (
    select 1 from public.workspace_members m
    where m.workspace_id = sync_records.workspace_id and m.user_id = auth.uid() and m.role = 'owner'
  ));

create policy "records_update_owner" on public.sync_records
  for update to authenticated using (owner_user_id = auth.uid() and exists (
    select 1 from public.workspace_members m
    where m.workspace_id = sync_records.workspace_id and m.user_id = auth.uid() and m.role = 'owner'
  )) with check (owner_user_id = auth.uid() and exists (
    select 1 from public.workspace_members m
    where m.workspace_id = sync_records.workspace_id and m.user_id = auth.uid() and m.role = 'owner'
  ));

-- Client-side hard deletes are intentionally not granted. A delete is first represented
-- as a versioned tombstone so stale devices cannot resurrect archived records.

-- Workspace creation is performed by this narrowly scoped function, never by a service key in the client.
create or replace function public.create_personal_workspace(workspace_name text default 'Meu Projeto Evolução')
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  new_workspace_id uuid;
  current_user_id uuid := auth.uid();
begin
  if current_user_id is null then
    raise exception 'Authentication required';
  end if;
  if exists (select 1 from public.workspaces w where w.owner_user_id = current_user_id and w.kind = 'personal') then
    select w.id into new_workspace_id from public.workspaces w where w.owner_user_id = current_user_id and w.kind = 'personal' limit 1;
    return new_workspace_id;
  end if;
  insert into public.workspaces(name, kind, owner_user_id)
  values (left(coalesce(nullif(trim(workspace_name), ''), 'Meu Projeto Evolução'), 80), 'personal', current_user_id)
  returning id into new_workspace_id;
  insert into public.workspace_members(workspace_id, user_id, role)
  values (new_workspace_id, current_user_id, 'owner');
  return new_workspace_id;
end;
$$;

revoke all on function public.create_personal_workspace(text) from public;
grant execute on function public.create_personal_workspace(text) to authenticated;

-- Explicitly keep direct table mutations limited to RLS-governed authenticated users.
grant select on public.workspaces, public.workspace_members to authenticated;
grant select, insert, update on public.sync_records to authenticated;
