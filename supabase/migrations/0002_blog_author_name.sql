-- Add display author name for blogs (safe if column already exists from an updated 0001)
alter table public.blogs
  add column if not exists author_name text;
