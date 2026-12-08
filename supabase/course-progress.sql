-- Spanish A1 course: cloud copy of each learner's progress (its own Supabase project, separate from VocApp).
-- Paste into Supabase → SQL Editor → Run. Safe to run again.
--
-- One row per user and course, holding the course's saved progress as JSON
-- (the same keys the pages keep in localStorage: u01:done2, u01:srs, …).
-- The site merges it with the device's own progress, so nothing done on either side is lost.

create table if not exists public.course_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  course text not null default 'spanish-a1',
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, course)
);

-- Each user can only see and change their own progress.
alter table public.course_progress enable row level security;

drop policy if exists "own course progress" on public.course_progress;
create policy "own course progress" on public.course_progress
  for all
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

grant select, insert, update, delete on public.course_progress to authenticated;
