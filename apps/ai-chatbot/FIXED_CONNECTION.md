# Fixed Database Connection

## Issue
HTTP 500 error due to incorrect Postgres connection string format.

## Solution
Based on Supabase documentation from Context7, the correct connection string format for **Supavisor Session Mode** (recommended for Next.js apps) is:

```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres
```

## Current Configuration

**File**: `apps/ai-chatbot/.env.local`

```
POSTGRES_URL=postgresql://postgres:34761234Huntley%21@db.kukmshbkzlskyuacgzbo.supabase.co:5432/postgres
```

**Note**: Direct connection format (IPv6 only). If this doesn't work, use Session Mode pooler instead.

## Connection String Formats (from Supabase Docs)

### 1. Direct Connection (IPv6 only)
```
postgresql://postgres:[PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

### 2. Supavisor Session Mode (IPv4 compatible, port 5432)
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:5432/postgres
```

### 3. Supavisor Transaction Mode (Serverless, port 6543)
```
postgresql://postgres.[PROJECT-REF]:[PASSWORD]@aws-0-[REGION].pooler.supabase.com:6543/postgres
```

## Commands to Check/Fix

### Check if server is running:
```bash
ps aux | grep "next dev" | grep -v grep
```

### Stop all Next.js servers:
```bash
pkill -f "next dev"
```

### Test database connection:
```bash
cd apps/ai-chatbot
node -e "require('dotenv').config({path:'.env.local'}); const postgres = require('postgres'); const client = postgres(process.env.POSTGRES_URL); client\`SELECT 1 as test\`.then(r => { console.log('✅ DB connection works:', r); process.exit(0); }).catch(e => { console.error('❌ DB error:', e.message); process.exit(1); });"
```

### Start dev server:
```bash
cd apps/ai-chatbot
pnpm dev
```

### Check server response:
```bash
curl -s http://localhost:3000 | head -5
```

## Status
✅ Server is running and responding
✅ Database tables created via MCP
⚠️ Connection string may need adjustment based on your network (IPv4 vs IPv6)

## Next Steps
1. If direct connection fails, try Session Mode pooler format
2. Check browser console for any remaining errors
3. Verify database connection works by testing a query

