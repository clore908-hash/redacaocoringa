// lib/ia-providers.js
// Camada única de acesso a IA, reaproveitada por qualquer rota da API que
// precise de uma resposta em JSON (correção de redação, geração de temas,
// etc.). Tenta, em ordem, Gemini -> OpenRouter -> Anthropic — a primeira
// chave configurada que responder é usada; se falhar (sem crédito, fora do
// ar, limite atingido), a próxima assume sozinha.

function extrairJSON(textoResposta) {
  const limpo = textoResposta.replace(/```json|```/g, "").trim();
  return JSON.parse(limpo);
}

/* ============================================================
   GOOGLE GEMINI — gratuito, sem cartão de crédito
   ============================================================ */
const MODELOS_GEMINI_CANDIDATOS = [
  process.env.GEMINI_MODEL,
  "gemini-3.5-flash",
  "gemini-2.5-flash",
  "gemini-2.0-flash",
  "gemini-flash-latest",
].filter(Boolean);

// Gemini 2.5/3 "pensam" antes de responder, e esses tokens de raciocínio são
// descontados do mesmo maxOutputTokens da resposta — sem isso, o modelo pode
// gastar todo o limite pensando e devolver uma resposta vazia.
function configDePensamentoGemini(modelo) {
  if (/gemini-3/.test(modelo)) return { thinkingLevel: "low" };
  if (/gemini-2\.5/.test(modelo)) return { thinkingBudget: 0 };
  return null;
}

async function tentarModeloGemini(apiKey, modelo, systemPrompt, userContent) {
  const generationConfig = { maxOutputTokens: 4000, temperature: 0.7, responseMimeType: "application/json" };
  const pensamento = configDePensamentoGemini(modelo);
  if (pensamento) generationConfig.thinkingConfig = pensamento;

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${modelo}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: "user", parts: [{ text: userContent }] }],
        generationConfig,
      }),
    }
  );

  if (!resp.ok) {
    const detalhe = await resp.text().catch(() => "");
    return { ok: false, status: resp.status, detalhe };
  }

  const data = await resp.json();
  const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!texto) {
    const motivo = data?.candidates?.[0]?.finishReason;
    return { ok: false, status: 0, detalhe: `resposta sem texto${motivo ? ` (motivo: ${motivo})` : ""}` };
  }
  try {
    return { ok: true, resultado: extrairJSON(texto) };
  } catch {
    return { ok: false, status: 0, detalhe: `JSON inválido: ${texto.slice(0, 300)}` };
  }
}

async function comGemini(apiKey, systemPrompt, userContent) {
  let ultimoErro = null;
  for (const modelo of MODELOS_GEMINI_CANDIDATOS) {
    const r = await tentarModeloGemini(apiKey, modelo, systemPrompt, userContent);
    if (r.ok) {
      console.log(`[ia] Gemini OK com "${modelo}"`);
      return r.resultado;
    }
    console.error(`[ia] Gemini "${modelo}" falhou: HTTP ${r.status} — ${r.detalhe}`);
    ultimoErro = r;
    if (r.status !== 404 && r.status !== 0) break;
  }
  const status = ultimoErro?.status;
  throw new Error(`Gemini falhou (HTTP ${status ?? "?"}) — ${ultimoErro?.detalhe || "sem detalhes"}`);
}

/* ============================================================
   OPENROUTER — agrega várias IAs, tem rota gratuita própria
   ============================================================ */
