import { NextResponse } from "next/server";
import { exigirAdmin } from "@/lib/exigir-admin";
import { createAdminClient } from "@/lib/supabase/admin";

function gerarSenha() {
  const alfabeto = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  let senha = "";
  for (let i = 0; i < 12; i++) {
    senha += alfabeto[Math.floor(Math.random() * alfabeto.length)];
  }
  return senha;
}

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

  const email = String(body?.email || "").trim().toLowerCase();
  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "E-mail inválido." }, { status: 400 });
  }

  const senha = gerarSenha();

  try {
    const admin = createAdminClient();

    const { data: criado, error: erroCriacao } = await admin.auth.admin.createUser({
      email,
      password: senha,
      email_confirm: true,
    });
    if (erroCriacao) {
      const msg = erroCriacao.message?.includes("already registered")
        ? "Já existe uma conta com esse e-mail."
        : erroCriacao.message || "Não foi possível criar a conta.";
      return NextResponse.json({ error: msg }, { status: 400 });
    }

    const userId = criado.user.id;
    const expiraEm = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    // O gatilho ao_criar_usuario já deve ter criado a linha em "perfis"
    // (status pendente); aqui a aprovamos e marcamos o prazo de 24h.
    const { error: erroPerfil } = await admin
      .from("perfis")
      .upsert(
        { user_id: userId, email, status: "aprovado", admin: false, expira_em: expiraEm, decidido_em: new Date().toISOString() },
        { onConflict: "user_id" }
      );
    if (erroPerfil) {
      console.error("Erro ao configurar perfil da conta de teste:", erroPerfil.message);
      return NextResponse.json({ error: "Conta criada, mas houve um problema ao configurar o acesso. Confira o painel." }, { status: 500 });
    }

    return NextResponse.json({ email, senha, expiraEm });
  } catch (e) {
    console.error("Erro ao criar conta de teste:", e);
    return NextResponse.json({ error: e.message || "Erro inesperado ao criar a conta." }, { status: 500 });
  }
}
