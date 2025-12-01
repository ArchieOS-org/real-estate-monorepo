#!/bin/bash

# Script to add Supabase environment variables to Vercel
# Run this from the apps/web directory

echo "🔐 Adding Supabase environment variables to Vercel..."
echo ""
echo "You'll need your Supabase project URL and anon key."
echo "Get them from: https://app.supabase.com/project/_/settings/api"
echo ""

# Add NEXT_PUBLIC_SUPABASE_URL
echo "Adding NEXT_PUBLIC_SUPABASE_URL..."
read -p "Enter your Supabase URL (e.g., https://xxxxx.supabase.co): " SUPABASE_URL
vercel env add NEXT_PUBLIC_SUPABASE_URL production <<< "$SUPABASE_URL"
vercel env add NEXT_PUBLIC_SUPABASE_URL preview <<< "$SUPABASE_URL"
vercel env add NEXT_PUBLIC_SUPABASE_URL development <<< "$SUPABASE_URL"

# Add NEXT_PUBLIC_SUPABASE_ANON_KEY
echo ""
echo "Adding NEXT_PUBLIC_SUPABASE_ANON_KEY..."
read -p "Enter your Supabase Anon Key: " SUPABASE_KEY
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production <<< "$SUPABASE_KEY"
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY preview <<< "$SUPABASE_KEY"
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY development <<< "$SUPABASE_KEY"

echo ""
echo "✅ Environment variables added successfully!"
echo ""
echo "Now redeploy your project:"
echo "  vercel --prod"


