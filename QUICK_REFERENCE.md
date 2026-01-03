# Quick Reference Guide

## Table of Contents
- [Broadcast Messages](#broadcast-messages)
- [Database-backed Chat](#database-backed-chat)
- [Presence Tracking](#presence-tracking)
- [Database Changes](#database-changes)
- [Common Patterns](#common-patterns)

## Broadcast Messages

**Use Case**: Ephemeral, real-time messages (not stored in database)

### Subscribe to broadcasts
```typescript
const channel = supabase
  .channel('channel-name')
  .on('broadcast', { event: 'message' }, (payload) => {
    console.log('Received:', payload)
  })
  .subscribe()
```

### Send broadcast
```typescript
await channel.send({
  type: 'broadcast',
  event: 'message',
  payload: { text: 'Hello!', sender: 'Alice' }
})
```

### Unsubscribe
```typescript
channel.unsubscribe()
```

**Key Points:**
- Messages are NOT stored in database
- Only connected clients receive messages
- Perfect for notifications, typing indicators, cursor positions

---

## Database-backed Chat

**Use Case**: Persistent messages stored in database with real-time sync

### Subscribe to new messages
```typescript
supabase
  .channel('messages')
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'messages',
    filter: 'channel_id=eq.demo-chat'
  }, (payload) => {
    console.log('New message:', payload.new)
  })
  .subscribe()
```

### Insert message
```typescript
const { data, error } = await supabase
  .from('messages')
  .insert({
    content: 'Hello!',
    channel_id: 'demo-chat',
    user_id: userId,
    username: username
  })
```

### Fetch existing messages
```typescript
const { data, error } = await supabase
  .from('messages')
  .select('*')
  .eq('channel_id', 'demo-chat')
  .order('created_at', { ascending: true })
```

**Key Points:**
- Messages persist in database
- RLS policies control access
- Can query historical messages
- Triggers can broadcast changes

---

## Presence Tracking

**Use Case**: Track who is online/offline in real-time

### Track user presence
```typescript
const channel = supabase.channel('presence', {
  config: {
    presence: {
      key: userId  // Unique identifier
    }
  }
})

channel
  .on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState()
    // state = { 'user-id': [{ username: 'Alice', ... }] }
  })
  .on('presence', { event: 'join' }, ({ key, newPresences }) => {
    console.log('User joined:', newPresences)
  })
  .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
    console.log('User left:', leftPresences)
  })
  .subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      await channel.track({
        username: 'Alice',
        online_at: new Date().toISOString()
      })
    }
  })
```

### Get current online users
```typescript
const presenceState = channel.presenceState()
const onlineUsers = Object.entries(presenceState).flatMap(
  ([key, presences]) => presences
)
```

**Key Points:**
- Automatic cleanup when users disconnect
- Can track custom metadata (status, location, etc.)
- No database queries needed
- Use unique key per user

---

## Database Changes

**Use Case**: Monitor all database operations in real-time

### Listen to all events
```typescript
supabase
  .channel('db-changes')
  .on('postgres_changes', {
    event: '*',  // INSERT, UPDATE, DELETE, or *
    schema: 'public',
    table: 'messages'
  }, (payload) => {
    console.log('Event:', payload.eventType)
    console.log('New:', payload.new)
    console.log('Old:', payload.old)
  })
  .subscribe()
```

### Listen to specific events
```typescript
// Only INSERTs
.on('postgres_changes', { event: 'INSERT', ... })

// Only UPDATEs
.on('postgres_changes', { event: 'UPDATE', ... })

// Only DELETEs
.on('postgres_changes', { event: 'DELETE', ... })
```

### Filter by column value
```typescript
.on('postgres_changes', {
  event: 'INSERT',
  schema: 'public',
  table: 'messages',
  filter: 'user_id=eq.123'  // Only for user 123
})
```

**Key Points:**
- Requires Realtime enabled on table
- Can filter by column values
- Receives old AND new record data
- Great for audit logs

---

## Common Patterns

### Pattern 1: Multiple Subscriptions on One Channel
```typescript
const channel = supabase.channel('multi-purpose')
  .on('broadcast', { event: 'chat' }, handleChat)
  .on('broadcast', { event: 'notification' }, handleNotification)
  .on('postgres_changes', {
    event: 'INSERT',
    schema: 'public',
    table: 'messages'
  }, handleDbChange)
  .subscribe()
```

### Pattern 2: Reconnection Handling
```typescript
channel.subscribe((status, err) => {
  if (status === 'SUBSCRIBED') {
    console.log('Connected!')
  }
  if (status === 'CHANNEL_ERROR') {
    console.log('Error:', err)
  }
  if (status === 'TIMED_OUT') {
    console.log('Realtime server did not respond in time.')
  }
  if (status === 'CLOSED') {
    console.log('Realtime channel was closed')
  }
})
```

### Pattern 3: Cleanup in React
```typescript
useEffect(() => {
  const channel = supabase
    .channel('my-channel')
    .on('broadcast', { event: 'test' }, handleEvent)
    .subscribe()

  // Cleanup on unmount
  return () => {
    channel.unsubscribe()
  }
}, [])
```

### Pattern 4: Optimistic Updates
```typescript
// Update UI immediately
setMessages(prev => [...prev, newMessage])

// Then insert to database
const { error } = await supabase
  .from('messages')
  .insert(newMessage)

if (error) {
  // Rollback on error
  setMessages(prev => prev.filter(m => m.id !== newMessage.id))
}
```

### Pattern 5: Typing Indicators
```typescript
// Send typing state
await channel.send({
  type: 'broadcast',
  event: 'typing',
  payload: { user: 'Alice', isTyping: true }
})

// Clear after timeout
setTimeout(() => {
  channel.send({
    type: 'broadcast',
    event: 'typing',
    payload: { user: 'Alice', isTyping: false }
  })
}, 3000)
```

---

## Channel Naming Conventions

- `chat:{room-id}` - Chat rooms
- `presence:{room-id}` - Presence tracking
- `notifications:{user-id}` - User notifications
- `db-changes:{table-name}` - Database monitoring

---

## Performance Tips

1. **Limit Subscriptions**: Don't create too many channels
2. **Use Filters**: Filter at the subscription level, not in your code
3. **Debounce Updates**: For high-frequency updates (typing, cursors)
4. **Clean Up**: Always unsubscribe when done
5. **Batch Operations**: Insert multiple rows at once when possible

---

## Security Checklist

- ✅ Enable Row Level Security on all tables
- ✅ Create specific policies for each operation (SELECT, INSERT, UPDATE, DELETE)
- ✅ Use `auth.uid()` in policies to restrict access
- ✅ Test policies with different users
- ✅ Never expose service role key to client
- ✅ Use HTTPS in production

---

## Common Errors

### "Realtime is not enabled for this table"
**Fix**: Enable in Dashboard > Database > Replication

### "Permission denied for table"
**Fix**: Check RLS policies, make sure they allow the operation

### "Channel is closed"
**Fix**: Check network connection, re-subscribe if needed

### "Too many connections"
**Fix**: Reduce number of channels, reuse existing channels

---

## Useful SQL Queries

### Check if Realtime is enabled
```sql
SELECT tablename
FROM pg_publication_tables
WHERE pubname = 'supabase_realtime';
```

### List all triggers
```sql
SELECT * FROM pg_trigger WHERE tgname LIKE '%message%';
```

### View RLS policies
```sql
SELECT * FROM pg_policies WHERE tablename = 'messages';
```

### Count messages
```sql
SELECT COUNT(*) FROM messages;
```

---

## Resources

- [Supabase Realtime Docs](https://supabase.com/docs/guides/realtime)
- [Realtime Broadcast](https://supabase.com/docs/guides/realtime/broadcast)
- [Realtime Presence](https://supabase.com/docs/guides/realtime/presence)
- [Postgres Changes](https://supabase.com/docs/guides/realtime/postgres-changes)
