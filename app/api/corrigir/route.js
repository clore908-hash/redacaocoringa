import { NextResponse } from "next/server";
import { gerarJSON } from "@/lib/ia-providers";

// Executa no servidor: nenhuma chave chega ao navegador.
// Recebe { tema, textoCompleto } e devolve o JSON de correção pronto para
// o componente Treinar renderizar.

const SYSTEM_PROMPT = `Você é um corretor especializado em redações do ENEM, seguindo a Matriz de Referência oficial (5 competências, cada uma avaliada em 6 níveis de 0 a 5, valendo respectivamente 0, 40, 80, 120, 160 ou 200 pontos).
Responda SOMENTE com um objeto JSON válido, sem markdown, sem crases, sem nenhum texto antes ou depois, exatamente neste formato:
{"notaTotal":0,"competencias":[{"numero":1,"nivel":0,"comentario":""},{"numero":2,"nivel":0,"comentario":""},{"numero":3,"nivel":0,"comentario":""},{"numero":4,"nivel":0,"comentario":""},{"numero":5,"nivel":0,"comentario":""}],"elementos":{"agente":true,"acao":true,"modoMeio":true,"efeito":true,"detalhamento":true},"pontosFortes":[""],"melhorias":[""]}
"nivel" é um inteiro de 0 a 5 para cada competência. "notaTotal" é a soma dos 5 níveis multiplicados por 40 (máximo 1000). "elementos" indica se a proposta de intervenção contém, respectivamente, agente, ação, modo/meio, efeito e detalhamento (booleanos). "comentario" tem no máximo 2 frases curtas, em português do Brasil, específico e construtivo. "pontosFortes" e "melhorias" têm de 2 a 3 itens cada, frases curtas.`;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const { tema, textoCompleto } = body || {};
  if (!textoCompleto || String(textoCompleto).trim().length < 100) {
    return NextResponse.json({ error: "Texto muito curto para corrigir." }, { status: 400 });
  }
  const temaFinal = tema || "tema livre";

  const userContent = `Tema da redação: ${temaFinal}\n\nTexto do participante, redigido a partir de uma estrutura de 4 parágrafos (Abertura, Causa, Trava, Jogada/Proposta de intervenção):\n\n${textoCompleto}`;

  try {
    const resultado = await gerarJSON(SYSTEM_PROMPT, userContent, { rotulo: "corrigir" });
    return NextResponse.json(resultado);
  } catch (e) {
    console.error("Erro ao corrigir redação:", e);
    return NextResponse.json({ error: e.message || "Erro inesperado ao corrigir a redação." }, { status: 502 });
  }
}