async function comOpenRouter(apiKey, systemPrompt, userContent) {
  // "openrouter/free" deixa o próprio OpenRouter escolher, entre os modelos
  // gratuitos disponíveis no momento, um que suporte saída estruturada —
  // evita fixar um nome de modelo específico, que muda com frequência.
  const modelo = process.env.OPENROUTER_MODEL || "openrouter/free";

  const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: modelo,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userContent },
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
    }),
  });

  if (!resp.ok) {
    const detalhe = await resp.text().catch(() => "");
    console.error("OpenRouter API error:", resp.status, detalhe);
    let dica = "";
    if (resp.status === 401) dica = " Chave do OpenRouter inválida.";
    else if (resp.status === 429) dica = " Limite gratuito do OpenRouter atingido.";
    throw new Error(`OpenRouter falhou (HTTP ${resp.status}).${dica}`);
  }

  const data = await resp.json();
  const texto = data?.choices?.[0]?.message?.content;
  if (!texto) {
    console.error("Resposta do OpenRouter sem texto:", JSON.stringify(data).slice(0, 500));
    throw new Error("OpenRouter não devolveu uma resposta utilizável.");
  }
  try {
    return extrairJSON(texto);
  } catch {
    console.error("Falha ao interpretar JSON do OpenRouter:", texto.slice(0, 500));
    throw new Error("Não consegui interpretar a resposta do OpenRouter.");
  }
}

/* ============================================================
   ANTHROPIC — paga por uso, geralmente a de melhor qualidade
   ============================================================ */
async function comAnthropic(apiKey, systemPrompt, userContent) {
  const resp = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-sonnet-5",
      max_tokens: 1500,
      system: systemPrompt,
      messages: [{ role: "user", content: userContent }],
    }),
  });

  if (!resp.ok) {
    const detalhe = await resp.text().catch(() => "");
    console.error("Anthropic API error:", resp.status, detalhe);
    let dica = "";
    if (resp.status === 401) dica = " Chave inválida/revogada.";
    else if (resp.status === 400 && detalhe.includes("credit balance")) dica = " Saldo insuficiente.";
    else if (resp.status === 429) dica = " Limite atingido.";
    throw new Error(`Anthropic falhou (HTTP ${resp.status}).${dica}`);
  }

  const data = await resp.json();
  const textoResposta = (data.content || []).map((b) => b.text || "").join("\n");
  try {
    return extrairJSON(textoResposta);
  } catch {
    console.error("Falha ao interpretar JSON da Anthropic:", textoResposta.slice(0, 500));
    throw new Error("Não consegui interpretar a resposta da Anthropic.");
  }
}

/* ============================================================
   ORQUESTRAÇÃO — tenta cada provedor configurado, em ordem,
   até um funcionar. Usado por qualquer rota que precise de IA.
   ============================================================ */
export async function gerarJSON(systemPrompt, userContent, { rotulo = "ia" } = {}) {
  const provedores = [];
  if (process.env.GEMINI_API_KEY) {
    provedores.push({ nome: "Gemini", fn: () => comGemini(process.env.GEMINI_API_KEY, systemPrompt, userContent) });
  }
  if (process.env.OPENROUTER_API_KEY) {
    provedores.push({ nome: "OpenRouter", fn: () => comOpenRouter(process.env.OPENROUTER_API_KEY, systemPrompt, userContent) });
  }
  if (process.env.ANTHROPIC_API_KEY) {
    provedores.push({ nome: "Anthropic", fn: () => comAnthropic(process.env.ANTHROPIC_API_KEY, systemPrompt, userContent) });
  }

  if (provedores.length === 0) {
    throw new Error("Nenhuma chave de IA configurada no servidor (GEMINI_API_KEY, OPENROUTER_API_KEY ou ANTHROPIC_API_KEY).");
  }

  const erros = [];
  for (const provedor of provedores) {
    try {
      console.log(`[${rotulo}] tentando ${provedor.nome}...`);
      const resultado = await provedor.fn();
      console.log(`[${rotulo}] sucesso com ${provedor.nome}`);
      return resultado;
    } catch (e) {
      console.error(`[${rotulo}] ${provedor.nome} falhou:`, e.message);
      erros.push(`${provedor.nome}: ${e.message}`);
    }
  }

  throw new Error(`Todas as IAs configuradas falharam agora.\n${erros.join("\n")}\nTente de novo em instantes.`);
}
