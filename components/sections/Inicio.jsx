"use client";

import { ArrowRight, Brain, Clock, RefreshCw } from "lucide-react";
import { CARTAS } from "@/lib/data";
import { NAV_ITEMS } from "../Nav";
import { Eyebrow, CardIndex, PrimaryButton, GhostButton } from "../UIAtoms";
import JokerMark from "../JokerMark";

function MiniCartaHero({ carta, i }) {
  const angulo = (i - 1.5) * 9;
  const desloc = Math.abs(i - 1.5) * 12;
  return (
    <div
      className="relative rounded-2xl flex-shrink-0 transition-transform duration-300 hover:-translate-y-2"
      style={{
        width: 118,
        height: 168,
        marginLeft: i === 0 ? 0 : -34,
        transform: `rotate(${angulo}deg) translateY(${desloc}px)`,
        transformOrigin: "bottom center",
        zIndex: i,
        background: "var(--paper)",
        boxShadow: "var(--shadow-card)",
        border: "1px solid var(--paper-3)",
      }}
    >
      <div className="p-3 h-full flex flex-col">
        <CardIndex n={carta.numero} total={4} small />
        <div className="flex-1 flex items-center justify-center">
          <JokerMark className="w-6 h-7" style={{ color: "var(--paper-3)" }} />
        </div>
        <div className="f-display fs-13 leading-tight" style={{ color: "var(--ink)" }}>
          {carta.nome}
        </div>
        <div className="fs-9 mt-0.5" style={{ color: "var(--muted-onpaper)" }}>
          {carta.subtitulo}
        </div>
      </div>
    </div>
  );
}

function StatChip({ valor, rotulo }) {
  return (
    <div className="flex flex-col">
      <span className="f-mono text-2xl md:text-3xl font-medium" style={{ color: "var(--gold)" }}>
        {valor}
      </span>
      <span className="fs-11 md:text-xs mt-1" style={{ color: "var(--muted-onink)" }}>
        {rotulo}
      </span>
    </div>
  );
}

function PassoNumerado({ n, titulo, texto }) {
  return (
    <div className="flex gap-4">
      <div
        className="f-mono flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium"
        style={{ border: "1px solid var(--ink-3)", color: "var(--gold)" }}
      >
        {n}
      </div>
      <div>
        <div className="f-body font-semibold fs-15" style={{ color: "var(--paper)" }}>
          {titulo}
        </div>
        <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--muted-onink)" }}>
          {texto}
        </p>
      </div>
    </div>
  );
}

function LinkCard({ item, onNavigate, descricao }) {
  const Icon = item.icon;
  return (
    <button
      onClick={() => onNavigate(item.id)}
      className="text-left rounded-2xl p-5 transition-colors group"
      style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl" style={{ background: "var(--ink-3)", color: "var(--gold)" }}>
          <Icon className="w-5 h-5" />
        </div>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" style={{ color: "var(--muted-onink)" }} />
      </div>
      <div className="f-display text-lg mt-4" style={{ color: "var(--paper)" }}>
        {item.label}
      </div>
      <p className="fs-13 mt-1.5 leading-relaxed" style={{ color: "var(--muted-onink)" }}>
        {descricao}
      </p>
    </button>
  );
}

