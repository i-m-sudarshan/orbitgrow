-- Create app_role enum
create type public.app_role as enum ('admin', 'moderator');

-- Create user_roles table for role management
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users (id) on delete cascade not null,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

-- Enable RLS on user_roles
alter table public.user_roles enable row level security;

-- RLS Policies for user_roles table
-- Allow each authenticated user to read their own roles
create policy "Users can read own roles"
on public.user_roles
for select
to authenticated
using (auth.uid() = user_id);

-- Allow service role to manage roles (for admin tooling)
create policy "Service role can manage roles"
on public.user_roles
for all
using (auth.role() = 'service_role')
with check (auth.role() = 'service_role');

create table public.blogs (
  id uuid primary key default gen_random_uuid(),
  meta_title text not null,
  meta_description text,
  content text,
  image_url text,
  -- Author of the blog post (Supabase auth user)
  author_id uuid references auth.users (id),
  -- Display name shown on the site (editable in admin)
  author_name text,
  -- Tags as a list of strings
  tags text[] default array[]::text[],
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Enable RLS on blogs
alter table public.blogs enable row level security;

-- Create helper function to check admin role
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

-- Create helper function to check if user has a specific role
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  );
$$;

-- RLS Policies for blogs table
-- Public (including unauthenticated) can read published blogs, admins can read all
create policy "Anyone can view published blogs"
on public.blogs
for select
using (published = true or public.is_admin());

-- Only admins can insert blogs
create policy "Admins can create blogs"
on public.blogs
for insert
to authenticated
with check (public.is_admin());

-- Only admins can update blogs
create policy "Admins can update blogs"
on public.blogs
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Only admins can delete blogs
create policy "Admins can delete blogs"
on public.blogs
for delete
to authenticated
using (public.is_admin());

-- Create storage bucket for blog images
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

-- Storage policies for blog images
create policy "Anyone can view blog images"
on storage.objects
for select
using (bucket_id = 'blog-images');

create policy "Admins can upload blog images"
on storage.objects
for insert
to authenticated
with check (bucket_id = 'blog-images' and public.is_admin());

create policy "Admins can update blog images"
on storage.objects
for update
to authenticated
using (bucket_id = 'blog-images' and public.is_admin());

create policy "Admins can delete blog images"
on storage.objects
for delete
to authenticated
using (bucket_id = 'blog-images' and public.is_admin());

-- Create updated_at trigger function (idempotent)
create or replace function public.update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql set search_path = public;

-- Create trigger for blogs updated_at
drop trigger if exists update_blogs_updated_at on public.blogs;

create trigger update_blogs_updated_at
before update on public.blogs
for each row
execute function public.update_updated_at_column();

