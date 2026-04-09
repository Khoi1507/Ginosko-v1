import { createClient } from '@supabase/supabase-js';
import { env, hasSupabaseClientEnv } from '@/lib/config/env';

export const getSupabaseClient = () => {
  if (!hasSupabaseClientEnv) return null;
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL!, env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
};
