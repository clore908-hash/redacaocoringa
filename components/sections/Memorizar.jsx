"use client";

import { useState, useEffect, useMemo } from "react";
import {
  CheckCircle2, HelpCircle, RefreshCw, AlertCircle, Check, RotateCcw, Zap, Brain, Shuffle,
} from "lucide-react";
import { FLASHCARDS, BARALHOS, sm2, hojeISO } from "@/lib/data";
import { SectionHeader, Tag, PrimaryButton } from "../UIAtoms";

const AVALIACOES = [
  { rating: 0, label: "Não lembrei", cor: "var(--brick)", icon: RotateCcw },
  { rating: 1, label: "Difícil", cor: "#9C7A3C", icon: AlertCircle },
  { rating: 2, label: "Bom", cor: "var(--rule)", icon: Check },
  { rating: 3, label: "Fácil", cor: "var(--pine)", icon: Zap },
];

function formatarIntervalo(dias) {
  if (dias <= 0) return "hoje";
  if (dias === 1) return "1 dia";
  if (dias < 30) return `${dias} dias`;
  const meses = Math.round(dias / 30);
  return meses === 1 ? "1 mês" : `${meses} meses`;
}

function FlashCardView({ card, flipped, onFlip }) {
  return (
    <div className="flip-scene mx-auto w-full" style={{ maxWidth: 580, height: 320 }}>
      <div className="flip-card" style={{ transform: flipped ? "rotateY(180deg)" : "none" }}>
        <div
          className="flip-face rounded-28 p-7 sm:p-9 bg-paper paper-grain cursor-pointer"
          style={{ border: "1px solid var(--paper-3)", boxShadow: "var(--shadow-lg)" }}
          onClick={onFlip}
        >
          <div className="flex items-center justify-between">
            <span className="f-mono fs-10 uppercase tracking-wide px-2.5 py-1 rounded-full" style={{ background: "var(--paper-2)", color: "var(--rule)" }}>
              {card.baralho}
            </span>
            <HelpCircle className="w-5 h-5" style={{ color: "var(--muted-onpaper)" }} />
          </div>
          <div className="flex-1 flex items-center justify-center text-center px-1 sm:px-4">
            <p className="f-display text-xl sm:text-2xl leading-snug" style={{ color: "var(--ink)" }}>
              {card.frente}
            </p>
          </div>
          <div className="text-center fs-11 f-mono uppercase tracking-wide" style={{ color: "var(--muted-onpaper)" }}>
            toque para virar a carta
          </div>
        </div>

        <div
          className="flip-face flip-back rounded-28 p-7 sm:p-9 cursor-pointer"
          style={{ background: "var(--ink)", border: "1px solid var(--ink-3)", boxShadow: "var(--shadow-lg)" }}
          onClick={onFlip}
        >
          <div className="flex items-center justify-between">
            <span className="f-mono fs-10 uppercase tracking-wide" style={{ color: "var(--gold)" }}>
              Resposta
            </span>
            <RefreshCw className="w-4 h-4" style={{ color: "var(--muted-onink)" }} />
          </div>
          <div className="flex-1 flex flex-col items-center justify-center text-center px-1 sm:px-4 gap-3">
            <p className="f-display text-xl sm:text-2xl leading-snug" style={{ color: "var(--paper)" }}>
              {card.verso}
            </p>
            {card.extra && (
              <p className="fs-13 italic leading-relaxed" style={{ color: "var(--muted-onink)" }}>
                {card.extra}
              </p>
            )}
          </div>
          <div style={{ height: 14 }} />
        </div>
      </div>
    </div>
  );
}

