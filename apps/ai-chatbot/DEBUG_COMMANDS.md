# Debug Commands for HTTP 500 Error

## 1. Check if server is running
```bash
ps aux | grep "next dev" | grep -v grep
```

## 2. Kill existing servers
```bash
pkill -f "next dev"
```

## 3. Check environment variables
```bash
cd apps/ai-chatbot
cat .env.local | grep -E "POSTGRES_URL|AUTH_SECRET|ANTHROPIC"
```

## 4. Test database connection string
```bash
cd apps/ai-chatbot
node -e "const postgres = require('postgres'); const client = postgres(process.env.POSTGRES_URL); client\`SELECT 1\`.then(() => console.log('✅ DB connection works')).catch(e => console.error('❌ DB error:', e.message));"
```

## 5. Start server with verbose logging
```bash
cd apps/ai-chatbot
NODE_OPTIONS='--trace-warnings' pnpm dev
```

## 6. Check server logs in real-time
Look at the terminal where `pnpm dev` is running for error messages.

## 7. Test the connection URL format
The connection string should be:
```
postgresql://postgres:34761234Huntley%21@db.kukmshbkzlskyuacgzbo.supabase.co:5432/postgres
```

## 8. Verify database tables exist (via MCP)
The tables should already exist from the migration we ran via MCP.

## 9. Restart server cleanly
```bash
cd apps/ai-chatbot
pkill -f "next dev"
sleep 2
pnpm dev
```

## 10. Check browser console
Open browser DevTools (F12) → Console tab to see client-side errors.

