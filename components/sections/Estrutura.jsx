"use client";

import { useState } from "react";
import { Check, ChevronDown, Copy, Library, Wand2, ArrowRight, Layers } from "lucide-react";
import { CARTAS } from "@/lib/data";
import { SectionHeader, GhostButton } from "../UIAtoms";

function CompetenciaPill({ n }) {
  return (
    <span
      className="f-mono fs-10 px-1.5 py-0.5 rounded"
      style={{ background: "rgba(200,154,68,.14)", color: "var(--gold)" }}
      title={`Competência ${n}`}
    >
      C{n}
    </span>
  );
}

function SlotItem({ slot, index, total }) {
  return (
    <div className="flex gap-3.5">
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="f-mono w-7 h-7 rounded-full flex items-center justify-center fs-11 font-medium"
          style={{ background: "var(--ink)", color: "var(--gold-soft)" }}
        >
          {index + 1}
        </div>
        {index < total - 1 && <div className="w-px flex-1 mt-1" style={{ background: "var(--paper-3)", minHeight: 22 }} />}
      </div>
      <div className="pb-6 flex-1">
        <div className="f-mono fs-11 tr-12 uppercase font-semibold" style={{ color: "var(--ink)" }}>
          {slot.rotulo}
        </div>
        <p className="fs-13-5 mt-1.5 leading-relaxed" style={{ color: "var(--ink-text)" }}>
          {slot.dica}
        </p>
        <p className="f-display fs-13-5 italic mt-2 leading-relaxed" style={{ color: "var(--muted-onpaper)" }}>
          {slot.exemplo}
        </p>
      </div>
    </div>
  );
}

function CartaAccordionItem({ carta, aberto, onToggle }) {
  const [copiado, setCopiado] = useState(false);
  const copiarFormula = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(carta.formula);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch (err) {
      /* área de transferência indisponível — ignora silenciosamente */
    }
  };

  return (
    <div className="rounded-2xl overflow-hidden transition-shadow" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
      <button onClick={onToggle} className="w-full flex items-center gap-4 px-5 py-4.5 text-left" style={{ padding: "18px 20px" }}>
        <div
          className="f-mono flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center text-lg font-medium"
          style={{ background: aberto ? "var(--gold)" : "var(--ink-3)", color: aberto ? "var(--ink)" : "var(--gold-soft)" }}
        >
          {carta.numero}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="f-display text-lg" style={{ color: "var(--paper)" }}>
              {carta.nome}
            </span>
            <span className="fs-12" style={{ color: "var(--muted-onink)" }}>
              {carta.subtitulo}
            </span>
          </div>
          <p className="fs-13 mt-0.5 truncate" style={{ color: "var(--muted-onink)" }}>
            {carta.objetivo}
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
          {carta.competencias.map((n) => (
            <CompetenciaPill key={n} n={n} />
          ))}
        </div>
        <ChevronDown className="w-5 h-5 flex-shrink-0 transition-transform" style={{ color: "var(--muted-onink)", transform: aberto ? "rotate(180deg)" : "none" }} />
      </button>

      {aberto && (
        <div className="rc-fade-in ruled bg-paper px-6 sm:px-8 pt-6 pb-2" style={{ borderTop: "1px solid var(--ink-3)" }}>
          {carta.formula && (
            <div className="rounded-xl p-4 mb-6 flex items-start gap-3" style={{ background: "var(--paper-2)", border: "1px dashed var(--rule)" }}>
              <Wand2 className="w-4 h-4 flex-shrink-0 mt-1" style={{ color: "var(--rule)" }} />
              <div className="flex-1">
                <div className="f-mono fs-10 tr-12 uppercase mb-1.5" style={{ color: "var(--rule)" }}>
                  Fórmula fixa da Jogada
                </div>
                <p className="f-display fs-15 leading-relaxed" style={{ color: "var(--ink)" }}>
                  {carta.formula}
                </p>
              </div>
              <button
                onClick={copiarFormula}
                className="flex-shrink-0 flex items-center gap-1.5 fs-11 f-mono px-2.5 py-1.5 rounded-lg"
                style={{ background: "var(--ink)", color: copiado ? "var(--pine-soft)" : "var(--paper)" }}
              >
                {copiado ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiado ? "Copiada" : "Copiar"}
              </button>
            </div>
          )}
          <div>
            {carta.slots.map((s, i) => (
              <SlotItem key={s.rotulo} slot={s} index={i} total={carta.slots.length} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function Estrutura({ onNavigate }) {
  const [aberto, setAberto] = useState("abertura");
  return (
    <div className="rc-fade-up">
      <SectionHeader
        eyebrow="Módulo 1 de 5"
        title="A Estrutura Coringa"
        description="Quatro parágrafos fixos, sempre na mesma ordem. Só o conteúdo dentro dos slots muda de tema para tema."
        icon={Layers}
      />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
        {CARTAS.map((c) => (
          <button
            key={c.id}
            onClick={() => setAberto(c.id)}
            className="rounded-xl p-4 text-left transition-colors"
            style={{
              background: aberto === c.id ? "var(--ink-3)" : "var(--ink-2)",
              border: `1px solid ${aberto === c.id ? "var(--gold)" : "var(--ink-3)"}`,
            }}
          >
            <div className="f-mono fs-11" style={{ color: "var(--gold)" }}>
              0{c.numero}
            </div>
            <div className="f-display fs-15 mt-1" style={{ color: "var(--paper)" }}>
              {c.nome}
            </div>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {CARTAS.map((c) => (
          <CartaAccordionItem key={c.id} carta={c} aberto={aberto === c.id} onToggle={() => setAberto(aberto === c.id ? null : c.id)} />
        ))}
      </div>

      <div className="mt-10 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 justify-between" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
        <div className="flex items-center gap-3">
          <Library className="w-5 h-5 flex-shrink-0" style={{ color: "var(--gold)" }} />
          <p className="text-sm" style={{ color: "var(--muted-onink)" }}>
            Os slots &#8220;REPERTÓRIO CORINGA&#8221; se conectam ao seu Banco de Repertório — 10 cartas prontas para
            encaixar em qualquer tema.
          </p>
        </div>
        <GhostButton onClick={() => onNavigate("repertorio")} icon={ArrowRight} tone="onink" className="flex-shrink-0">
          Ver o Banco
        </GhostButton>
      </div>
    </div>
  );
}
