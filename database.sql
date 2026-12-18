create table public.restoration_jobs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  preset text not null,
  source_public_id text not null,
  original_url text not null,
  result_url text not null,
  created_at timestamptz not null default now()
);

alter table public.restoration_jobs enable row level security;

revoke all on table public.restoration_jobs from anon, authenticated;
grant select, insert, delete on table public.restoration_jobs to authenticated;

create policy "Users can view their own restoration jobs." on public.restoration_jobs for select to authenticated using ((select auth.uid()) = user_id);
create policy "Users can create their own restoration jobs." on public.restoration_jobs for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Users can delete their own restoration jobs." on public.restoration_jobs for delete to authenticated using ((select auth.uid()) = user_id);
