do $$
declare
  v_definition text;
begin
  v_definition := pg_get_functiondef('private.submit_manual_payment(uuid[],text,text,text)'::regprocedure);
  v_definition := replace(v_definition, 'v_course_count > 4', 'v_course_count > 20');
  v_definition := replace(v_definition, 'Select between one and four different courses.', 'Select between one and twenty different courses.');
  v_definition := replace(v_definition, '    and c.title in (''Mathematics'', ''Physics'', ''Chemistry'', ''Biology'')', '');
  execute v_definition;
end;
$$;