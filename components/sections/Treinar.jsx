"use client";

import { useState, useEffect } from "react";
import {
  Shuffle, CheckCircle2, XCircle, Info, Target, Timer, Play, AlertCircle,
  Loader2, Sparkles, Check, ArrowRight,
} from "lucide-react";
import { TEMAS, CARTAS, ELEMENTOS, COMPETENCIAS, COMANDO_PADRAO, REPERTORIO, embaralhar } from "@/lib/data";
import { Tag, PrimaryButton, GhostButton, ProgressRing, SectionHeader } from "../UIAtoms";

/* ---------- Quiz relâmpago ---------- */
function gerarPergunta() {
  const tema = TEMAS[Math.floor(Math.random() * TEMAS.length)];
  const candidatosCertos = REPERTORIO.filter((r) => r.categorias.includes(tema.categoria));
  const certa = candidatosCertos[Math.floor(Math.random() * candidatosCertos.length)];
  const candidatosErrados = REPERTORIO.filter((r) => r.id !== certa.id && !r.categorias.includes(tema.categoria));
  const opcoes = embaralhar([certa, ...embaralhar(candidatosErrados).slice(0, 3)]);
  return { tema, certaId: certa.id, opcoes };
}

function QuizRelampago({ dados, onRegistrarQuiz }) {
  const [pergunta, setPergunta] = useState(() => gerarPergunta());
  const [selecionada, setSelecionada] = useState(null);

  const responder = (op) => {
    if (selecionada) return;
    setSelecionada(op.id);
    onRegistrarQuiz(op.id === pergunta.certaId);
  };
  const proxima = () => {
    setPergunta(gerarPergunta());
    setSelecionada(null);
  };

  const acertou = selecionada === pergunta.certaId;

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="f-mono fs-11 uppercase tracking-wide" style={{ color: "var(--muted-onink)" }}>
          placar: {dados.quiz.acertos}/{dados.quiz.total}
        </p>
        <span
          className="f-mono fs-10 px-2 py-1 rounded-full uppercase tracking-wide"
          style={{ background: "rgba(59,108,147,.14)", color: "var(--rule-soft)" }}
        >
          {pergunta.tema.categoria}
        </span>
      </div>

      <div className="rounded-2xl p-6 mb-5" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
        <p className="f-mono fs-11 uppercase tracking-wide mb-2" style={{ color: "var(--gold)" }}>
          Tema sorteado
        </p>
        <p className="f-display text-xl leading-snug" style={{ color: "var(--paper)" }}>
          {pergunta.tema.tema}
        </p>
        <p className="fs-13 mt-3" style={{ color: "var(--muted-onink)" }}>
          Qual carta do seu Banco de Repertório se conecta mais diretamente a esse tema?
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        {pergunta.opcoes.map((op) => {
          const ehCerta = op.id === pergunta.certaId;
          const ehSelecionada = selecionada === op.id;
          let estilo = { background: "var(--paper)", border: "1px solid var(--paper-3)", color: "var(--ink-text)" };
          if (selecionada) {
            if (ehCerta) estilo = { background: "rgba(63,110,82,.16)", border: "1px solid var(--pine)", color: "var(--ink-text)" };
            else if (ehSelecionada) estilo = { background: "rgba(160,74,56,.14)", border: "1px solid var(--brick)", color: "var(--ink-text)" };
            else estilo = { background: "var(--paper-2)", border: "1px solid var(--paper-3)", color: "var(--muted-onpaper)" };
          }
          return (
            <button key={op.id} onClick={() => responder(op)} disabled={!!selecionada} className="text-left rounded-xl p-4 transition-colors" style={estilo}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="f-display fs-15">{op.titulo}</div>
                  <div className="fs-11-5 mt-0.5" style={{ opacity: 0.75 }}>
                    {op.autores}
                  </div>
                </div>
                {selecionada && ehCerta && <CheckCircle2 className="w-4 h-4 flex-shrink-0" style={{ color: "var(--pine)" }} />}
                {selecionada && ehSelecionada && !ehCerta && <XCircle className="w-4 h-4 flex-shrink-0" style={{ color: "var(--brick)" }} />}
              </div>
            </button>
          );
        })}
      </div>

      {selecionada && (
        <div className="rc-fade-in mt-5 rounded-xl p-4 flex items-start gap-3" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          {acertou ? <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "var(--pine-soft)" }} /> : <Info className="w-5 h-5 flex-shrink-0" style={{ color: "var(--gold)" }} />}
          <p className="fs-13-5 leading-relaxed" style={{ color: "var(--muted-onink)" }}>
            {acertou ? "Boa! " : `A carta mais direta aqui era \u201C${REPERTORIO.find((r) => r.id === pergunta.certaId)?.titulo}\u201D. `}
            Pode haver mais de uma carta que funcione — aqui treinamos a conexão mais direta.
          </p>
        </div>
      )}

      <div className="mt-6">
        <PrimaryButton onClick={proxima} icon={Shuffle}>
          Próximo tema
        </PrimaryButton>
      </div>
    </div>
  );
}

