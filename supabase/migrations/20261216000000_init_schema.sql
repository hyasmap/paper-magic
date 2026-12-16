-- HIR-3: schema, RLS, storage, seed, aggregate RPCs

create table public.uploads (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('csv','xlsx','receipt')),
  file_name text not null,
  storage_path text not null,
  file_hash text not null,
  status text not null default 'processing' check (status in ('processing','needs_review','done','failed')),
  record_count integer not null default 0 check (record_count >= 0),
  created_at timestamptz not null default now(),
  constraint uploads_user_file_hash_key unique (user_id, file_hash)
);

create table public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  upload_id uuid references public.uploads(id) on delete set null,
  date date not null,
  description text not null default '',
  category text check (category in ('外注費','旅費交通費','通信費','消耗品費','会議費','接待交際費','雑費','その他')),
  source_category text,
  source text not null check (source in ('csv','xlsx','receipt','manual')),
  amount_jpy integer not null,
  status text not null default 'pending' check (status in ('pending','confirmed')),
  tax_rate numeric(4,2),
  invoice_number text,
  confidence jsonb,
  created_at timestamptz not null default now()
);
create index expenses_user_date_idx on public.expenses (user_id, date);
create index expenses_upload_id_idx on public.expenses (upload_id);

-- user_id null = default rule (read-only for users); non-null = per-user override
create table public.category_rules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  source_category text not null,
  account text not null check (account in ('外注費','旅費交通費','通信費','消耗品費','会議費','接待交際費','雑費','その他')),
  created_at timestamptz not null default now()
);
create unique index category_rules_default_key on public.category_rules (source_category) where user_id is null;
create unique index category_rules_user_key on public.category_rules (user_id, source_category) where user_id is not null;

alter table public.uploads enable row level security;
alter table public.expenses enable row level security;
alter table public.category_rules enable row level security;

create policy uploads_own on public.uploads for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy expenses_own on public.expenses for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy category_rules_select on public.category_rules for select to authenticated
  using (user_id is null or user_id = (select auth.uid()));
create policy category_rules_insert on public.category_rules for insert to authenticated
  with check (user_id = (select auth.uid()));
create policy category_rules_update on public.category_rules for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy category_rules_delete on public.category_rules for delete to authenticated
  using (user_id = (select auth.uid()));

-- Storage: private bucket, path = {user_id}/{upload_id}/{file_name}
insert into storage.buckets (id, name, public) values ('uploads', 'uploads', false)
on conflict (id) do nothing;

create policy uploads_objects_select on storage.objects for select to authenticated
  using (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy uploads_objects_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy uploads_objects_update on storage.objects for update to authenticated
  using (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text)
  with check (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy uploads_objects_delete on storage.objects for delete to authenticated
  using (bucket_id = 'uploads' and (storage.foldername(name))[1] = (select auth.uid())::text);

-- Seed: default mapping of the 8 sample CSV categories to accounts
insert into public.category_rules (user_id, source_category, account) values
  (null, '通信/公共料金', '通信費'),
  (null, 'SaaS/ソフトウェア', '外注費'),
  (null, 'クラウド/インフラ', '通信費'),
  (null, '交通/レジャー', '旅費交通費'),
  (null, 'サブスク/エンタメ', '雑費'),
  (null, '食費/外食', '会議費'),
  (null, '物品/EC', '消耗品費'),
  (null, '保険', 'その他');

-- Aggregate RPCs (SECURITY INVOKER: RLS applies)
create function public.get_monthly_totals(p_month date)
returns table (month date, total_jpy bigint, expense_count bigint)
language sql stable security invoker set search_path = ''
as $$
  select date_trunc('month', p_month)::date, coalesce(sum(e.amount_jpy), 0)::bigint, count(e.id)::bigint
  from public.expenses e
  where e.date >= date_trunc('month', p_month)::date
    and e.date < (date_trunc('month', p_month) + interval '1 month')::date
$$;

create function public.get_category_breakdown(p_from date, p_to date)
returns table (category text, total_jpy bigint, expense_count bigint)
language sql stable security invoker set search_path = ''
as $$
  select coalesce(e.category, '未分類'), sum(e.amount_jpy)::bigint, count(*)::bigint
  from public.expenses e
  where e.date >= p_from and e.date <= p_to
  group by 1 order by 2 desc
$$;

revoke execute on function public.get_monthly_totals(date) from public, anon;
revoke execute on function public.get_category_breakdown(date, date) from public, anon;
grant execute on function public.get_monthly_totals(date) to authenticated;
grant execute on function public.get_category_breakdown(date, date) to authenticated;
