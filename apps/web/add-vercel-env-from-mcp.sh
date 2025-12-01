#!/bin/bash

# Script to add Supabase environment variables to Vercel
# Uses credentials retrieved via MCP

echo "🔐 Adding Supabase environment variables to Vercel..."
echo ""

# Supabase credentials (retrieved via MCP)
SUPABASE_URL="https://kukmshbkzlskyuacgzbo.supabase.co"
SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt1a21zaGJremxza3l1YWNnemJvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI3OTUyOTAsImV4cCI6MjA3ODM3MTI5MH0.Jax3HtgBuu5COWr_p0mXiVuXlCFDsQaj9VUEQGxUOcE"

# Add to production
echo "Adding NEXT_PUBLIC_SUPABASE_URL to production..."
echo "$SUPABASE_URL" | vercel env add NEXT_PUBLIC_SUPABASE_URL production

echo ""
echo "Adding NEXT_PUBLIC_SUPABASE_ANON_KEY to production..."
echo "$SUPABASE_ANON_KEY" | vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production

# Add to preview
echo ""
echo "Adding NEXT_PUBLIC_SUPABASE_URL to preview..."
echo "$SUPABASE_URL" | vercel env add NEXT_PUBLIC_SUPABASE_URL preview

echo ""
echo "Adding NEXT_PUBLIC_SUPABASE_ANON_KEY to preview..."
echo "$SUPABASE_ANON_KEY" | vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY preview

# Add to development
echo ""
echo "Adding NEXT_PUBLIC_SUPABASE_URL to development..."
echo "$SUPABASE_URL" | vercel env add NEXT_PUBLIC_SUPABASE_URL development

echo ""
echo "Adding NEXT_PUBLIC_SUPABASE_ANON_KEY to development..."
echo "$SUPABASE_ANON_KEY" | vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY development

echo ""
echo "✅ Environment variables added successfully!"
echo ""
echo "Now redeploy your project:"
echo "  vercel --prod"

