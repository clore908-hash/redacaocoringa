import { createClient as createSupabaseClient } from "@supabase/supabase-js";

// Cliente com a chave "service_role": ignora RLS e pode criar/apagar contas
// de verdade (supabase.auth.admin.*). NUNCA importar isso em um arquivo com
// "use client" — só em Route Handlers/Server Components, e sempre depois
// de confirmar que quem está pedindo é admin.
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const chave = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!chave) {
    throw new Error("SUPABASE_SERVICE_ROLE_KEY não configurada no servidor.");
  }
  return createSupabaseClient(url, chave, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
