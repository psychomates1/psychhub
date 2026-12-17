-- PSYCHHUB Supabase setup for project ixjsuzufxarrwopiqznf
-- Run in Supabase Dashboard > SQL Editor. Review existing policies before running on a live database.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.user_roles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'student' check (role in ('student','moderator','admin')),
  created_at timestamptz not null default now()
);
create table if not exists public.resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'other',
  author text,
  semester integer check (semester between 1 and 8),
  subject text,
  file_path text,
  external_url text,
  cover_image_path text,
  status text not null default 'pending' check (status in ('pending','published','rejected','archived')),
  uploaded_by uuid references auth.users(id) on delete set null,
  approved_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.resource_submissions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  category text not null default 'other',
  semester integer check (semester between 1 and 8),
  subject text,
  file_path text not null,
  submitted_by uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  reviewer_note text,
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.community_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  post_type text not null default 'discussion',
  author_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending','published','rejected','hidden')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  location text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  status text not null default 'draft' check (status in ('draft','published','cancelled')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create table if not exists public.content_reports (
  id uuid primary key default gen_random_uuid(),
  target_type text not null check (target_type in ('community_post','resource','event')),
  target_id uuid not null,
  reporter_id uuid not null references auth.users(id) on delete cascade,
  reason text not null,
  details text,
  status text not null default 'pending' check (status in ('pending','resolved','dismissed')),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

-- Add columns used by the existing site if an earlier version of a table exists.
alter table public.profiles add column if not exists display_name text;
alter table public.profiles add column if not exists updated_at timestamptz not null default now();
alter table public.user_roles add column if not exists role text not null default 'student';
alter table public.resources add column if not exists description text;
alter table public.resources add column if not exists category text not null default 'other';
alter table public.resources add column if not exists author text;
alter table public.resources add column if not exists semester integer;
alter table public.resources add column if not exists subject text;
alter table public.resources add column if not exists file_path text;
alter table public.resources add column if not exists external_url text;
alter table public.resources add column if not exists cover_image_path text;
alter table public.resources add column if not exists status text not null default 'pending';
alter table public.resources add column if not exists uploaded_by uuid references auth.users(id) on delete set null;
alter table public.resources add column if not exists approved_by uuid references auth.users(id) on delete set null;
alter table public.resources add column if not exists created_at timestamptz not null default now();
alter table public.resources add column if not exists updated_at timestamptz not null default now();
alter table public.resource_submissions add column if not exists title text;
alter table public.resource_submissions add column if not exists description text;
alter table public.resource_submissions add column if not exists category text default 'other';
alter table public.resource_submissions add column if not exists semester integer;
alter table public.resource_submissions add column if not exists subject text;
alter table public.resource_submissions add column if not exists file_path text;
alter table public.resource_submissions add column if not exists submitted_by uuid references auth.users(id) on delete cascade;
alter table public.resource_submissions add column if not exists status text not null default 'pending';
alter table public.resource_submissions add column if not exists created_at timestamptz not null default now();
alter table public.resource_submissions add column if not exists reviewer_note text;
alter table public.resource_submissions add column if not exists reviewed_by uuid references auth.users(id) on delete set null;
alter table public.resource_submissions add column if not exists reviewed_at timestamptz;
alter table public.community_posts add column if not exists title text;
alter table public.community_posts add column if not exists body text;
alter table public.community_posts add column if not exists post_type text default 'discussion';
alter table public.community_posts add column if not exists author_id uuid references auth.users(id) on delete cascade;
alter table public.community_posts add column if not exists status text not null default 'pending';
alter table public.community_posts add column if not exists created_at timestamptz not null default now();
alter table public.community_posts add column if not exists updated_at timestamptz not null default now();
alter table public.events add column if not exists title text;
alter table public.events add column if not exists description text;
alter table public.events add column if not exists location text;
alter table public.events add column if not exists starts_at timestamptz;
alter table public.events add column if not exists ends_at timestamptz;
alter table public.events add column if not exists status text not null default 'draft';
alter table public.events add column if not exists created_by uuid references auth.users(id) on delete set null;
alter table public.events add column if not exists created_at timestamptz not null default now();

