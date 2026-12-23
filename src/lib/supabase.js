import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase sozlanmagan: loyiha ildizidagi .env faylida VITE_SUPABASE_URL va VITE_SUPABASE_PUBLISHABLE_KEY bo'lishi kerak (namuna: .env.example)."
  );
}

// One shared client for the whole app. The session is kept in localStorage,
// so a signed-in user stays signed in after a page reload.
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