/* ---------- Simulado guiado ---------- */
function useCronometro(inicialSegundos) {
  const [segundos, setSegundos] = useState(inicialSegundos);
  const [rodando, setRodando] = useState(false);
  useEffect(() => {
    if (!rodando) return;
    const id = setInterval(() => {
      setSegundos((s) => {
        if (s <= 1) { setRodando(false); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [rodando]);
  return { segundos, rodando, setRodando, resetar: (novo) => { setSegundos(novo); setRodando(false); } };
}
function formatarTempo(s) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const sec = (s % 60).toString().padStart(2, "0");
  return `${m}:${sec}`;
}

// A correção roda no servidor (app/api/corrigir/route.js), que guarda a
// ANTHROPIC_API_KEY em segredo. O cliente só envia o tema e o texto.
async function corrigirComIA(tema, textoCompleto) {
  const resp = await fetch("/api/corrigir", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tema, textoCompleto }),
  });
  if (!resp.ok) {
    const corpo = await resp.json().catch(() => ({}));
    throw new Error(corpo.error || "request-failed");
  }
  return resp.json();
}

async function sortearTemaComIA(temasUsados) {
  const resp = await fetch("/api/sortear-tema", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ temasUsados }),
  });
  if (!resp.ok) {
    const corpo = await resp.json().catch(() => ({}));
    throw new Error(corpo.error || "request-failed");
  }
  return resp.json();
}

function BarraCompetencia({ c, ultimo }) {
  const pct = (c.nivel / 5) * 100;
  const cor = c.nivel >= 4 ? "var(--pine)" : c.nivel >= 2 ? "var(--gold)" : "var(--brick)";
  return (
    <div className="py-3" style={{ borderBottom: ultimo ? "none" : "1px solid var(--paper-3)" }}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="f-body fs-13 font-semibold" style={{ color: "var(--ink)" }}>
          Competência {c.numero} <span className="font-normal" style={{ color: "var(--muted-onpaper)" }}>· {COMPETENCIAS[c.numero - 1]?.nome}</span>
        </span>
        <span className="f-mono fs-12" style={{ color: cor }}>
          {c.nivel}/5
        </span>
      </div>
      <div className="h-2 rounded-full" style={{ background: "var(--paper-2)" }}>
        <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: cor }} />
      </div>
      {c.comentario && (
        <p className="fs-12-5 mt-1.5 leading-relaxed" style={{ color: "var(--muted-onpaper)" }}>
          {c.comentario}
        </p>
      )}
    </div>
  );
}

