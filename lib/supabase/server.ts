import { createClient } from '@supabase/supabase-js';
import { env, hasSupabaseServerEnv } from '@/lib/config/env';

export const getSupabaseServerClient = () => {
  if (!hasSupabaseServerEnv) return null;
  return createClient(env.NEXT_PUBLIC_SUPABASE_URL!, env.SUPABASE_SERVICE_ROLE_KEY!);
};
