import { createClient } from "@supabase/supabase-js";

/**
 * Supabase 클라이언트
 * 키는 .env(로컬) 또는 Vercel 환경변수(배포)에서만 읽는다. 코드에 키를 적지 않는다.
 * 값이 없으면 null → gamesApi가 임시(메모리) 저장소를 쓴다.
 */
const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;
export const isRemote = Boolean(supabase);
