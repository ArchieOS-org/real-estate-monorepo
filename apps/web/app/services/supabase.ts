import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// Validate environment variables
if (!supabaseUrl || !supabaseAnonKey) {
  const errorMessage = 'Missing Supabase environment variables. Please set:\n' +
    '- NEXT_PUBLIC_SUPABASE_URL\n' +
    '- NEXT_PUBLIC_SUPABASE_ANON_KEY\n\n' +
    'Add them in Vercel project settings or .env.local file.';
  
  if (typeof window === 'undefined') {
    // Server-side: log error but don't throw during module load
    // This allows the app to load and show a proper error page
    console.error(errorMessage);
  } else {
    // Client-side: warn but don't crash
    console.error('Supabase environment variables are missing');
  }
}

// Create client - will use placeholder values if env vars are missing
// This prevents crashes but queries will fail gracefully
let supabase: SupabaseClient;

if (supabaseUrl && supabaseAnonKey) {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  // Create a client with placeholder values to prevent crashes
  // Actual queries will fail, but the app won't crash on load
  supabase = createClient(
    'https://placeholder.supabase.co',
    'placeholder-key'
  );
}

export { supabase };