import { createServerClient } from "@supabase/ssr";
import { NextResponse } from "next/server";

// Renova a sessão do Supabase a cada request e protege as rotas do app:
// - Sem login -> manda pra /login (exceto /login e /auth, que são públicas).
// - Logado mas ainda não aprovado (nem admin) -> manda pra /aguardando.
// - /admin só é acessível para quem tem perfis.admin = true.
// (Next.js 16 renomeou middleware.js -> proxy.js; a API é a mesma.)
export async function proxy(request) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;
  const rotaPublica = pathname.startsWith("/login") || pathname.startsWith("/auth") || pathname.startsWith("/teste-gratis");
  const rotaAguardando = pathname.startsWith("/aguardando");
  const rotaExpirado = pathname.startsWith("/expirado");
  const rotaAdmin = pathname.startsWith("/admin");

  if (!user && !rotaPublica) {
    const url = request.nextUrl.clone();
    // Visitante não-logado na raiz vê a landing page do teste grátis;
    // em qualquer outra rota protegida, vai pro login normalmente.
    url.pathname = pathname === "/" ? "/teste-gratis" : "/login";
    return NextResponse.redirect(url);
  }

  if (user && pathname.startsWith("/login")) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    return NextResponse.redirect(url);
  }

  if (user && !rotaPublica) {
    const { data: perfil, error: erroPerfil } = await supabase
      .from("perfis")
      .select("status, admin, expira_em")
      .eq("user_id", user.id)
      .maybeSingle();

    if (erroPerfil) {
      // A tabela "perfis" provavelmente ainda não existe (schema.sql não
      // rodado) ou outro problema de configuração. Bloqueamos por padrão
      // (mais seguro), mas isso fica registrado nos logs da função pra
      // ser fácil de diagnosticar.
      console.error("[proxy] falha ao consultar perfis:", erroPerfil.message);
    }

    const eAdmin = !!perfil?.admin;
    const expirou = !eAdmin && !!perfil?.expira_em && new Date(perfil.expira_em).getTime() < Date.now();
    const aprovado = eAdmin || (perfil?.status === "aprovado" && !expirou);

    if (expirou && !rotaExpirado) {
      const url = request.nextUrl.clone();
      url.pathname = "/expirado";
      return NextResponse.redirect(url);
    }

    if (!expirou && rotaExpirado) {
      const url = request.nextUrl.clone();
      url.pathname = aprovado ? "/" : "/aguardando";
      return NextResponse.redirect(url);
    }

    if (!aprovado && !expirou && !rotaAguardando) {
      const url = request.nextUrl.clone();
      url.pathname = "/aguardando";
      return NextResponse.redirect(url);
    }

    if (aprovado && rotaAguardando) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }

    if (rotaAdmin && !eAdmin) {
      const url = request.nextUrl.clone();
      url.pathname = "/";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
