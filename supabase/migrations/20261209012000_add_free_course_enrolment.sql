create or replace function public.enrol_in_free_course(p_course_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  v_user_id uuid := auth.uid();
  v_subscription_id uuid;
begin
  if v_user_id is null then
    raise exception 'Please sign in to enrol in a course.';
  end if;

  if not exists (
    select 1 from public.profiles
    where id = v_user_id and lower(coalesce(role,'student')) = 'student'
  ) then
    raise exception 'A student account is required to enrol.';
  end if;

  if not exists (
    select 1 from public.courses
    where id = p_course_id and is_published = true and is_free = true
  ) then
    raise exception 'This course is not currently available for free enrolment.';
  end if;

  select id into v_subscription_id
  from public.subscriptions
  where student_id = v_user_id and course_id = p_course_id and status = 'active'
    and (end_date is null or end_date > now())
  order by created_at desc limit 1;

  if v_subscription_id is not null then
    return v_subscription_id;
  end if;

  insert into public.subscriptions(student_id,course_id,status,start_date,end_date)
  values(v_user_id,p_course_id,'active',now(),null)
  returning id into v_subscription_id;

  return v_subscription_id;
end;
$$;

revoke all on function public.enrol_in_free_course(uuid) from public;
grant execute on function public.enrol_in_free_course(uuid) to authenticated;