create index if not exists resources_status_created_idx on public.resources(status, created_at desc);
create index if not exists submissions_owner_created_idx on public.resource_submissions(submitted_by, created_at desc);
create index if not exists submissions_status_created_idx on public.resource_submissions(status, created_at);
create index if not exists community_status_created_idx on public.community_posts(status, created_at desc);
create index if not exists events_status_start_idx on public.events(status, starts_at);
create index if not exists reports_status_created_idx on public.content_reports(status, created_at);

create or replace function public.psychhub_is_staff()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role in ('admin','moderator')
  );
$$;

create or replace function public.psychhub_is_admin()
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.psychhub_new_user_profile()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, nullif(trim(new.raw_user_meta_data->>'display_name'), ''))
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role)
  values (new.id, 'student')
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists psychhub_auth_user_created on auth.users;
create trigger psychhub_auth_user_created
after insert on auth.users for each row
execute procedure public.psychhub_new_user_profile();

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.resources enable row level security;
alter table public.resource_submissions enable row level security;
alter table public.community_posts enable row level security;
alter table public.events enable row level security;
alter table public.content_reports enable row level security;

-- Remove only policies owned by this setup before recreating them.
drop policy if exists profiles_read_own on public.profiles;
drop policy if exists profiles_insert_own on public.profiles;
drop policy if exists profiles_update_own on public.profiles;
create policy profiles_read_own on public.profiles for select to authenticated
using (id = auth.uid() or public.psychhub_is_staff());
create policy profiles_insert_own on public.profiles for insert to authenticated
with check (id = auth.uid());
create policy profiles_update_own on public.profiles for update to authenticated
using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists user_roles_read_own_or_staff on public.user_roles;
create policy user_roles_read_own_or_staff on public.user_roles for select to authenticated
using (user_id = auth.uid() or public.psychhub_is_staff());

drop policy if exists resources_read_published on public.resources;
drop policy if exists resources_staff_insert on public.resources;
drop policy if exists resources_staff_update on public.resources;
drop policy if exists resources_staff_delete on public.resources;
create policy resources_read_published on public.resources for select to anon, authenticated
using (status = 'published' or public.psychhub_is_staff());
create policy resources_staff_insert on public.resources for insert to authenticated
with check (public.psychhub_is_staff());
create policy resources_staff_update on public.resources for update to authenticated
using (public.psychhub_is_staff()) with check (public.psychhub_is_staff());
create policy resources_staff_delete on public.resources for delete to authenticated
using (public.psychhub_is_staff());

drop policy if exists submissions_insert_own on public.resource_submissions;
drop policy if exists submissions_read_own_or_staff on public.resource_submissions;
drop policy if exists submissions_staff_update on public.resource_submissions;
drop policy if exists submissions_staff_delete on public.resource_submissions;
create policy submissions_insert_own on public.resource_submissions for insert to authenticated
with check (submitted_by = auth.uid() and status = 'pending');
create policy submissions_read_own_or_staff on public.resource_submissions for select to authenticated
using (submitted_by = auth.uid() or public.psychhub_is_staff());
create policy submissions_staff_update on public.resource_submissions for update to authenticated
using (public.psychhub_is_staff()) with check (public.psychhub_is_staff());
create policy submissions_staff_delete on public.resource_submissions for delete to authenticated
using (public.psychhub_is_staff());

drop policy if exists community_read_published_or_staff on public.community_posts;
drop policy if exists community_insert_pending_own on public.community_posts;
drop policy if exists community_staff_update on public.community_posts;
drop policy if exists community_staff_delete on public.community_posts;
create policy community_read_published_or_staff on public.community_posts for select to anon, authenticated
using (status = 'published' or public.psychhub_is_staff() or author_id = auth.uid());
create policy community_insert_pending_own on public.community_posts for insert to authenticated
with check (author_id = auth.uid() and status = 'pending');
create policy community_staff_update on public.community_posts for update to authenticated
using (public.psychhub_is_staff()) with check (public.psychhub_is_staff());
create policy community_staff_delete on public.community_posts for delete to authenticated
using (public.psychhub_is_staff());

