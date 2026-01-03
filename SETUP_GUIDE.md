# Step-by-Step Setup Guide

This guide will walk you through setting up your Supabase Realtime application from scratch.

## Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)
- Basic knowledge of Next.js and React

## Step 1: Create a Supabase Project

1. **Sign up/Login to Supabase**
   - Go to [https://app.supabase.com](https://app.supabase.com)
   - Sign in or create a new account

2. **Create a New Project**
   - Click "New Project"
   - Choose your organization
   - Enter project details:
     - Name: `realtime-demo` (or any name you prefer)
     - Database Password: Create a strong password (save this!)
     - Region: Choose closest to your users
   - Click "Create new project"
   - Wait 2-3 minutes for provisioning

3. **Get Your API Credentials**
   - Once ready, go to Project Settings (gear icon) > API
   - Copy these values:
     - **Project URL**: `https://xxxxx.supabase.co`
     - **anon/public key**: `eyJhbGciOiJ...` (long string)

## Step 2: Configure Your Local Environment

1. **Create Environment File**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Add Your Credentials**
   Edit `.env.local`:
   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJ...your-anon-key
   ```

## Step 3: Set Up Database Tables

### Option A: Using Supabase Dashboard (Recommended)

1. **Open SQL Editor**
   - In your Supabase dashboard, click "SQL Editor" in the left sidebar
   - Click "New query"

2. **Run First Migration**
   - Open the file `supabase/migrations/001_create_realtime_schema.sql`
   - Copy ALL the contents
   - Paste into the SQL Editor
   - Click "Run" (or press Ctrl+Enter)
   - You should see "Success. No rows returned"

3. **Run Second Migration**
   - Click "New query" again
   - Open `supabase/migrations/002_create_rls_policies.sql`
   - Copy and paste all contents
   - Click "Run"
   - You should see "Success. No rows returned"

4. **Verify Tables Were Created**
   - Click "Table Editor" in the left sidebar
   - You should see three new tables:
     - `messages`
     - `user_presence`
     - `broadcasts`

### Option B: Using Supabase CLI

If you prefer using the CLI:

```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link to your project
supabase link --project-ref your-project-ref

# Run migrations
supabase db push
```

## Step 4: Enable Realtime

1. **Go to Database Replication**
   - Click "Database" in the left sidebar
   - Click "Replication" tab

2. **Enable Realtime for Tables**
   - Find `messages` in the list
   - Toggle the switch to enable realtime
   - Repeat for `user_presence`
   - Repeat for `broadcasts`

   You should see a green checkmark next to each table.

## Step 5: Install and Run the Application

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open the Application**
   - Open [http://localhost:3000](http://localhost:3000)
   - You should see the welcome screen

4. **Enter a Username**
   - Type any username (e.g., "Alice")
   - Click "Start Demo"

## Step 6: Test Realtime Features

### Test 1: Broadcast Messages

1. Open the app in **two browser windows** side-by-side
2. In the "Broadcast Messages" section, type a message in one window
3. Click "Send"
4. **Expected**: Message appears in BOTH windows instantly

### Test 2: Chat Messages

1. In the "Chat Messages" section, type a message
2. Click "Send"
3. **Expected**:
   - Message appears in both windows
   - Message is saved to database
   - "Database Changes Monitor" shows an INSERT event

### Test 3: Presence Tracking

1. Open a third browser window
2. Enter a different username
3. **Expected**:
   - All three windows show all online users
   - When you close a window, that user disappears from the list

### Test 4: Database Changes

1. Look at the "Database Changes Monitor" panel
2. Send a chat message
3. **Expected**: You see two events:
   - INSERT on `messages` table
   - INSERT on `broadcasts` table (from trigger)

## Troubleshooting

### Issue: "Failed to connect to Supabase"

**Solution:**
- Check your `.env.local` file has correct credentials
- Restart the dev server: Stop (Ctrl+C) and run `npm run dev` again
- Verify your Supabase project is active (not paused)

### Issue: "Messages not appearing in real-time"

**Solution:**
- Verify Realtime is enabled for the tables (Step 4)
- Check browser console for errors (F12 > Console)
- Try refreshing the page

### Issue: "Permission denied" or "RLS policy violation"

**Solution:**
- Make sure you ran BOTH migration files
- Check if RLS is enabled: In Supabase, go to Table Editor > messages > RLS should be "Enabled"
- Try disabling RLS temporarily for testing:
  ```sql
  alter table public.messages disable row level security;
  ```

### Issue: "Trigger not working"

**Solution:**
- Verify the trigger exists:
  ```sql
  SELECT * FROM pg_trigger WHERE tgname = 'on_message_created';
  ```
- Check the function exists:
  ```sql
  SELECT * FROM pg_proc WHERE proname = 'broadcast_new_message';
  ```
- Re-run the first migration file

## Next Steps

### Add Authentication

Currently, the app uses a demo user system. To add real authentication:

1. **Enable Auth Providers**
   - Go to Authentication > Providers
   - Enable Email or OAuth providers

2. **Update Code**
   - Replace demo user logic in `app/page.tsx`
   - Add sign in/sign up pages
   - Use `supabase.auth.signUp()` and `supabase.auth.signIn()`

3. **Test RLS with Real Users**
   - The policies are already set up for `auth.uid()`
   - Users will only be able to modify their own data

### Customize for Your Use Case

1. **Add More Tables**
   - Create new tables in Supabase
   - Enable realtime replication
   - Add RLS policies
   - Create components to display the data

2. **Add Channels**
   - Create a channels table
   - Allow users to create/join channels
   - Filter messages by channel_id

3. **Add Notifications**
   - Use broadcast to send system notifications
   - Add toast/notification UI component
   - Trigger notifications on important events

## Getting Help

If you run into issues:

1. Check the [README.md](README.md) for detailed documentation
2. Review [Supabase Realtime Docs](https://supabase.com/docs/guides/realtime)
3. Check the browser console for errors
4. Look at Supabase logs: Dashboard > Logs

## Success Checklist

- ✅ Supabase project created
- ✅ Environment variables configured
- ✅ Database migrations run successfully
- ✅ Realtime enabled for all tables
- ✅ Application running on localhost:3000
- ✅ Broadcast messages working
- ✅ Chat messages syncing
- ✅ Presence tracking showing online users
- ✅ Database changes monitor displaying events

Congratulations! Your realtime application is now fully functional! 🎉
