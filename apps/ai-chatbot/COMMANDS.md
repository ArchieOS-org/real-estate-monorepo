# Correct Commands for AI Chatbot

## Important: Use Full Paths or Navigate to Monorepo First

The project is located at:
```
/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot
```

## Quick Commands

### 1. Navigate to the correct directory:
```bash
cd "/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot"
```

### 2. Update POSTGRES_URL to Session Mode pooler (IPv4 compatible):
```bash
cd "/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot"
sed -i '' 's|POSTGRES_URL=.*|POSTGRES_URL=postgresql://postgres.kukmshbkzlskyuacgzbo:34761234Huntley%21@aws-0-us-east-1.pooler.supabase.com:5432/postgres|' .env.local
```

### 3. Verify connection string:
```bash
cd "/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot"
grep POSTGRES_URL .env.local
```

### 4. Test database connection:
```bash
cd "/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot"
node -e "require('dotenv').config({path:'.env.local'}); const postgres = require('postgres'); const client = postgres(process.env.POSTGRES_URL); client\`SELECT 1 as test\`.then(r => console.log('✅ Works:', r)).catch(e => console.error('❌ Error:', e.message));"
```

### 5. Stop all Next.js servers:
```bash
pkill -f "next dev"
```

### 6. Start dev server:
```bash
cd "/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot"
pnpm dev
```

### 7. Check if server is running:
```bash
ps aux | grep "next dev" | grep -v grep
```

### 8. Test server response:
```bash
curl -s http://localhost:3000 | head -5
```

## Connection String Formats

### Session Mode Pooler (Recommended for Next.js, IPv4 compatible):
```
postgresql://postgres.kukmshbkzlskyuacgzbo:34761234Huntley%21@aws-0-us-east-1.pooler.supabase.com:5432/postgres
```

### Transaction Mode Pooler (For serverless):
```
postgresql://postgres.kukmshbkzlskyuacgzbo:34761234Huntley%21@aws-0-us-east-1.pooler.supabase.com:6543/postgres
```

### Direct Connection (IPv6 only):
```
postgresql://postgres:34761234Huntley%21@db.kukmshbkzlskyuacgzbo.supabase.co:5432/postgres
```

## Troubleshooting

If `cd apps/ai-chatbot` fails:
- You're in the wrong directory
- Use the full path: `cd "/Users/noahdeskin/real estate website/real-estate-monorepo/apps/ai-chatbot"`
- Or navigate step by step:
  ```bash
  cd "/Users/noahdeskin/real estate website/real-estate-monorepo"
  cd apps/ai-chatbot
  ```

