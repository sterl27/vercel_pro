-- Enable Row Level Security
alter table public.messages enable row level security;
alter table public.user_presence enable row level security;
alter table public.broadcasts enable row level security;

-- Messages policies
-- Allow anyone to read messages
create policy "Messages are viewable by everyone"
  on public.messages for select
  using (true);

-- Allow authenticated users to insert messages
create policy "Authenticated users can insert messages"
  on public.messages for insert
  with check (auth.uid() = user_id);

-- Allow users to update their own messages
create policy "Users can update their own messages"
  on public.messages for update
  using (auth.uid() = user_id);

-- Allow users to delete their own messages
create policy "Users can delete their own messages"
  on public.messages for delete
  using (auth.uid() = user_id);

-- User presence policies
-- Allow everyone to see who's online
create policy "User presence is viewable by everyone"
  on public.user_presence for select
  using (true);

-- Allow users to insert their own presence
create policy "Users can insert their own presence"
  on public.user_presence for insert
  with check (auth.uid() = user_id);

-- Allow users to update their own presence
create policy "Users can update their own presence"
  on public.user_presence for update
  using (auth.uid() = user_id);

-- Allow users to delete their own presence
create policy "Users can delete their own presence"
  on public.user_presence for delete
  using (auth.uid() = user_id);

-- Broadcasts policies
-- Allow everyone to read broadcasts
create policy "Broadcasts are viewable by everyone"
  on public.broadcasts for select
  using (true);

-- Allow authenticated users to create broadcasts
create policy "Authenticated users can create broadcasts"
  on public.broadcasts for insert
  with check (auth.role() = 'authenticated');

-- Note: For production, you may want to restrict broadcast creation to specific roles
-- Example: create policy "Only admins can create broadcasts"
--   on public.broadcasts for insert
--   with check (auth.jwt() ->> 'role' = 'admin');
