# 🚀 Deployment Guide

## Fixing the Build Error

The build is failing because Supabase environment variables are missing. Here's how to fix it:

## Option 1: Add Environment Variables via Vercel Dashboard (Recommended)

1. Go to your Vercel project: https://vercel.com/nsd97s-projects/real-estate-website-ai-experiment
2. Click on **Settings** → **Environment Variables**
3. Add these two variables:

   **Variable 1:**
   - Key: `NEXT_PUBLIC_SUPABASE_URL`
   - Value: Your Supabase project URL (e.g., `https://xxxxx.supabase.co`)
   - Environment: Select all (Production, Preview, Development)

   **Variable 2:**
   - Key: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - Value: Your Supabase anon/public key
   - Environment: Select all (Production, Preview, Development)

4. Get your Supabase credentials from: https://app.supabase.com/project/_/settings/api

5. After adding the variables, **redeploy**:
   ```bash
   cd apps/web
   vercel --prod
   ```

## Option 2: Add Environment Variables via CLI

Run the helper script:

```bash
cd apps/web
./add-vercel-env.sh
```

Or manually:

```bash
cd apps/web

# Add URL
vercel env add NEXT_PUBLIC_SUPABASE_URL production
# (paste your URL when prompted)

# Add Anon Key
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
# (paste your key when prompted)

# Repeat for preview and development environments
vercel env add NEXT_PUBLIC_SUPABASE_URL preview
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY preview
vercel env add NEXT_PUBLIC_SUPABASE_URL development
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY development
```

## Option 3: Deploy with Environment Variables

You can also add them during deployment:

```bash
cd apps/web
vercel --prod \
  --env NEXT_PUBLIC_SUPABASE_URL="your-url-here" \
  --env NEXT_PUBLIC_SUPABASE_ANON_KEY="your-key-here"
```

## After Adding Environment Variables

Once you've added the environment variables, redeploy:

```bash
cd apps/web
vercel --prod
```

The build should now succeed! 🎉

## Verify Deployment

Check your deployment status:
- Dashboard: https://vercel.com/nsd97s-projects/real-estate-website-ai-experiment
- Production URL: https://real-estate-website-ai-experiment-46y1z8s02-nsd97s-projects.vercel.app


