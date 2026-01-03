-- Enable the realtime extension
create extension if not exists "uuid-ossp";

-- Create messages table for chat functionality
create table if not exists public.messages (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  user_id uuid references auth.users(id) on delete cascade,
  channel_id text not null,
  content text not null,
  username text not null
);

-- Create presence table for tracking online users
create table if not exists public.user_presence (
  user_id uuid references auth.users(id) on delete cascade primary key,
  username text not null,
  online_at timestamp with time zone default timezone('utc'::text, now()) not null,
  status text default 'online'
);

-- Create broadcasts table for demonstration
create table if not exists public.broadcasts (
  id uuid default uuid_generate_v4() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  event_type text not null,
  payload jsonb,
  channel text not null
);

-- Enable realtime for messages
alter publication supabase_realtime add table public.messages;

-- Enable realtime for presence
alter publication supabase_realtime add table public.user_presence;

-- Enable realtime for broadcasts
alter publication supabase_realtime add table public.broadcasts;

-- Create function to broadcast new messages
create or replace function public.broadcast_new_message()
returns trigger as $$
begin
  insert into public.broadcasts (event_type, payload, channel)
  values (
    'new_message',
    json_build_object(
      'id', new.id,
      'content', new.content,
      'username', new.username,
      'channel_id', new.channel_id,
      'created_at', new.created_at
    ),
    new.channel_id
  );
  return new;
end;
$$ language plpgsql;

-- Create trigger for broadcasting new messages
create trigger on_message_created
  after insert on public.messages
  for each row
  execute procedure public.broadcast_new_message();

-- Create function to clean up old presence records
create or replace function public.cleanup_old_presence()
returns void as $$
begin
  delete from public.user_presence
  where online_at < now() - interval '5 minutes';
end;
$$ language plpgsql;

-- Create indexes for better query performance
create index if not exists messages_channel_id_idx on public.messages(channel_id);
create index if not exists messages_created_at_idx on public.messages(created_at desc);
create index if not exists broadcasts_channel_idx on public.broadcasts(channel);
create index if not exists broadcasts_created_at_idx on public.broadcasts(created_at desc);
