# Quick Setup Guide

## Required Environment Variables

The chatbot needs these environment variables in `.env.local`:

1. **AUTH_SECRET** ✅ (Already set)
   - Generated secret for NextAuth

2. **ANTHROPIC_API_KEY** ✅ (Already set)
   - For Aider integration and AI model access

3. **POSTGRES_URL** ⚠️ (NEEDS SETUP)
   - Database connection string for chat history and user data
   - Get from: https://supabase.com/dashboard/project/kukmshbkzlskyuacgzbo/settings/database
   - Format: `postgresql://postgres.[project-ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres`

4. **BLOB_READ_WRITE_TOKEN** (Optional for file uploads)
   - Get from: https://vercel.com/dashboard/stores

5. **AI_GATEWAY_API_KEY** (Optional - only needed if not deploying to Vercel)
   - Get from: https://vercel.com/ai-gateway

## Quick Start (Minimal Setup)

1. **Get Supabase Database Password:**
   - Go to: https://supabase.com/dashboard/project/kukmshbkzlskyuacgzbo/settings/database
   - Copy the "Connection string" under "Connection pooling"
   - Replace `[YOUR_PASSWORD]` in `.env.local` with your actual database password

2. **Run Database Migrations:**
   ```bash
   cd apps/ai-chatbot
   pnpm db:migrate
   ```

3. **Start the Server:**
   ```bash
   pnpm dev
   ```

## Alternative: Use Local Postgres

If you prefer a local database:

1. Install Postgres: `brew install postgresql@14` (macOS)
2. Start Postgres: `brew services start postgresql@14`
3. Create database: `createdb ai_chatbot`
4. Set in `.env.local`: `POSTGRES_URL=postgresql://localhost:5432/ai_chatbot`

## Troubleshooting White Screen

If you see a white screen, check:
1. Browser console for errors (F12 → Console)
2. Terminal for server errors
3. Ensure `POSTGRES_URL` is set correctly
4. Run migrations: `pnpm db:migrate`

