"use client";

import { useState } from "react";
import { Flame, PenTool, Trophy, Gauge } from "lucide-react";
import { FLASHCARDS, BARALHOS, ultimos7Dias } from "@/lib/data";
import { SectionHeader, ProgressRing } from "../UIAtoms";

function GraficoSemanal({ log }) {
  const dias = ultimos7Dias(log);
  const max = Math.max(1, ...dias.map((d) => d.qtd));
  return (
    <div>
      <div className="flex items-end justify-between gap-2.5" style={{ height: 104 }}>
        {dias.map((d) => (
          <div key={d.data} className="flex-1 flex flex-col items-center justify-end h-full">
            <span className="f-mono fs-10 mb-1.5" style={{ color: d.qtd > 0 ? "var(--gold)" : "var(--muted-onink)" }}>
              {d.qtd || ""}
            </span>
            <div className="w-full rounded-t-md" style={{ height: `${Math.max(6, (d.qtd / max) * 100)}%`, background: d.qtd > 0 ? "var(--gold)" : "var(--ink-3)" }} />
          </div>
        ))}
      </div>
      <div className="flex justify-between gap-2.5 mt-2.5">
        {dias.map((d) => (
          <div key={d.data} className="flex-1 text-center f-mono fs-10 uppercase tracking-wide" style={{ color: "var(--muted-onink)" }}>
            {d.rotulo}
          </div>
        ))}
      </div>
    </div>
  );
}

function DominioPorBaralho({ dados }) {
  return (
    <div className="space-y-4">
      {BARALHOS.map((b) => {
        const cartas = FLASHCARDS.filter((c) => c.baralho === b);
        const dominadas = cartas.filter((c) => (dados.cartoes[c.id]?.intervalo || 0) >= 21).length;
        const pct = cartas.length ? Math.round((dominadas / cartas.length) * 100) : 0;
        return (
          <div key={b}>
            <div className="flex justify-between fs-13 mb-1.5">
              <span style={{ color: "var(--paper)" }}>{b}</span>
              <span className="f-mono" style={{ color: "var(--muted-onink)" }}>
                {dominadas}/{cartas.length}
              </span>
            </div>
            <div className="h-2 rounded-full" style={{ background: "var(--ink-3)" }}>
              <div className="h-2 rounded-full transition-all" style={{ width: `${pct}%`, background: "var(--gold)" }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function Progresso({ dados, streak, onReiniciar }) {
  const [confirmando, setConfirmando] = useState(false);

  const totalCartas = FLASHCARDS.length;
  const dominadas = FLASHCARDS.filter((c) => (dados.cartoes[c.id]?.intervalo || 0) >= 21).length;
  const vistas = FLASHCARDS.filter((c) => dados.cartoes[c.id]).length;
  const acuraciaQuiz = dados.quiz.total > 0 ? Math.round((dados.quiz.acertos / dados.quiz.total) * 100) : null;
  const totalRevisoes = Object.values(dados.log).reduce((a, b) => a + b, 0);

  const clicarReiniciar = () => {
    if (!confirmando) {
      setConfirmando(true);
      setTimeout(() => setConfirmando(false), 4000);
      return;
    }
    onReiniciar();
    setConfirmando(false);
  };

  return (
    <div className="rc-fade-up">
      <SectionHeader eyebrow="Módulo 5 de 5" title="Progresso" description="Seu painel de domínio: sequência de estudo, revisões e onde vale focar." icon={Gauge} />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-9">
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0" style={{ background: "rgba(160,74,56,.16)" }}>
            <Flame className="w-5 h-5" style={{ color: "var(--brick-soft)" }} />
          </div>
          <div>
            <div className="f-mono text-2xl" style={{ color: "var(--paper)" }}>{streak}</div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>dias seguidos</div>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <ProgressRing value={(dominadas / totalCartas) * 100} size={44} strokeWidth={5}>
            <span className="f-mono fs-10" style={{ color: "var(--paper)" }}>{Math.round((dominadas / totalCartas) * 100)}%</span>
          </ProgressRing>
          <div>
            <div className="f-mono text-2xl" style={{ color: "var(--paper)" }}>{dominadas}<span className="text-sm" style={{color:"var(--muted-onink)"}}>/{totalCartas}</span></div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>cartões dominados</div>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0" style={{ background: "rgba(200,154,68,.16)" }}>
            <Trophy className="w-5 h-5" style={{ color: "var(--gold)" }} />
          </div>
          <div>
            <div className="f-mono text-2xl" style={{ color: "var(--paper)" }}>{acuraciaQuiz === null ? "\u2014" : `${acuraciaQuiz}%`}</div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>acerto no quiz</div>
          </div>
        </div>
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="flex items-center justify-center w-11 h-11 rounded-xl flex-shrink-0" style={{ background: "rgba(63,110,82,.16)" }}>
            <PenTool className="w-5 h-5" style={{ color: "var(--pine-soft)" }} />
          </div>
          <div>
            <div className="f-mono text-2xl" style={{ color: "var(--paper)" }}>{dados.pratica.length}</div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>simulados feitos</div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-9">
        <div className="rounded-2xl p-6" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <p className="f-mono fs-11 uppercase tracking-wide mb-5" style={{ color: "var(--muted-onink)" }}>
            Revisões nos últimos 7 dias <span style={{ color: "var(--gold)" }}>· {totalRevisoes} no total</span>
          </p>
          <GraficoSemanal log={dados.log} />
        </div>
        <div className="rounded-2xl p-6" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <p className="f-mono fs-11 uppercase tracking-wide mb-5" style={{ color: "var(--muted-onink)" }}>
            Domínio por baralho
          </p>
          <DominioPorBaralho dados={dados} />
        </div>
      </div>

      <div className="rounded-2xl p-6 mb-9" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
        <p className="f-mono fs-11 uppercase tracking-wide mb-4" style={{ color: "var(--muted-onink)" }}>
          Últimos simulados
        </p>
        {dados.pratica.length === 0 ? (
          <p className="text-sm" style={{ color: "var(--muted-onink)" }}>
            Você ainda não fez nenhum simulado guiado. Vá até <em>Treinar</em> e sorteie um tema.
          </p>
        ) : (
          <div>
            {[...dados.pratica].slice(-6).reverse().map((p, i, arr) => (
              <div key={i} className="flex items-center justify-between py-2.5" style={{ borderBottom: i < arr.length - 1 ? "1px solid var(--ink-3)" : "none" }}>
                <span className="fs-13-5" style={{ color: "var(--paper)" }}>{p.tema}</span>
                <span className="f-mono fs-11 flex-shrink-0 ml-3" style={{ color: "var(--muted-onink)" }}>{p.data}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3" style={{ border: "1px dashed var(--ink-3)" }}>
        <p className="fs-12-5" style={{ color: "var(--muted-onink)" }}>
          Seu progresso fica salvo neste dispositivo. Precisa recomeçar do zero?
        </p>
        <button
          onClick={clicarReiniciar}
          className="f-mono fs-12 px-4 py-2 rounded-lg flex-shrink-0 transition-colors"
          style={{ background: confirmando ? "var(--brick)" : "transparent", border: `1px solid var(--brick)`, color: confirmando ? "var(--paper)" : "var(--brick-soft)" }}
        >
          {confirmando ? "Clique de novo para confirmar" : "Reiniciar progresso"}
        </button>
      </div>
    </div>
  );
}
