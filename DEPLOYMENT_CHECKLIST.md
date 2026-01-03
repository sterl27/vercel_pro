# Deployment Checklist

## Pre-Deployment Steps

### 1. Supabase Setup
- [ ] Create Supabase project at https://app.supabase.com
- [ ] Copy Project URL and anon key
- [ ] Run migration: `001_create_realtime_schema.sql`
- [ ] Run migration: `002_create_rls_policies.sql`
- [ ] Enable Realtime for tables: messages, user_presence, broadcasts
- [ ] Test database tables are created successfully

### 2. Local Development Setup
- [ ] Copy `.env.local.example` to `.env.local`
- [ ] Add NEXT_PUBLIC_SUPABASE_URL
- [ ] Add NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000
- [ ] Test all features work

### 3. Feature Testing
- [ ] Broadcast Messages: Test message sync across tabs
- [ ] Chat Messages: Test persistence and realtime sync
- [ ] Presence Tracking: Test online/offline detection
- [ ] Database Changes: Verify events are captured

## Production Deployment (Vercel)

### 1. Vercel Project Setup
- [ ] Push code to GitHub repository
- [ ] Connect repository to Vercel
- [ ] Import Next.js project

### 2. Environment Variables
Add in Vercel dashboard (Settings > Environment Variables):
- [ ] `NEXT_PUBLIC_SUPABASE_URL` = your-supabase-url
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` = your-anon-key

### 3. Deployment Settings
- [ ] Framework Preset: Next.js
- [ ] Node Version: 18.x or higher
- [ ] Build Command: `next build` (default)
- [ ] Output Directory: `.next` (default)

### 4. Deploy
- [ ] Click "Deploy"
- [ ] Wait for build to complete
- [ ] Open production URL
- [ ] Test all features in production

## Post-Deployment

### 1. Verification
- [ ] All pages load correctly
- [ ] Environment variables are working
- [ ] Supabase connection successful
- [ ] Realtime features working
- [ ] No console errors

### 2. Performance
- [ ] Check Lighthouse score
- [ ] Test on mobile devices
- [ ] Verify loading times
- [ ] Check bundle size

### 3. Security
- [ ] RLS policies enabled
- [ ] No exposed secrets in client code
- [ ] HTTPS enabled
- [ ] CORS configured correctly

## Troubleshooting

### Build Fails
- Check Node.js version (18.x+)
- Verify all dependencies installed
- Check for TypeScript errors
- Review build logs

### Realtime Not Working
- Verify environment variables
- Check Realtime is enabled in Supabase
- Inspect WebSocket connection in browser DevTools
- Check RLS policies

### Database Errors
- Verify migrations ran successfully
- Check RLS policies are correct
- Ensure tables have correct permissions
- Review Supabase logs

## Monitoring

### Set Up Monitoring
- [ ] Configure Vercel Analytics
- [ ] Set up error tracking (Sentry, etc.)
- [ ] Enable Supabase logging
- [ ] Create uptime monitoring

### Regular Maintenance
- [ ] Monitor database size
- [ ] Clean up old presence records
- [ ] Review and optimize queries
- [ ] Update dependencies regularly

## Success Criteria

✅ Application deployed and accessible  
✅ All realtime features working  
✅ No console errors  
✅ Performance metrics acceptable  
✅ Security policies in place  
✅ Monitoring configured  

---

**Deployment Date**: _____________  
**Deployed By**: _____________  
**Production URL**: _____________  