function SimuladoGuiado({ dados, onRegistrarPratica, onRegistrarTemaVisto }) {
  const [tema, setTema] = useState(null);
  const [textos, setTextos] = useState({ abertura: "", causa: "", trava: "", jogada: "" });
  const [sorteando, setSorteando] = useState(false);
  const [erroSorteio, setErroSorteio] = useState(null);
  const [corrigindo, setCorrigindo] = useState(false);
  const [correcao, setCorrecao] = useState(null);
  const [erro, setErro] = useState(null);
  const cronometro = useCronometro(55 * 60);

  const sortear = async () => {
    setSorteando(true);
    setErroSorteio(null);
    // manda pra IA tanto o histórico da pessoa quanto o banco fixo, pra
    // nunca sugerir algo que ela já viu de nenhuma das duas fontes.
    const temasConhecidos = [...(dados?.temasVistos || []), ...TEMAS.map((t) => t.tema)];

    let novoTema = null;
    let erroGeracao = null;
    try {
      let resultado = await sortearTemaComIA(temasConhecidos);
      if (temasConhecidos.some((t) => t.toLowerCase() === String(resultado?.tema).toLowerCase())) {
        resultado = await sortearTemaComIA(temasConhecidos); // repetiu por acaso, tenta 1x de novo
      }
      novoTema = { categoria: resultado.categoria, tema: resultado.tema, textos: resultado.textos };
    } catch (e) {
      erroGeracao = e?.message && e.message !== "request-failed" ? e.message : "As IAs configuradas não responderam.";
      // sem IA disponível: cai pro banco fixo, evitando repetir o que já foi visto
      const vistos = new Set(dados?.temasVistos || []);
      const disponiveis = TEMAS.filter((t) => !vistos.has(t.tema));
      const banco = disponiveis.length > 0 ? disponiveis : TEMAS;
      novoTema = banco[Math.floor(Math.random() * banco.length)];
      setErroSorteio(`Não consegui gerar um tema novo com a IA agora (${erroGeracao}). Usei um tema do banco local.`);
    }

    setTema(novoTema);
    onRegistrarTemaVisto(novoTema.tema);
    setTextos({ abertura: "", causa: "", trava: "", jogada: "" });
    setCorrecao(null);
    setErro(null);
    cronometro.resetar(55 * 60);
    setSorteando(false);
  };

  const totalChars = Object.values(textos).join(" ").trim().length;
  const podeCorrigir = totalChars >= 280 && !corrigindo;

  const handleCorrigir = async () => {
    setCorrigindo(true);
    setErro(null);
    setCorrecao(null);
    try {
      const textoCompleto = [
        `ABERTURA (Introdução): ${textos.abertura}`,
        `CAUSA (Desenvolvimento 1): ${textos.causa}`,
        `TRAVA (Desenvolvimento 2): ${textos.trava}`,
        `JOGADA (Conclusão / Proposta de intervenção): ${textos.jogada}`,
      ].join("\n\n");
      const resultado = await corrigirComIA(tema?.tema || "tema livre", textoCompleto);
      setCorrecao(resultado);
      onRegistrarPratica(tema?.tema || "tema livre");
    } catch (e) {
      const motivo = e?.message && e.message !== "request-failed" ? e.message : null;
      setErro(
        motivo ||
          "Não consegui analisar sua redação agora. Veja o terminal onde o \"npm run dev\" está rodando — o erro real aparece lá."
      );
    } finally {
      setCorrigindo(false);
    }
  };

  const CAMPOS = [
    { chave: "abertura", carta: CARTAS[0] },
    { chave: "causa", carta: CARTAS[1] },
    { chave: "trava", carta: CARTAS[2] },
    { chave: "jogada", carta: CARTAS[3] },
  ];

  if (!tema) {
    return (
      <div className="text-center py-16 sm:py-20 rounded-3xl" style={{ background: "var(--ink-2)", border: "1px dashed var(--ink-3)" }}>
        {sorteando ? (
          <>
            <Loader2 className="w-11 h-11 mx-auto rc-spin" style={{ color: "var(--gold)" }} />
            <h3 className="f-display text-2xl mt-4" style={{ color: "var(--paper)" }}>
              Gerando uma proposta inédita&#8230;
            </h3>
            <p className="text-sm mt-2 max-w-sm mx-auto" style={{ color: "var(--muted-onink)" }}>
              A IA está criando um tema novo, com textos de apoio no formato do ENEM.
            </p>
          </>
        ) : (
          <>
            <Target className="w-11 h-11 mx-auto" style={{ color: "var(--gold)" }} />
            <h3 className="f-display text-2xl mt-4" style={{ color: "var(--paper)" }}>
              Sorteie uma proposta e monte sua redação
            </h3>
            <p className="text-sm mt-2 max-w-sm mx-auto" style={{ color: "var(--muted-onink)" }}>
              A IA gera um tema inédito a cada sorteio, com textos de apoio no formato do ENEM —
              nunca repete um tema que você já recebeu. Você escreve as 4 Cartas e recebe uma
              correção comentada por competência.
            </p>
            {erroSorteio && (
              <p className="fs-12 mt-3 max-w-sm mx-auto" style={{ color: "var(--brick-soft)" }}>
                {erroSorteio}
              </p>
            )}
            <div className="mt-6">
              <PrimaryButton onClick={sortear} icon={Shuffle}>
                Sortear proposta
              </PrimaryButton>
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <span
          className="f-mono fs-10 px-2 py-0.5 rounded-full uppercase tracking-wide"
          style={{ background: "rgba(59,108,147,.14)", color: "var(--rule-soft)" }}
        >
          {tema.categoria}
        </span>
        <div className="flex items-center gap-3">
          <div className="f-mono text-lg px-3 py-2 rounded-lg" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)", color: cronometro.segundos < 300 ? "var(--brick-soft)" : "var(--paper)" }}>
            {formatarTempo(cronometro.segundos)}
          </div>
          <button
            onClick={() => cronometro.setRodando((r) => !r)}
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)", color: "var(--gold)" }}
          >
            {cronometro.rodando ? <Timer className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <GhostButton onClick={sortear} icon={sorteando ? undefined : Shuffle} tone="onink">
            {sorteando ? <Loader2 className="w-4 h-4 rc-spin" /> : "Novo tema"}
          </GhostButton>
        </div>
      </div>

      {erroSorteio && (
        <div className="rc-fade-in mb-5 rounded-xl p-3.5 flex items-start gap-2.5" style={{ background: "rgba(160,74,56,.14)", border: "1px solid var(--brick)" }}>
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--brick-soft)" }} />
          <p className="fs-12" style={{ color: "var(--paper)" }}>{erroSorteio}</p>
        </div>
      )}

      {/* Proposta no formato ENEM: textos de apoio + comando */}
      <div className="rounded-2xl p-5 sm:p-7 mb-6 bg-paper paper-grain" style={{ border: "1px solid var(--paper-3)" }}>
        <p className="f-mono fs-10 uppercase tracking-wide mb-5" style={{ color: "var(--muted-onpaper)" }}>
          Proposta de redação
        </p>
        <div className="space-y-5">
          {tema.textos.map((t) => (
            <div key={t.rotulo}>
              <p className="f-mono fs-10 uppercase tracking-wide mb-1.5" style={{ color: "var(--rule)" }}>
                {t.rotulo}
              </p>
              <p className="fs-13-5 leading-relaxed" style={{ color: "var(--ink-text)" }}>
                {t.corpo}
              </p>
            </div>
          ))}
        </div>
        <p className="fs-13-5 leading-relaxed mt-6 pt-5" style={{ color: "var(--ink-text)", borderTop: "1px dashed var(--paper-3)" }}>
          {COMANDO_PADRAO} Tema: <strong className="f-display" style={{ color: "var(--ink)" }}>&#8220;{tema.tema}&#8221;</strong>
        </p>
      </div>

      <div className="space-y-5">
        {CAMPOS.map(({ chave, carta }) => (
          <div key={chave} className="rounded-2xl p-5 bg-paper paper-grain" style={{ border: "1px solid var(--paper-3)" }}>
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="f-mono w-7 h-7 rounded-full flex items-center justify-center fs-12" style={{ background: "var(--ink)", color: "var(--gold-soft)" }}>
                {carta.numero}
              </div>
              <span className="f-display fs-16" style={{ color: "var(--ink)" }}>{carta.nome}</span>
              <span className="fs-12" style={{ color: "var(--muted-onpaper)" }}>· {carta.subtitulo}</span>
            </div>
            <p className="fs-12 mb-2.5" style={{ color: "var(--muted-onpaper)" }}>
              Slots: {carta.slots.map((s) => s.rotulo).join(" \u2192 ")}
              {carta.formula ? ` \u2014 fórmula: ${carta.formula}` : ""}
            </p>
            <textarea
              value={textos[chave]}
              onChange={(e) => setTextos((t) => ({ ...t, [chave]: e.target.value }))}
              placeholder={`Escreva o parágrafo \u201C${carta.nome}\u201D encaixando seus slots coringa...`}
              rows={3}
              className="w-full rounded-xl p-3.5 fs-14 leading-relaxed resize-none f-body"
              style={{ background: "var(--paper-2)", border: "1px solid var(--paper-3)", color: "var(--ink-text)" }}
            />
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-5 flex-wrap gap-3">
        <span className="f-mono fs-12" style={{ color: "var(--muted-onink)" }}>
          {totalChars} caracteres {totalChars < 280 && `(mínimo 280 para corrigir)`}
        </span>
        <PrimaryButton onClick={handleCorrigir} disabled={!podeCorrigir} icon={corrigindo ? undefined : Sparkles}>
          {corrigindo ? (
            <>
              <Loader2 className="w-4 h-4 rc-spin" /> Analisando sua redação&#8230;
            </>
          ) : (
            "Corrigir com IA"
          )}
        </PrimaryButton>
      </div>

      {erro && (
        <div className="rc-fade-in mt-5 rounded-xl p-4 flex items-start gap-3" style={{ background: "rgba(160,74,56,.14)", border: "1px solid var(--brick)" }}>
          <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "var(--brick-soft)" }} />
          <p className="fs-13-5" style={{ color: "var(--paper)" }}>{erro}</p>
        </div>
      )}

      {correcao && (
        <div className="rc-fade-in mt-7 rounded-2xl overflow-hidden bg-paper" style={{ border: "1px solid var(--paper-3)" }}>
          <div className="p-6 flex items-center gap-5" style={{ background: "var(--ink)" }}>
            <ProgressRing value={(correcao.notaTotal / 1000) * 100} size={80} color="var(--gold)">
              <span className="f-mono text-lg" style={{ color: "var(--paper)" }}>{correcao.notaTotal}</span>
            </ProgressRing>
            <div>
              <p className="f-mono fs-10 uppercase tracking-wide" style={{ color: "var(--gold)" }}>Nota estimada por IA</p>
              <p className="f-display text-2xl" style={{ color: "var(--paper)" }}>{correcao.notaTotal} / 1000</p>
            </div>
          </div>

          <div className="p-6">
            <div>
              {correcao.competencias?.map((c, i) => (
                <BarraCompetencia key={c.numero} c={c} ultimo={i === (correcao.competencias.length - 1)} />
              ))}
            </div>

            <div className="mt-5 pt-5" style={{ borderTop: "1px solid var(--paper-3)" }}>
              <p className="f-mono fs-11 uppercase tracking-wide mb-3" style={{ color: "var(--rule)" }}>
                Os 5 elementos da Jogada
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {ELEMENTOS.map((e) => {
                  const presente = correcao.elementos?.[e.id];
                  return (
                    <div key={e.id} className="flex items-center gap-1.5 rounded-lg px-2.5 py-2" style={{ background: presente ? "rgba(63,110,82,.14)" : "rgba(160,74,56,.1)" }}>
                      {presente ? <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--pine)" }} /> : <XCircle className="w-3.5 h-3.5 flex-shrink-0" style={{ color: "var(--brick)" }} />}
                      <span className="fs-11-5" style={{ color: "var(--ink-text)" }}>{e.nome}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6 mt-6">
              <div>
                <p className="f-mono fs-11 uppercase tracking-wide mb-2.5" style={{ color: "var(--pine)" }}>Pontos fortes</p>
                <ul className="space-y-2">
                  {correcao.pontosFortes?.map((p, i) => (
                    <li key={i} className="fs-13-5 flex items-start gap-2" style={{ color: "var(--ink-text)" }}>
                      <Check className="w-3.5 h-3.5 mt-1 flex-shrink-0" style={{ color: "var(--pine)" }} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="f-mono fs-11 uppercase tracking-wide mb-2.5" style={{ color: "var(--brick)" }}>Para melhorar</p>
                <ul className="space-y-2">
                  {correcao.melhorias?.map((p, i) => (
                    <li key={i} className="fs-13-5 flex items-start gap-2" style={{ color: "var(--ink-text)" }}>
                      <ArrowRight className="w-3.5 h-3.5 mt-1 flex-shrink-0" style={{ color: "var(--brick)" }} /> {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function Treinar({ dados, onRegistrarQuiz, onRegistrarPratica, onRegistrarTemaVisto }) {
  const [modo, setModo] = useState("quiz");
  return (
    <div className="rc-fade-up">
      <SectionHeader
        eyebrow="Módulo 4 de 5"
        title="Treinar"
        description="Prática ativa: conecte repertório a temas na velocidade de um quiz, ou monte uma redação completa — com textos de apoio, no formato do ENEM — e receba correção comentada."
        icon={Target}
      />

      <div className="flex gap-2 mb-8">
        <Tag active={modo === "quiz"} onClick={() => setModo("quiz")} tone="gold">Quiz relâmpago</Tag>
        <Tag active={modo === "simulado"} onClick={() => setModo("simulado")} tone="gold">Simulado guiado</Tag>
      </div>

      {modo === "quiz" ? (
        <QuizRelampago dados={dados} onRegistrarQuiz={onRegistrarQuiz} />
      ) : (
        <SimuladoGuiado dados={dados} onRegistrarPratica={onRegistrarPratica} onRegistrarTemaVisto={onRegistrarTemaVisto} />
      )}
    </div>
  );
}
