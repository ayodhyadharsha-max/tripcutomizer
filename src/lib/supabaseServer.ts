import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

let isSupabaseDisabledUntil = 0;

export const markSupabaseOffline = (cooldownMs = 15000) => {
  isSupabaseDisabledUntil = Date.now() + cooldownMs;
  console.warn(`[Supabase Circuit Breaker] Marked Supabase offline for ${cooldownMs}ms`);
};

export const markSupabaseOnline = () => {
  isSupabaseDisabledUntil = 0;
};

export const isSupabaseOffline = (): boolean => {
  return Date.now() < isSupabaseDisabledUntil;
};

export const hasSupabaseServiceRole = (): boolean => {
  return Boolean(supabaseUrl && supabaseServiceKey && !supabaseUrl.includes('placeholder'));
};

export async function withTimeout<T = any>(
  promise: PromiseLike<T>,
  ms = 10000,
  errorMsg = 'Supabase operation timed out'
): Promise<T> {
  let timer: NodeJS.Timeout;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(errorMsg)), ms);
  });
  return Promise.race([
    Promise.resolve(promise).then((res) => {
      clearTimeout(timer);
      return res;
    }),
    timeoutPromise,
  ]);
}

export const getSupabaseServer = (): SupabaseClient | null => {
  if (isSupabaseOffline()) {
    return null;
  }
  const key = supabaseServiceKey || supabaseAnonKey;
  if (!supabaseUrl || !key || supabaseUrl.includes('placeholder')) {
    return null;
  }
  return createClient(supabaseUrl, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

export const getSupabaseAdminClient = (): SupabaseClient | null => {
  if (!hasSupabaseServiceRole()) {
    return null;
  }
  return createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
};

export default getSupabaseServer;
