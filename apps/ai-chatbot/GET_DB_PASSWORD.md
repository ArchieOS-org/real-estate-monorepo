# Get Database Password

The chatbot needs a Postgres connection string. The database schema has been created in your Supabase instance.

## Steps to Get Database Password:

1. **Go to Supabase Dashboard:**
   - Visit: https://supabase.com/dashboard/project/kukmshbkzlskyuacgzbo/settings/database

2. **Find Connection String:**
   - Scroll to "Connection string" section
   - Select "Connection pooling" tab
   - Copy the connection string (it will look like):
     ```
     postgresql://postgres.kukmshbkzlskyuacgzbo:[YOUR-PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres
     ```

3. **Update `.env.local`:**
   - Open `apps/ai-chatbot/.env.local`
   - Replace `[YOUR_DB_PASSWORD]` in `POSTGRES_URL` with your actual database password from the connection string

4. **Run Migrations (if needed):**
   ```bash
   cd apps/ai-chatbot
   pnpm db:migrate
   ```

5. **Restart Dev Server:**
   ```bash
   pnpm dev
   ```

## Alternative: Use Direct Connection

If connection pooling doesn't work, use the "Direct connection" string instead (port 5432 instead of 6543).

## Database Schema Created ✅

The following tables have been created in your Supabase database:
- `User` - Chatbot users
- `Chat` - Chat conversations  
- `Message_v2` - Chat messages
- `Vote_v2` - Message votes
- `Document` - User documents
- `Suggestion` - Document suggestions
- `Stream` - Stream tracking

These tables coexist with your existing `houses` table and won't conflict.

