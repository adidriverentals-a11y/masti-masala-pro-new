-- Masti Masala Pro profile photo storage
-- Run this in Supabase SQL Editor AFTER enabling Firebase as a Third-Party Auth provider.
-- Firebase project ID: masti-masala-pro-199fd

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profile-photos', 'profile-photos', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update
set public = true,
    file_size_limit = 5242880,
    allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "Public can view profile photos" on storage.objects;
create policy "Public can view profile photos"
on storage.objects for select
using (bucket_id = 'profile-photos');

drop policy if exists "Members upload own profile photo" on storage.objects;
create policy "Members upload own profile photo"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'profile-photos'
  and (storage.foldername(name))[1] = (select auth.jwt() ->> 'sub')
);

drop policy if exists "Members update own profile photo" on storage.objects;
create policy "Members update own profile photo"
on storage.objects for update
to authenticated
using (
  bucket_id = 'profile-photos'
  and (storage.foldername(name))[1] = (select auth.jwt() ->> 'sub')
)
with check (
  bucket_id = 'profile-photos'
  and (storage.foldername(name))[1] = (select auth.jwt() ->> 'sub')
);

drop policy if exists "Members delete own profile photo" on storage.objects;
create policy "Members delete own profile photo"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'profile-photos'
  and (storage.foldername(name))[1] = (select auth.jwt() ->> 'sub')
);
