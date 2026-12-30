-- Physics question repository: preserve source PDFs, question crops, diagrams and solution-method tags.

alter table public.question_bank_papers
  add column if not exists source_resource_id uuid
  references public.course_resources(id) on delete set null;

alter table public.question_bank_questions
  add column if not exists source_page integer,
  add column if not exists question_format text not null default 'transcribed',
  add column if not exists assets jsonb not null default '[]'::jsonb,
  add column if not exists method_tags text[] not null default '{}'::text[];

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'question_bank_questions_source_page_check'
      and conrelid = 'public.question_bank_questions'::regclass
  ) then
    alter table public.question_bank_questions
      add constraint question_bank_questions_source_page_check
      check (source_page is null or source_page > 0);
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'question_bank_questions_question_format_check'
      and conrelid = 'public.question_bank_questions'::regclass
  ) then
    alter table public.question_bank_questions
      add constraint question_bank_questions_question_format_check
      check (question_format in ('transcribed','image','hybrid'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conname = 'question_bank_questions_assets_array_check'
      and conrelid = 'public.question_bank_questions'::regclass
  ) then
    alter table public.question_bank_questions
      add constraint question_bank_questions_assets_array_check
      check (jsonb_typeof(assets) = 'array');
  end if;
end $$;

create unique index if not exists question_bank_papers_source_resource_uidx
  on public.question_bank_papers(source_resource_id)
  where source_resource_id is not null;

create index if not exists question_bank_questions_topic_subtopic_idx
  on public.question_bank_questions(topic, subtopic);

create index if not exists question_bank_questions_review_status_idx
  on public.question_bank_questions(review_status);

comment on column public.question_bank_papers.source_resource_id is
  'Optional link to the original uploaded course PDF in course_resources.';

comment on column public.question_bank_questions.source_page is
  'Page number in the original source PDF.';

comment on column public.question_bank_questions.question_format is
  'How the original question is preserved: editable transcription, image, or hybrid.';

comment on column public.question_bank_questions.assets is
  'Array of private Storage assets for original question crops, diagrams, graphs, and other visual material.';

comment on column public.question_bank_questions.method_tags is
  'Optional solution-method tags such as algebraic, diagram-based, graph interpretation, derivation, or numerical.';
