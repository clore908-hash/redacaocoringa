import { NextResponse } from "next/server";
import { exigirAdmin } from "@/lib/exigir-admin";
import { createAdminClient } from "@/lib/supabase/admin";

// Apaga a conta de verdade (auth.users). "perfis" e "progresso" têm
// "on delete cascade" apontando pra auth.users, então essa única chamada já
// limpa tudo — não sobra rastro nenhum, como se a conta nunca tivesse existido.
export async function POST(request) {
  const checagem = await exigirAdmin();
  if (!checagem.ok) {
    return NextResponse.json({ error: checagem.erro }, { status: checagem.status });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const userId = body?.userId;
  if (!userId) {
    return NextResponse.json({ error: "userId ausente." }, { status: 400 });
  }
  if (userId === checagem.user.id) {
    return NextResponse.json({ error: "Você não pode apagar a própria conta por aqui." }, { status: 400 });
  }

  try {
    const admin = createAdminClient();
    const { error } = await admin.auth.admin.deleteUser(userId);
    if (error) {
      return NextResponse.json({ error: error.message || "Não foi possível apagar a conta." }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Erro ao apagar conta:", e);
    return NextResponse.json({ error: e.message || "Erro inesperado ao apagar a conta." }, { status: 500 });
  }
}
