-- Add configurable academic semesters, pricing options, and free-access flags.
alter table public.courses
  add column if not exists is_free boolean not null default false;

alter table public.course_resources
  add column if not exists is_free boolean not null default false;

create table if not exists public.academic_semesters (
  id uuid primary key default gen_random_uuid(),
  academic_year integer not null,
  semester_number smallint not null check (semester_number in (1,2)),
  label text generated always as ('Semester ' || semester_number::text) stored,
  starts_on date,
  ends_on date,
  is_active boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (academic_year, semester_number),
  check (ends_on is null or starts_on is null or ends_on >= starts_on)
);

create table if not exists public.course_pricing_options (
  id uuid primary key default gen_random_uuid(),
  course_id uuid references public.courses(id) on delete cascade,
  course_count smallint,
  plan_type text not null check (plan_type in ('monthly','three_months','semester','installment')),
  duration_months smallint not null check (duration_months in (1,3,4,6)),
  installment_count smallint not null default 1 check (installment_count in (1,2,3)),
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'ZMW',
  is_available boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check ((course_id is not null and course_count is null) or (course_id is null and course_count between 1 and 5)),
  check ((plan_type = 'installment' and installment_count in (2,3)) or (plan_type <> 'installment' and installment_count = 1)),
  unique nulls not distinct (course_id, course_count, plan_type, installment_count, currency)
);

alter table public.academic_semesters enable row level security;
alter table public.course_pricing_options enable row level security;

drop policy if exists "Admins manage academic semesters" on public.academic_semesters;
create policy "Admins manage academic semesters" on public.academic_semesters
  for all to authenticated using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "Students view active academic semesters" on public.academic_semesters;
create policy "Students view active academic semesters" on public.academic_semesters
  for select to authenticated using (is_active = true);

drop policy if exists "Admins manage course pricing options" on public.course_pricing_options;
create policy "Admins manage course pricing options" on public.course_pricing_options
  for all to authenticated using ((select public.is_admin()))
  with check ((select public.is_admin()));

drop policy if exists "Students view available course pricing options" on public.course_pricing_options;
create policy "Students view available course pricing options" on public.course_pricing_options
  for select to authenticated using (
    is_available = true and (
      (course_id is not null and exists (
        select 1 from public.courses c where c.id = course_id and c.is_published = true
      )) or course_count is not null
    )
  );

grant select, insert, update, delete on public.academic_semesters to authenticated;
grant select, insert, update, delete on public.course_pricing_options to authenticated;

drop policy if exists "Subscribed students view published course resources" on public.course_resources;
create policy "Subscribed students view published course resources" on public.course_resources
  for select to authenticated using (
    (is_published = true and is_free = true)
    or (
      is_published = true and exists (
        select 1 from public.subscriptions s
        where s.course_id = course_resources.course_id
          and s.student_id = (select auth.uid())
          and s.status = 'active'
          and (s.start_date is null or s.start_date <= now())
          and (s.end_date is null or s.end_date > now())
      )
    )
    or (select public.is_admin())
  );
