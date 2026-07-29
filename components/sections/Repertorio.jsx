"use client";

import { useState, useMemo } from "react";
import { Check, ChevronDown, Copy, Library } from "lucide-react";
import { REPERTORIO, CATEGORIAS } from "@/lib/data";
import { SectionHeader, Tag, CardIndex } from "../UIAtoms";

function RepertorioCard({ r, expandido, onToggle }) {
  const [copiado, setCopiado] = useState(false);
  const copiar = async (e) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(r.modelo);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch (err) {}
  };

  return (
    <div
      onClick={onToggle}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter") onToggle(); }}
      className={`rounded-2xl cursor-pointer transition-all bg-paper paper-grain ${expandido ? "sm:col-span-2 lg:col-span-2" : ""}`}
      style={{ border: "1px solid var(--paper-3)", boxShadow: "var(--shadow-card)" }}
    >
      <div className="p-5">
        <div className="flex items-start justify-between">
          <CardIndex n={r.numero} total={10} />
          <div className="flex gap-1 flex-wrap justify-end max-65">
            {r.categorias.map((c) => (
              <span
                key={c}
                className="f-mono fs-9-5 px-1.5 py-0.5 rounded uppercase tracking-wide"
                style={{ background: c === "Universal" ? "rgba(63,110,82,.14)" : "rgba(59,108,147,.12)", color: c === "Universal" ? "var(--pine)" : "var(--rule)" }}
              >
                {c}
              </span>
            ))}
          </div>
        </div>
        <div className="f-display text-xl mt-3 leading-tight" style={{ color: "var(--ink)" }}>
          {r.titulo}
        </div>
        <div className="fs-12 mt-0.5" style={{ color: "var(--muted-onpaper)" }}>
          {r.autores}
        </div>
        <p className="fs-13-5 mt-3 leading-relaxed" style={{ color: "var(--ink-text)" }}>
          {r.nucleo}
        </p>

        {expandido ? (
          <div className="rc-fade-in mt-4 pt-4" style={{ borderTop: "1px solid var(--paper-3)" }}>
            <p className="fs-13-5 leading-relaxed" style={{ color: "var(--ink-text)" }}>
              {r.explicacao}
            </p>
            <div className="mt-4 rounded-xl p-4" style={{ background: "var(--paper-2)", border: "1px dashed var(--rule)" }}>
              <div className="flex items-center justify-between mb-2">
                <span className="f-mono fs-10 tr-12 uppercase" style={{ color: "var(--rule)" }}>
                  Frase-modelo
                </span>
                <button
                  onClick={copiar}
                  className="flex items-center gap-1 fs-11 f-mono px-2 py-1 rounded-lg"
                  style={{ background: "var(--ink)", color: copiado ? "var(--pine-soft)" : "var(--paper)" }}
                >
                  {copiado ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiado ? "Copiada" : "Copiar"}
                </button>
              </div>
              <p className="f-display fs-14 italic leading-relaxed" style={{ color: "var(--ink)" }}>
                {r.modelo}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 mt-4 fs-12 f-mono" style={{ color: "var(--rule)" }}>
            Ver frase-modelo <ChevronDown className="w-3.5 h-3.5" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function Repertorio() {
  const [filtro, setFiltro] = useState("Todas");
  const [expandido, setExpandido] = useState(null);

  const filtrados = useMemo(() => {
    if (filtro === "Todas") return REPERTORIO;
    return REPERTORIO.filter((r) => r.categorias.includes(filtro) || r.categorias.includes("Universal"));
  }, [filtro]);

  return (
    <div className="rc-fade-up">
      <SectionHeader
        eyebrow="Módulo 2 de 5"
        title="Banco de Repertório Coringa"
        description="Dez cartas de repertório amplo o bastante para se conectar a quase qualquer tema. Escolha duas por redação — uma para a Causa, outra para a Trava."
        icon={Library}
      />

      <div className="flex gap-2 flex-wrap mb-7">
        <Tag active={filtro === "Todas"} onClick={() => setFiltro("Todas")} tone="gold">
          Todas
        </Tag>
        {CATEGORIAS.map((cat) => (
          <Tag key={cat} active={filtro === cat} onClick={() => setFiltro(cat)}>
            {cat}
          </Tag>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtrados.map((r) => (
          <RepertorioCard key={r.id} r={r} expandido={expandido === r.id} onToggle={() => setExpandido(expandido === r.id ? null : r.id)} />
        ))}
      </div>

      {filtrados.length === 0 && (
        <div className="text-center py-16" style={{ color: "var(--muted-onink)" }}>
          Nenhuma carta encontrada para este filtro.
        </div>
      )}
    </div>
  );
}
