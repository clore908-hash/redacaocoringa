import { NextResponse } from "next/server";
import { gerarJSON } from "@/lib/ia-providers";

// Gera uma proposta de redação inédita, no formato do ENEM (tema + 2 textos
// de apoio), evitando repetir temas que essa pessoa já recebeu antes.

const CATEGORIAS = ["Saúde", "Educação", "Segurança", "Comportamento", "Meio Ambiente", "Tecnologia", "Sociedade"];

const SYSTEM_PROMPT = `Você cria propostas de redação no mesmo padrão do ENEM (Exame Nacional do Ensino Médio, Brasil) — modalidade dissertativo-argumentativa.

Gere UMA proposta original e inédita:
- "tema": uma questão social relevante (brasileira ou global), fraseada como um substantivo/oração nominal — nunca uma pergunta direta. Siga o estilo real do ENEM, por exemplo "Desafios para X no Brasil", "X na sociedade brasileira contemporânea", "Caminhos para combater X". Entre 6 e 14 palavras.
- "categoria": exatamente uma destas: ${CATEGORIAS.join(", ")}.
- "textos": exatamente 2 textos de apoio (rotulados "TEXTO I" e "TEXTO II"), cada um com 50 a 90 palavras, em português do Brasil, estilo jornalístico/institucional, contextualizando o tema com fatos ou observações plausíveis. Não invente citações de pessoas reais nem estatísticas específicas atribuídas a instituições reais — mantenha genérico (ex.: "especialistas apontam", "dados oficiais indicam").

Responda SOMENTE com JSON válido, sem markdown, sem crases, sem texto antes ou depois, exatamente neste formato:
{"tema":"","categoria":"","textos":[{"rotulo":"TEXTO I","corpo":""},{"rotulo":"TEXTO II","corpo":""}]}`;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Corpo da requisição inválido." }, { status: 400 });
  }

  const temasUsados = Array.isArray(body?.temasUsados) ? body.temasUsados : [];
  // manda só os últimos ~60 pra manter o prompt de tamanho razoável — já é
  // mais que suficiente pra cobrir qualquer sessão de estudo realista.
  const recentes = temasUsados.slice(-60);

  const userContent =
    recentes.length > 0
      ? `Estes temas já foram usados por essa pessoa — NÃO repita nenhum deles nem gere uma variação óbvia:\n${recentes.map((t) => `- ${t}`).join("\n")}\n\nGere uma proposta totalmente nova, sobre um assunto diferente de todos os listados acima.`
      : "Gere uma proposta de redação.";

  try {
    const resultado = await gerarJSON(SYSTEM_PROMPT, userContent, { rotulo: "sortear-tema" });

    if (!resultado?.tema || !Array.isArray(resultado?.textos) || resultado.textos.length === 0) {
      throw new Error("Resposta da IA incompleta.");
    }
    if (!CATEGORIAS.includes(resultado.categoria)) {
      resultado.categoria = CATEGORIAS[Math.floor(Math.random() * CATEGORIAS.length)];
    }

    return NextResponse.json(resultado);
  } catch (e) {
    console.error("Erro ao sortear tema:", e);
    return NextResponse.json({ error: e.message || "Erro inesperado ao gerar o tema." }, { status: 502 });
  }
}