export default function Memorizar({ dados, onAtualizarCartao }) {
  const [deckFiltro, setDeckFiltro] = useState("Todos");
  const [flipped, setFlipped] = useState(false);
  const [modoLivre, setModoLivre] = useState(false);
  const [revisadosSessao, setRevisadosSessao] = useState(0);
  const [ordemLivre, setOrdemLivre] = useState([]);

  const baralhoFiltrado = useMemo(() => (deckFiltro === "Todos" ? FLASHCARDS : FLASHCARDS.filter((c) => c.baralho === deckFiltro)), [deckFiltro]);

  const hoje = hojeISO();
  const filaPendente = useMemo(
    () => baralhoFiltrado.filter((c) => { const e = dados.cartoes[c.id]; return !e || e.vence <= hoje; }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [baralhoFiltrado, dados.cartoes, hoje]
  );

  useEffect(() => {
    if (modoLivre) setOrdemLivre(embaralhar(baralhoFiltrado).map((c) => c.id));
  }, [modoLivre, deckFiltro]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setFlipped(false); }, [deckFiltro, modoLivre]);

  let cartaAtual = null;
  if (modoLivre) {
    const id = ordemLivre[0];
    cartaAtual = FLASHCARDS.find((c) => c.id === id) || null;
  } else {
    cartaAtual = filaPendente[0] || null;
  }

  const estadoAtual = cartaAtual ? dados.cartoes[cartaAtual.id] : null;
  const previews = useMemo(() => {
    if (!cartaAtual) return [0, 0, 0, 0];
    return [0, 1, 2, 3].map((r) => sm2(estadoAtual, r).intervalo);
  }, [cartaAtual, estadoAtual]);

  const avaliar = (rating) => {
    if (!cartaAtual) return;
    const novoEstado = sm2(estadoAtual, rating);
    onAtualizarCartao(cartaAtual.id, novoEstado);
    setRevisadosSessao((n) => n + 1);
    setFlipped(false);
    if (modoLivre) {
      setOrdemLivre((prev) => {
        const resto = prev.slice(1);
        return rating === 0 ? [...resto, cartaAtual.id] : resto;
      });
    }
  };

  const totalPendenteHoje = filaPendente.length;
  const totalBaralho = baralhoFiltrado.length;
  const dominados = baralhoFiltrado.filter((c) => (dados.cartoes[c.id]?.intervalo || 0) >= 21).length;

  return (
    <div className="rc-fade-up">
      <SectionHeader
        eyebrow="Módulo 3 de 5"
        title="Memorizar"
        description="Autoteste com repetição espaçada (algoritmo SM-2): cada acerto ou erro recalcula quando essa carta volta a aparecer."
        icon={Brain}
      />

      <div className="flex gap-2 flex-wrap mb-6">
        <Tag active={deckFiltro === "Todos"} onClick={() => setDeckFiltro("Todos")} tone="gold">
          Todos os baralhos
        </Tag>
        {BARALHOS.map((b) => (
          <Tag key={b} active={deckFiltro === b} onClick={() => setDeckFiltro(b)}>
            {b}
          </Tag>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-3 mb-8">
        <div className="rounded-xl p-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="f-mono text-2xl" style={{ color: "var(--brick-soft)" }}>{totalPendenteHoje}</div>
          <div className="fs-11 mt-1" style={{ color: "var(--muted-onink)" }}>pendentes hoje</div>
        </div>
        <div className="rounded-xl p-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="f-mono text-2xl" style={{ color: "var(--pine-soft)" }}>{dominados}</div>
          <div className="fs-11 mt-1" style={{ color: "var(--muted-onink)" }}>dominados (21d+)</div>
        </div>
        <div className="rounded-xl p-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="f-mono text-2xl" style={{ color: "var(--gold)" }}>{revisadosSessao}</div>
          <div className="fs-11 mt-1" style={{ color: "var(--muted-onink)" }}>revisados agora</div>
        </div>
      </div>

      {cartaAtual ? (
        <div>
          <FlashCardView card={cartaAtual} flipped={flipped} onFlip={() => setFlipped((f) => !f)} />

          <div className="max-card mx-auto mt-6">
            {flipped ? (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 rc-fade-in">
                {AVALIACOES.map((a) => (
                  <button
                    key={a.rating}
                    onClick={() => avaliar(a.rating)}
                    className="flex flex-col items-center gap-1.5 rounded-xl py-3.5 transition-transform hover:-translate-y-0.5"
                    style={{ background: "var(--ink-2)", border: `1px solid ${a.cor}` }}
                  >
                    <a.icon className="w-4 h-4" style={{ color: a.cor }} />
                    <span className="f-body fs-12-5 font-medium" style={{ color: "var(--paper)" }}>{a.label}</span>
                    <span className="f-mono fs-10" style={{ color: "var(--muted-onink)" }}>{formatarIntervalo(previews[a.rating])}</span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-center fs-12-5 f-mono uppercase tracking-wide" style={{ color: "var(--muted-onink)" }}>
                {modoLivre ? "modo de estudo livre" : `${totalPendenteHoje} carta${totalPendenteHoje === 1 ? "" : "s"} pendente${totalPendenteHoje === 1 ? "" : "s"} neste baralho`}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="text-center py-16 sm:py-20 rounded-3xl" style={{ background: "var(--ink-2)", border: "1px dashed var(--ink-3)" }}>
          <CheckCircle2 className="w-12 h-12 mx-auto" style={{ color: "var(--pine-soft)" }} />
          <h3 className="f-display text-2xl mt-4" style={{ color: "var(--paper)" }}>
            Tudo em dia por aqui
          </h3>
          <p className="text-sm mt-2 max-w-sm mx-auto" style={{ color: "var(--muted-onink)" }}>
            Você revisou todos os cartões pendentes {deckFiltro === "Todos" ? "" : `do baralho \u201C${deckFiltro}\u201D `}de hoje.
            Volte amanhã para a próxima leva, ou estude adiantado agora.
          </p>
          <div className="mt-6">
            <PrimaryButton onClick={() => setModoLivre(true)} icon={Shuffle}>
              Estudar mesmo assim
            </PrimaryButton>
          </div>
        </div>
      )}

      {modoLivre && (
        <div className="text-center mt-5">
          <button onClick={() => setModoLivre(false)} className="fs-12-5 f-mono underline" style={{ color: "var(--muted-onink)" }}>
            sair do modo livre
          </button>
        </div>
      )}
    </div>
  );
}