export default function Inicio({ onNavigate, streak, dueCount, totalCartoes, dominioPercent }) {
  const descricoes = {
    estrutura: "As 4 Cartas fixas — Abertura, Causa, Trava e Jogada — com os encaixes de cada parágrafo.",
    repertorio: "10 referências flexíveis que se conectam a quase qualquer tema de prova.",
    memorizar: "Flashcards com repetição espaçada: o sistema decide o que revisar hoje.",
    treinar: "Sorteie um tema, monte sua redação e peça uma correção comentada.",
    progresso: "Seu domínio por baralho, sequência de dias e histórico de revisões.",
  };

  return (
    <div className="rc-fade-up">
      {/* HERO */}
      <section className="pt-2 pb-14 md:pb-20">
        <div className="hero-grid gap-12 items-center">
          <div>
            <Eyebrow>Sistema Coringa · Redação ENEM</Eyebrow>
            <h1 className="f-display hero-heading font-semibold mt-4" style={{ color: "var(--paper)" }}>
              Decore uma vez.
              <br />
              Escreva em <span style={{ color: "var(--gold)" }}>qualquer tema</span>.
            </h1>
            <p className="f-body hero-sub leading-relaxed mt-5 max-w-lg" style={{ color: "var(--muted-onink)" }}>
              Um esqueleto fixo de 4 parágrafos, um baralho de 10 referências coringa e um treino de
              memorização baseado em ciência cognitiva — para você chegar à prova sabendo exatamente
              o que escrever, seja qual for o tema sorteado.
            </p>
            <div className="flex flex-wrap gap-3 mt-8">
              <PrimaryButton onClick={() => onNavigate("estrutura")} icon={ArrowRight}>
                Conhecer a estrutura
              </PrimaryButton>
              <GhostButton onClick={() => onNavigate("memorizar")} icon={Brain} tone="onink">
                Começar a memorizar
              </GhostButton>
            </div>
            <div className="flex gap-8 md:gap-10 mt-11">
              <StatChip valor="4" rotulo="cartas na estrutura" />
              <StatChip valor="10" rotulo="repertórios coringa" />
              <StatChip valor={totalCartoes} rotulo="cartões de revisão" />
              {streak > 0 && <StatChip valor={streak} rotulo={streak === 1 ? "dia seguido" : "dias seguidos"} />}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end pr-4">
            <div className="flex items-end" style={{ marginLeft: 34 }}>
              {CARTAS.map((c, i) => (
                <MiniCartaHero key={c.id} carta={c} i={i} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--ink-3)" }}>
        <Eyebrow>Como funciona</Eyebrow>
        <h2 className="f-display text-2xl md:text-3xl mt-3 mb-10" style={{ color: "var(--paper)" }}>
          Três movimentos, um método
        </h2>
        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          <PassoNumerado
            n="1"
            titulo="Monte sua mão"
            texto="Aprenda as 4 Cartas da estrutura (fixas para qualquer tema) e as 10 cartas de repertório do seu Banco coringa."
          />
          <PassoNumerado
            n="2"
            titulo="Treine a memória"
            texto="Revise com repetição espaçada: o sistema calcula, cartão por cartão, o melhor momento para você revisar de novo."
          />
          <PassoNumerado
            n="3"
            titulo="Jogue em qualquer tema"
            texto="No simulado, sorteie um tema, encaixe suas cartas nele e peça uma correção comentada por competência."
          />
        </div>
      </section>

      {/* A CIÊNCIA */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--ink-3)" }}>
        <div className="science-grid gap-10 items-start">
          <div>
            <Eyebrow>A ciência por trás</Eyebrow>
            <h2 className="f-display text-2xl md:text-3xl mt-3 mb-5" style={{ color: "var(--paper)" }}>
              Por que decorar assim funciona
            </h2>
            <p className="fs-15 leading-relaxed" style={{ color: "var(--muted-onink)" }}>
              Em 2013, os pesquisadores John Dunlosky, Katherine Rawson e colegas revisaram centenas de
              estudos sobre dez técnicas de estudo populares. Só duas se mostraram consistentemente
              eficazes em qualquer idade e conteúdo: o <strong style={{ color: "var(--paper)" }}>autoteste</strong> (testar a
              própria memória em vez de reler) e a <strong style={{ color: "var(--paper)" }}>prática distribuída</strong> (espaçar
              as revisões ao longo do tempo, em vez de estudar tudo de uma vez). Grifar, reler e resumir —
              os hábitos mais comuns entre estudantes — ficaram entre as técnicas menos eficientes.
            </p>
            <p className="fs-15 leading-relaxed mt-4" style={{ color: "var(--muted-onink)" }}>
              Este sistema é construído inteiramente em cima dessas duas ideias: cada carta que você vê
              na seção <em>Memorizar</em> é um autoteste, e o algoritmo de repetição decide quando trazer
              cada uma de volta.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl p-5" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
              <RefreshCw className="w-5 h-5" style={{ color: "var(--gold)" }} />
              <div className="f-mono text-3xl mt-4" style={{ color: "var(--paper)" }}>
                80%
                <span className="text-sm ml-1" style={{ color: "var(--muted-onink)" }}>
                  vs 36%
                </span>
              </div>
              <p className="fs-13 mt-2 leading-relaxed" style={{ color: "var(--muted-onink)" }}>
                Retenção após uma semana em um experimento clássico com pares de palavras: quem fez
                autoteste repetido lembrou mais que o dobro de quem só releu o material.
              </p>
            </div>
            <div className="rounded-2xl p-5" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
              <Clock className="w-5 h-5" style={{ color: "var(--gold)" }} />
              <div className="f-mono text-3xl mt-4" style={{ color: "var(--paper)" }}>
                47%
                <span className="text-sm ml-1" style={{ color: "var(--muted-onink)" }}>
                  vs 37%
                </span>
              </div>
              <p className="fs-13 mt-2 leading-relaxed" style={{ color: "var(--muted-onink)" }}>
                Em uma análise com 14 mil participantes, estudar em sessões espaçadas superou o estudo
                concentrado (a famosa &#8220;virada de véspera&#8221;) na retenção do conteúdo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ATALHOS */}
      <section className="py-12 md:py-16 border-t" style={{ borderColor: "var(--ink-3)" }}>
        <Eyebrow>Explorar o sistema</Eyebrow>
        <h2 className="f-display text-2xl md:text-3xl mt-3 mb-8" style={{ color: "var(--paper)" }}>
          Todos os módulos
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {NAV_ITEMS.filter((i) => i.id !== "inicio").map((item) => (
            <LinkCard key={item.id} item={item} onNavigate={onNavigate} descricao={descricoes[item.id]} />
          ))}
        </div>
      </section>
    </div>
  );
}
