// lib/progresso.js
// Camada de persistência do progresso do usuário, agora no Supabase
// (tabela "progresso", uma linha por usuário, protegida por RLS).
// Mantém o mesmo formato de dados usado no motor de repetição espaçada:
// { cartoes, log, quiz, pratica, temasVistos }.

export const DADOS_PADRAO = {
  cartoes: {},
  log: {},
  quiz: { acertos: 0, total: 0 },
  pratica: [],
  temasVistos: [],
};

// Erros do Supabase/Postgrest costumam aparecer como "{}" no console porque
// message/code/details/hint não são enumeráveis por padrão — por isso
// puxamos os campos manualmente pra sempre logar algo diagnosticável.
function detalharErro(error) {
  if (!error) return "erro desconhecido";
  const partes = [error.message, error.code && `código: ${error.code}`, error.details, error.hint].filter(Boolean);
  return partes.length > 0 ? partes.join(" | ") : JSON.stringify(error);
}

export async function carregarProgresso(supabase, userId) {
  try {
    const { data, error } = await supabase
      .from("progresso")
      .select("cartoes, log, quiz, pratica, temas_vistos")
      .eq("user_id", userId)
      .maybeSingle();

    if (error) {
      console.error("Não foi possível carregar o progresso agora:", detalharErro(error));
      return DADOS_PADRAO;
    }
    if (!data) return DADOS_PADRAO;

    return {
      cartoes: data.cartoes || {},
      log: data.log || {},
      quiz: data.quiz || { acertos: 0, total: 0 },
      pratica: data.pratica || [],
      temasVistos: data.temas_vistos || [],
    };
  } catch (e) {
    console.error("Não foi possível carregar o progresso agora:", e?.message || e);
    return DADOS_PADRAO;
  }
}

export async function salvarProgresso(supabase, userId, dados) {
  try {
    const { error } = await supabase.from("progresso").upsert(
      {
        user_id: userId,
        cartoes: dados.cartoes,
        log: dados.log,
        quiz: dados.quiz,
        pratica: dados.pratica,
        temas_vistos: dados.temasVistos || [],
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id" }
    );
    if (error) {
      console.error("Não foi possível salvar o progresso agora:", detalharErro(error));
      return false;
    }
    return true;
  } catch (e) {
    console.error("Não foi possível salvar o progresso agora:", e?.message || e);
    return false;
  }
}
