-- HIR-3 review fixes (applied after 20261216000000_init_schema.sql)

-- 1. expenses.upload_id must reference an upload owned by the same user
alter table public.uploads add constraint uploads_id_user_id_key unique (id, user_id);

alter table public.expenses drop constraint expenses_upload_id_fkey;
alter table public.expenses add constraint expenses_upload_id_user_id_fkey
  foreign key (upload_id, user_id) references public.uploads (id, user_id)
  on delete set null (upload_id);

-- 2. Storage bucket: private, 10 MiB limit, allowed MIME types
update storage.buckets
set public = false,
    file_size_limit = 10485760,
    allowed_mime_types = array[
      'text/csv',
      'text/plain',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'image/jpeg',
      'image/png',
      'application/pdf'
    ]
where id = 'uploads';

-- 3. Consistency checks
-- storage_path is NOT NULL; it must live under the owner's folder
alter table public.uploads add constraint uploads_storage_path_user_prefix_check
  check (storage_path like user_id::text || '/%');
-- tax_rate is numeric(4,2) and stored as a fraction (0.08 / 0.10)
alter table public.expenses add constraint expenses_tax_rate_range_check
  check (tax_rate is null or (tax_rate >= 0 and tax_rate <= 1));

-- 4. Aggregate RPCs: explicit user filter, timezone-independent date math
create or replace function public.get_monthly_totals(p_month date)
returns table (month date, total_jpy bigint, expense_count bigint)
language sql stable security invoker set search_path = ''
as $$
  with m as (
    select (p_month - (extract(day from p_month)::int - 1)) as start_date
  )
  select m.start_date, coalesce(sum(e.amount_jpy), 0)::bigint, count(e.id)::bigint
  from m
  left join public.expenses e
    on e.user_id = (select auth.uid())
   and e.date >= m.start_date
   and e.date < (m.start_date + interval '1 month')::date
  group by m.start_date
$$;

create or replace function public.get_category_breakdown(p_from date, p_to date)
returns table (category text, total_jpy bigint, expense_count bigint)
language sql stable security invoker set search_path = ''
as $$
  select coalesce(e.category, '未分類'), sum(e.amount_jpy)::bigint, count(*)::bigint
  from public.expenses e
  where e.user_id = (select auth.uid())
    and e.date >= p_from and e.date <= p_to
  group by 1 order by 2 desc
$$;
