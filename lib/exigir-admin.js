import { createClient as createServerClient } from "@/lib/supabase/server";

// Confirma que quem está chamando a rota está logado E é admin, usando a
// sessão da própria pessoa (respeitando RLS) — só depois disso é seguro
// usar o cliente com a service_role key pra fazer a operação privilegiada.
export async function exigirAdmin() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { ok: false, status: 401, erro: "Não autenticado." };
  }

  const { data: perfil } = await supabase.from("perfis").select("admin").eq("user_id", user.id).maybeSingle();

  if (!perfil?.admin) {
    return { ok: false, status: 403, erro: "Só administradores podem fazer isso." };
  }

  return { ok: true, user };
}
