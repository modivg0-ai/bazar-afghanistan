-- بازار افغانستان: پایگاه داده نسخه اول
-- این فایل را فقط در پروژه Supabase مخصوص همین بازار اجرا کنید.
create extension if not exists pgcrypto;

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null check (char_length(title) between 4 and 90),
  category text not null check (category in ('موبایل','موتر و خودرو','خانه و ملک','لباس','لوازم خانه','خدمات')),
  price text not null check (char_length(price) between 1 and 50),
  location text not null check (char_length(location) between 2 and 100),
  contact text not null check (char_length(contact) between 3 and 80),
  description text not null default '' check (char_length(description) <= 1000),
  image_url text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists listings_public_feed_idx
  on public.listings (created_at desc) where status = 'approved';
create index if not exists listings_owner_idx
  on public.listings (user_id, created_at desc);

alter table public.listings enable row level security;

drop policy if exists "Anyone can view approved listings" on public.listings;
create policy "Anyone can view approved listings"
  on public.listings for select
  using (status = 'approved');

drop policy if exists "Owners can view their own listings" on public.listings;
create policy "Owners can view their own listings"
  on public.listings for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Signed-in users can create pending listings" on public.listings;
create policy "Signed-in users can create pending listings"
  on public.listings for insert to authenticated
  with check (auth.uid() = user_id and status = 'pending');

drop policy if exists "Owners can edit their pending listings" on public.listings;
create policy "Owners can edit their pending listings"
  on public.listings for update to authenticated
  using (auth.uid() = user_id and status = 'pending')
  with check (auth.uid() = user_id and status = 'pending');

drop policy if exists "Owners can delete their pending listings" on public.listings;
create policy "Owners can delete their pending listings"
  on public.listings for delete to authenticated
  using (auth.uid() = user_id and status = 'pending');

-- فضای عکس آگهی‌ها؛ مسیر فایل باید با شناسه کاربر آغاز شود.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('listing-images', 'listing-images', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can view listing images" on storage.objects;
create policy "Public can view listing images"
  on storage.objects for select
  using (bucket_id = 'listing-images');

drop policy if exists "Users can upload their own listing images" on storage.objects;
create policy "Users can upload their own listing images"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can update their own listing images" on storage.objects;
create policy "Users can update their own listing images"
  on storage.objects for update to authenticated
  using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text)
  with check (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);

drop policy if exists "Users can delete their own listing images" on storage.objects;
create policy "Users can delete their own listing images"
  on storage.objects for delete to authenticated
  using (bucket_id = 'listing-images' and (storage.foldername(name))[1] = auth.uid()::text);