drop policy if exists events_read_published on public.events;
drop policy if exists events_staff_insert on public.events;
drop policy if exists events_staff_update on public.events;
drop policy if exists events_staff_delete on public.events;
create policy events_read_published on public.events for select to anon, authenticated
using (status = 'published' or public.psychhub_is_staff());
create policy events_staff_insert on public.events for insert to authenticated
with check (public.psychhub_is_staff());
create policy events_staff_update on public.events for update to authenticated
using (public.psychhub_is_staff()) with check (public.psychhub_is_staff());
create policy events_staff_delete on public.events for delete to authenticated
using (public.psychhub_is_staff());

drop policy if exists reports_submit_own on public.content_reports;
drop policy if exists reports_read_own_or_staff on public.content_reports;
drop policy if exists reports_staff_update on public.content_reports;
drop policy if exists reports_staff_delete on public.content_reports;
create policy reports_submit_own on public.content_reports for insert to authenticated
with check (reporter_id = auth.uid() and status = 'pending');
create policy reports_read_own_or_staff on public.content_reports for select to authenticated
using (reporter_id = auth.uid() or public.psychhub_is_staff());
create policy reports_staff_update on public.content_reports for update to authenticated
using (public.psychhub_is_staff()) with check (public.psychhub_is_staff());
create policy reports_staff_delete on public.content_reports for delete to authenticated
using (public.psychhub_is_staff());

-- Private student uploads; published study resources remain private and use signed URLs.
insert into storage.buckets (id, name, public, file_size_limit)
values
 ('study-resources','study-resources',false,26214400),
 ('student-uploads','student-uploads',false,20971520),
 ('public-assets','public-assets',true,5242880)
on conflict (id) do update set public=excluded.public, file_size_limit=excluded.file_size_limit;

drop policy if exists study_resources_read_published_or_staff on storage.objects;
drop policy if exists study_resources_staff_insert on storage.objects;
drop policy if exists study_resources_staff_update on storage.objects;
drop policy if exists study_resources_staff_delete on storage.objects;
create policy study_resources_read_published_or_staff on storage.objects for select to anon, authenticated
using (bucket_id='study-resources' and (
  public.psychhub_is_staff() or exists (
    select 1 from public.resources r where r.file_path=name and r.status='published'
  )
));
create policy study_resources_staff_insert on storage.objects for insert to authenticated
with check (bucket_id='study-resources' and public.psychhub_is_staff());
create policy study_resources_staff_update on storage.objects for update to authenticated
using (bucket_id='study-resources' and public.psychhub_is_staff())
with check (bucket_id='study-resources' and public.psychhub_is_staff());
create policy study_resources_staff_delete on storage.objects for delete to authenticated
using (bucket_id='study-resources' and public.psychhub_is_staff());

drop policy if exists student_uploads_insert_own on storage.objects;
drop policy if exists student_uploads_read_own_or_staff on storage.objects;
drop policy if exists student_uploads_delete_own_or_staff on storage.objects;
create policy student_uploads_insert_own on storage.objects for insert to authenticated
with check (bucket_id='student-uploads' and (storage.foldername(name))[1]=auth.uid()::text);
create policy student_uploads_read_own_or_staff on storage.objects for select to authenticated
using (bucket_id='student-uploads' and ((storage.foldername(name))[1]=auth.uid()::text or public.psychhub_is_staff()));
create policy student_uploads_delete_own_or_staff on storage.objects for delete to authenticated
using (bucket_id='student-uploads' and ((storage.foldername(name))[1]=auth.uid()::text or public.psychhub_is_staff()));

drop policy if exists public_assets_read on storage.objects;
drop policy if exists public_assets_staff_insert on storage.objects;
drop policy if exists public_assets_staff_update on storage.objects;
drop policy if exists public_assets_staff_delete on storage.objects;
create policy public_assets_read on storage.objects for select to anon, authenticated
using (bucket_id='public-assets');
create policy public_assets_staff_insert on storage.objects for insert to authenticated
with check (bucket_id='public-assets' and public.psychhub_is_staff());
create policy public_assets_staff_update on storage.objects for update to authenticated
using (bucket_id='public-assets' and public.psychhub_is_staff())
with check (bucket_id='public-assets' and public.psychhub_is_staff());
create policy public_assets_staff_delete on storage.objects for delete to authenticated
using (bucket_id='public-assets' and public.psychhub_is_staff());

-- After the first account is registered and email-confirmed, promote it using the SQL in SETUP.md.
