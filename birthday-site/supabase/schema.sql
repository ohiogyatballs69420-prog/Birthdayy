-- Run in Supabase > SQL Editor. Replace YOU@EXAMPLE.COM with YOUR admin email (3 places).
create table if not exists site_content(id int primary key check(id=1), data jsonb not null, updated_at timestamptz default now());
alter table site_content enable row level security;
create policy "public read" on site_content for select using (true);
create policy "admin write" on site_content for all to authenticated
  using (auth.jwt()->>'email'='YOU@EXAMPLE.COM') with check (auth.jwt()->>'email'='YOU@EXAMPLE.COM');
insert into storage.buckets(id,name,public) values('media','media',true) on conflict do nothing;
create policy "media read" on storage.objects for select using (bucket_id='media');
create policy "media admin write" on storage.objects for all to authenticated
  using (bucket_id='media' and auth.jwt()->>'email'='YOU@EXAMPLE.COM') with check (bucket_id='media' and auth.jwt()->>'email'='YOU@EXAMPLE.COM');
