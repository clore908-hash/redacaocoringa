"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import JokerMark from "@/components/JokerMark";

const WA_NUMBER = "558296137186";
const WA_MSG = "Olá! Quero fazer o teste grátis de 24 horas do Redação Coringa.";
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;
const ENEM_DATE = new Date("2026-11-08T00:00:00-03:00").getTime();

const ESTRUTURA = [
  { idx: "01/04", nome: "Abertura", sub: "Introdução", desc: "Gancho coringa fixo + ponte pro tema + tese com as duas causas que você vai abrir." },
  { idx: "02/04", nome: "Causa", sub: "Desenvolvimento 1", desc: "Primeira causa, sustentada por uma carta do banco de repertório." },
  { idx: "03/04", nome: "Trava", sub: "Desenvolvimento 2", desc: "O obstáculo que impede o problema de ser resolvido — com outra carta de repertório." },
  { idx: "04/04", nome: "Jogada", sub: "Conclusão", desc: "Proposta de intervenção com os 5 elementos, numa fórmula pronta pra preencher." },
];

const REPERTORIO = [
  { n: "01", t: "Contrato Social", a: "Hobbes, Locke, Rousseau" },
  { n: "02", t: "Constituição de 1988", a: "Art. 5º e Art. 6º" },
  { n: "03", t: "Declaração Universal dos Direitos Humanos", a: "ONU, 1948" },
  { n: "04", t: "Revolução Industrial", a: "séc. XVIII–XIX" },
  { n: "05", t: "Modernidade Líquida", a: "Zygmunt Bauman" },
  { n: "06", t: "Educação Libertadora", a: "Paulo Freire" },
  { n: "07", t: "Ágora e Cidadania", a: "Grécia Antiga" },
  { n: "08", t: "CLT — Era Vargas", a: "1943" },
  { n: "09", t: "Sociedade do Cansaço", a: "Byung-Chul Han" },
  { n: "10", t: "Agenda 2030 · ODS", a: "ONU, 2015" },
];

const CHECKLIST = [
  { titulo: "As 4 Cartas da estrutura", texto: "Abertura, Causa, Trava e Jogada — com todos os encaixes de cada parágrafo." },
  { titulo: "As 10 Cartas do Banco de Repertório", texto: "Referências flexíveis, com modelo de frase pronto pra cada uma." },
  { titulo: "47 flashcards com repetição espaçada", texto: "O algoritmo (SM-2) decide, cartão por cartão, o que revisar hoje." },
  { titulo: "Quiz relâmpago", texto: "Pra treinar velocidade de raciocínio conectando repertório a temas." },
  { titulo: "Simulado guiado", texto: "Tema inédito gerado por IA, com textos de apoio no formato do Enem." },
  { titulo: "Correção comentada por IA", texto: "Nota estimada de 0 a 1000, competência por competência." },
];

const FAQS = [
  {
    q: "O teste de 24 horas é mesmo grátis?",
    a: "É sim. Você não paga nada pra testar o sistema inteiro por 24 horas. Se quiser continuar depois, aí sim existe a opção de seguir usando por R$9,90 por mês.",
  },
  {
    q: "O que acontece quando as 24 horas acabarem?",
    a: "Seu acesso é bloqueado automaticamente e você cai numa tela avisando que o teste terminou. Nada é cobrado nesse momento — se quiser continuar, é só chamar no mesmo número do WhatsApp e assinar por R$9,90 por mês. Seu progresso fica salvo.",
  },
  {
    q: "Preciso de cartão de crédito?",
    a: "Não, nem pro teste grátis nem pra continuar depois. Se você assinar, o pagamento é combinado direto na conversa do WhatsApp (Pix), sem cartão e sem cadastro em nenhum gateway.",
  },
  {
    q: "A correção por IA é a nota real do Enem?",
    a: "Não — é uma estimativa comentada, competência por competência, pensada pra te dar direção sobre o que ajustar. A nota oficial do Enem só sai depois da prova, pelo Inep.",
  },
  {
    q: "Funciona bem no celular?",
    a: "Sim, o sistema inteiro roda direto no navegador do celular — estrutura, repertório, flashcards e simulado —, sem precisar instalar nada.",
  },
  {
    q: "E se eu quiser continuar depois das 24 horas?",
    a: "É só chamar de novo no mesmo número e assinar por R$9,90 por mês. Você não perde nada do que já revisou nem o seu histórico de progresso.",
  },
];

function pad(n, len = 2) {
  return String(n).padStart(len, "0");
}

function useCountdown(target) {
  const [t, setT] = useState({ dias: "000", horas: "00", min: "00", seg: "00" });
  useEffect(() => {
    function tick() {
      let diff = target - Date.now();
      if (diff < 0) diff = 0;
      setT({
        dias: pad(Math.floor(diff / 86400000), 3),
        horas: pad(Math.floor((diff % 86400000) / 3600000)),
        min: pad(Math.floor((diff % 3600000) / 60000)),
        seg: pad(Math.floor((diff % 60000) / 1000)),
      });
    }
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return t;
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [state, setState] = useState("visivel");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (e) {}
    if (reduce || !("IntersectionObserver" in window)) return;

    setState("pendente");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setState("visivel");
            io.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = state === "pendente" ? "tg-reveal-pending" : state === "visivel" ? "tg-reveal-in" : "";
  return (
    <div ref={ref} className={`${cls} ${className}`}>
      {children}
    </div>
  );
}

function FaqItem({ q, a }) {
  const onToggle = (e) => {
    if (e.target.open) {
      document.querySelectorAll(".tg-faq-item").forEach((el) => {
        if (el !== e.target) el.open = false;
      });
    }
  };
  return (
    <details className="tg-faq-item" onToggle={onToggle}>
      <summary className="tg-faq-q f-body">{q}</summary>
      <div className="tg-faq-a f-body">{a}</div>
    </details>
  );
}

function OfferFlipCard() {
  const [flipped, setFlipped] = useState(false);
  const cd = useCountdown(ENEM_DATE);

  return (
    <div className="flip-scene tg-flip-scene">
      <button
        type="button"
        className={`flip-card tg-flip-card${flipped ? " is-flipped" : ""}`}
        onClick={() => setFlipped((f) => !f)}
        aria-label="Virar carta: cronômetro do Enem e valor do acesso"
        aria-pressed={flipped}
      >
        <div className="flip-face tg-flip-face bg-paper">
          <div className="tg-flip-corner">
            <span className="f-mono tg-flip-idx text-gold">24H</span>
            <JokerMark className="w-18 h-18" style={{ color: "var(--paper-3)" }} />
          </div>
          <div>
            <div className="f-mono tg-cd-eyebrow text-rule">Até o 1º dia de prova do Enem 2026</div>
            <div className="tg-cd-row">
              <div className="tg-cd-unit">
                <span className="f-mono">{cd.dias}</span>
                <small>dias</small>
              </div>
              <span className="f-mono tg-cd-sep">:</span>
              <div className="tg-cd-unit">
                <span className="f-mono">{cd.horas}</span>
                <small>h</small>
              </div>
              <span className="f-mono tg-cd-sep">:</span>
              <div className="tg-cd-unit">
                <span className="f-mono">{cd.min}</span>
                <small>min</small>
              </div>
              <span className="f-mono tg-cd-sep">:</span>
              <div className="tg-cd-unit">
                <span className="f-mono">{cd.seg}</span>
                <small>s</small>
              </div>
            </div>
          </div>
          <div className="tg-flip-caption text-muted-onpaper">
            <b className="text-inktext">8 de novembro de 2026.</b> Toque pra ver quanto custa →
          </div>
        </div>

        <div className="flip-face flip-back tg-flip-face bg-paper">
          <div className="tg-flip-corner">
            <span className="f-mono tg-flip-idx text-gold">24H</span>
            <JokerMark className="w-18 h-18" style={{ color: "var(--paper-3)" }} />
          </div>
          <div>
            <div className="f-mono tg-cd-eyebrow text-rule">Sua ficha de acesso</div>
            <div className="f-display tg-back-price text-ink">Grátis</div>
            <div className="tg-back-sub text-muted-onpaper">24 horas completas, sem pagar nada</div>
          </div>
          <div className="tg-flip-caption text-muted-onpaper">
            Depois, R$9,90/mês só se quiser continuar · ← toque pra voltar
          </div>
        </div>
      </button>
    </div>
  );
}

export default function TesteGratisLanding() {
  return (
    <div className="rc-root min-h-screen bg-ink">
      <style>{`
        .tg-topbar{ position:sticky; top:0; z-index:40; background:rgba(18,33,59,.86); backdrop-filter:blur(10px); -webkit-backdrop-filter:blur(10px); border-bottom:1px solid rgba(255,255,255,.08); }
        .tg-pill-tag{ font-family:'IBM Plex Mono',monospace; font-size:.64rem; letter-spacing:.1em; text-transform:uppercase; color:var(--gold); border:1px solid rgba(200,154,68,.4); padding:.4rem .75rem; border-radius:999px; }
        @media (max-width:479px){ .tg-pill-tag{ display:none; } }
        .tg-topbar-login{ font-size:.82rem; color:var(--muted-onink); text-decoration:none; white-space:nowrap; }
        .tg-topbar-login b{ color:var(--gold-soft); font-weight:600; }
        .tg-topbar-login:hover b{ text-decoration:underline; }
        @media (max-width:400px){ .tg-topbar-login-full{ display:none; } }

        .tg-eyebrow{ display:inline-flex; align-items:center; gap:.55rem; font-family:'IBM Plex Mono',monospace; font-size:.72rem; letter-spacing:.16em; text-transform:uppercase; color:var(--gold); font-weight:500; }
        .tg-eyebrow::before{ content:''; width:18px; height:1px; background:currentColor; flex-shrink:0; }
        .tg-eyebrow--paper{ color:var(--rule); }

        .tg-hero{ padding-top:3rem; padding-bottom:3rem; position:relative; }
        .tg-hero::before{ content:''; position:absolute; inset:0; z-index:0; pointer-events:none; background:radial-gradient(1100px 520px at 50% -12%, var(--ink-3), transparent 60%); }
        .tg-hero-inner{ position:relative; z-index:1; }
        .tg-hero h1 .gold{ color:var(--gold); }
        .tg-hero-cta-note{ font-size:.82rem; color:var(--muted-onink); }

        .tg-stat-row{ display:flex; flex-wrap:wrap; gap:1.75rem 2.25rem; margin-top:2.75rem; }
        .tg-stat-chip .num{ font-size:1.5rem; color:var(--gold); display:block; }
        .tg-stat-chip .lbl{ font-size:.76rem; color:var(--muted-onink); margin-top:.25rem; display:block; max-width:9em; }

        .tg-offer-wrap{ display:flex; flex-direction:column; align-items:center; gap:1.1rem; }
        .tg-flip-scene{ width:100%; max-width:400px; }
        .tg-flip-card{ all:unset; display:block; width:100%; aspect-ratio:8/5; cursor:pointer; }
        .tg-flip-face{ border-radius:22px; border:1px solid var(--paper-3); box-shadow:var(--shadow-card); padding:1.35rem 1.5rem; justify-content:space-between; overflow:hidden; }
        .tg-flip-corner{ display:flex; justify-content:space-between; align-items:flex-start; }
        .tg-flip-idx{ font-size:.68rem; letter-spacing:.06em; opacity:.85; }
        .tg-cd-eyebrow{ font-size:.66rem; letter-spacing:.14em; text-transform:uppercase; text-align:center; }
        .tg-cd-row{ display:flex; align-items:flex-end; justify-content:center; gap:.5rem; margin:.35rem 0; }
        .tg-cd-unit{ display:flex; flex-direction:column; align-items:center; min-width:2.6em; }
        .tg-cd-unit span{ font-size:1.7rem; font-weight:600; color:var(--ink); line-height:1; font-variant-numeric:tabular-nums; }
        @media (min-width:480px){ .tg-cd-unit span{ font-size:2rem; } }
        .tg-cd-unit small{ font-size:.6rem; letter-spacing:.06em; text-transform:uppercase; color:var(--muted-onpaper); margin-top:.3rem; }
        .tg-cd-sep{ font-size:1.5rem; color:var(--paper-3); transform:translateY(-4px); }
        .tg-flip-caption{ text-align:center; font-size:.74rem; }
        .tg-back-price{ font-size:2.6rem; text-align:center; line-height:1; }
        .tg-back-sub{ text-align:center; font-size:.85rem; margin-top:.5rem; }

        .tg-notes-grid{ display:grid; grid-template-columns:1fr; gap:1.1rem; margin-top:2.25rem; }
        @media (min-width:640px){ .tg-notes-grid{ grid-template-columns:repeat(3,1fr); } }
        .tg-note{ background:var(--paper-2); border-left:3px solid var(--brick-soft); border-radius:4px 12px 12px 4px; padding:1.1rem 1.2rem; box-shadow:0 10px 22px -14px rgba(28,35,51,.25); font-family:'Fraunces',serif; font-size:1.02rem; color:var(--ink-text); line-height:1.4; }
        .tg-note:nth-child(1){ transform:rotate(-1.2deg); }
        .tg-note:nth-child(2){ transform:rotate(.8deg); }
        .tg-note:nth-child(3){ transform:rotate(-.6deg); }

        .tg-fan-wrap{ display:flex; justify-content:center; padding:1.5rem 0 2.75rem; }
        .tg-fan{ display:flex; padding-left:34px; }
        .tg-fan-card{ width:112px; height:158px; flex-shrink:0; margin-left:-30px; background:var(--paper); border:1px solid var(--paper-3); border-radius:16px; box-shadow:var(--shadow-card); padding:.7rem; display:flex; flex-direction:column; transform-origin:bottom center; }
        .tg-fan-card:first-child{ margin-left:0; }
        .tg-fan-card:nth-child(1){ transform:rotate(-13.5deg) translateY(18px); z-index:1; }
        .tg-fan-card:nth-child(2){ transform:rotate(-4.5deg) translateY(6px); z-index:2; }
        .tg-fan-card:nth-child(3){ transform:rotate(4.5deg) translateY(6px); z-index:3; }
        .tg-fan-card:nth-child(4){ transform:rotate(13.5deg) translateY(18px); z-index:4; }
        .tg-fan-card .tg-idx{ font-size:.62rem; color:var(--gold); opacity:.85; letter-spacing:.04em; }
        .tg-fan-card .tg-mark{ flex:1; display:flex; align-items:center; justify-content:center; }
        .tg-fan-card .tg-nome{ font-size:.86rem; color:var(--ink); line-height:1.15; }
        .tg-fan-card .tg-sub{ font-size:.62rem; color:var(--muted-onpaper); margin-top:.15rem; }
        @media (max-width:479px){ .tg-fan-card{ width:88px; height:126px; } .tg-fan-card .tg-nome{ font-size:.72rem; } }

        .tg-legend-grid{ display:grid; grid-template-columns:repeat(2,1fr); gap:1.4rem 1.2rem; margin-top:.5rem; }
        @media (min-width:768px){ .tg-legend-grid{ grid-template-columns:repeat(4,1fr); } }
        .tg-legend-grid .n{ font-size:.72rem; color:var(--gold); }
        .tg-legend-grid .t{ font-size:1.05rem; color:var(--paper); margin-top:.2rem; }
        .tg-legend-grid .d{ color:var(--muted-onink); font-size:.82rem; margin-top:.35rem; line-height:1.5; }

        .tg-rep-grid{ display:grid; grid-template-columns:repeat(2,1fr); gap:.9rem; margin-top:2.25rem; }
        @media (min-width:640px){ .tg-rep-grid{ grid-template-columns:repeat(3,1fr); } }
        @media (min-width:1024px){ .tg-rep-grid{ grid-template-columns:repeat(5,1fr); } }
        .tg-rep-card{ background:var(--paper-2); border:1px solid var(--paper-3); border-radius:14px; padding:1rem; display:flex; flex-direction:column; gap:.45rem; }
        .tg-rep-card .n{ font-size:.68rem; color:var(--rule); }
        .tg-rep-card .t{ font-size:.98rem; color:var(--ink-text); line-height:1.2; }
        .tg-rep-card .a{ font-size:.72rem; color:var(--muted-onpaper); }

        .tg-steps{ display:grid; grid-template-columns:1fr; gap:1.9rem; margin-top:2.5rem; }
        @media (min-width:768px){ .tg-steps{ grid-template-columns:repeat(3,1fr); gap:2rem; } }
        .tg-step{ display:flex; gap:1rem; }
        .tg-step .bullet{ flex-shrink:0; width:2.35rem; height:2.35rem; border-radius:50%; border:1px solid var(--ink-3); display:flex; align-items:center; justify-content:center; color:var(--gold); font-size:.95rem; }
        .tg-step .t{ font-weight:600; color:var(--paper); font-size:1rem; }
        .tg-step .d{ color:var(--muted-onink); font-size:.88rem; margin-top:.4rem; line-height:1.6; }
        .tg-steps-note{ margin-top:2.25rem; font-size:.85rem; color:var(--muted-onink); border-top:1px solid var(--ink-3); padding-top:1.5rem; max-width:60ch; }

        .tg-checklist{ display:grid; grid-template-columns:1fr; gap:.9rem; margin-top:2.25rem; }
        @media (min-width:768px){ .tg-checklist{ grid-template-columns:1fr 1fr; } }
        .tg-check-item{ display:flex; gap:.85rem; align-items:flex-start; background:var(--paper-2); border:1px solid var(--paper-3); border-radius:14px; padding:1rem 1.1rem; }
        .tg-check-item svg{ flex-shrink:0; width:20px; height:20px; color:var(--pine); margin-top:.15rem; }
        .tg-check-item .txt{ font-size:.9rem; color:var(--ink-text); line-height:1.5; }
        .tg-check-item .txt b{ font-family:'Fraunces',serif; font-weight:600; font-size:.98rem; display:block; margin-bottom:.15rem; }

        .tg-sci-cards{ display:grid; grid-template-columns:1fr; gap:1rem; }
        @media (min-width:480px){ .tg-sci-cards{ grid-template-columns:1fr 1fr; } }
        @media (min-width:1024px){ .tg-sci-cards{ grid-template-columns:1fr; } }
        .tg-sci-card{ background:var(--ink-2); border:1px solid var(--ink-3); border-radius:16px; padding:1.25rem; }
        .tg-sci-card .big{ font-size:1.7rem; color:var(--paper); margin-top:.6rem; }
        .tg-sci-card .big small{ font-size:.85rem; color:var(--muted-onink); margin-left:.3rem; }
        .tg-sci-card p{ font-size:.82rem; color:var(--muted-onink); margin-top:.55rem; line-height:1.55; }

        .tg-price-section{ background:radial-gradient(900px 420px at 50% 0%, var(--ink-3), var(--ink) 65%); border-top:1px solid var(--ink-3); border-bottom:1px solid var(--ink-3); }
        .tg-price-card{ max-width:560px; margin:2.5rem auto 0; background:var(--ink-2); border:1px solid var(--gold-soft); border-radius:24px; padding:2.25rem 1.75rem; text-align:center; box-shadow:var(--shadow-lg); }
        .tg-price-card .amount{ font-size:3.4rem; color:var(--paper); line-height:1; }
        .tg-price-card .desc{ color:var(--muted-onink); font-size:.92rem; margin-top:.6rem; }
        .tg-price-card .compare{ color:var(--gold-soft); font-size:.85rem; margin-top:1rem; font-style:italic; }
        .tg-price-card .trust{ margin-top:1.25rem; font-size:.76rem; color:var(--muted-onink); }

        .tg-faq-list{ margin-top:2.25rem; max-width:760px; }
        .tg-faq-item{ border-bottom:1px solid var(--paper-3); padding:1.15rem 0; }
        .tg-faq-q{ list-style:none; cursor:pointer; display:flex; justify-content:space-between; align-items:center; gap:1rem; font-weight:600; font-size:.98rem; color:var(--ink-text); }
        .tg-faq-q::-webkit-details-marker{ display:none; }
        .tg-faq-q::after{ content:'+'; font-family:'IBM Plex Mono',monospace; font-size:1.3rem; color:var(--rule); flex-shrink:0; transition:transform .25s ease; line-height:1; }
        .tg-faq-item[open] .tg-faq-q::after{ transform:rotate(45deg); }
        .tg-faq-a{ margin-top:.85rem; color:var(--muted-onpaper); font-size:.9rem; line-height:1.65; max-width:62ch; }

        .tg-footer{ border-top:1px solid var(--ink-3); padding:2.5rem 0; }
        .tg-footer-inner{ display:flex; flex-direction:column; gap:1.25rem; align-items:center; text-align:center; }
        @media (min-width:640px){ .tg-footer-inner{ flex-direction:row; justify-content:space-between; text-align:left; } }
        .tg-footer-note{ font-size:.78rem; color:var(--muted-onink); max-width:46ch; line-height:1.6; }
        .tg-footer-link{ font-size:.82rem; color:var(--gold-soft); text-decoration:none; }
        .tg-footer-link:hover{ text-decoration:underline; }

        .tg-wa-float{ position:fixed; right:18px; bottom:18px; width:56px; height:56px; border-radius:50%; background:#25D366; display:flex; align-items:center; justify-content:center; box-shadow:0 10px 26px -6px rgba(37,211,102,.55); z-index:45; transition:transform .2s ease; text-decoration:none; }
        .tg-wa-float:hover{ transform:scale(1.07); }
        @media (min-width:1024px){ .tg-wa-float{ right:30px; bottom:30px; } }

        .tg-reveal-pending{ opacity:0; transform:translateY(18px); transition:opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }
        .tg-reveal-in{ opacity:1; transform:translateY(0); transition:opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1); }

        @media (prefers-reduced-motion: reduce){
          .tg-flip-card{ transition:none; }
          .tg-reveal-pending{ transition:none; opacity:1; transform:none; }
        }
      `}</style>

      {/* ================= TOPBAR ================= */}
      <header className="tg-topbar">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 flex items-center justify-between" style={{ padding: "0.9rem 1.25rem" }}>
          <div className="flex items-center gap-2">
            <JokerMark className="w-24 h-27" style={{ color: "var(--gold)", width: 24, height: 27 }} />
            <span className="f-display text-paper" style={{ fontSize: "1rem" }}>Redação Coringa</span>
          </div>
          <div className="flex items-center" style={{ gap: "1.1rem" }}>
            <Link href="/login" className="tg-topbar-login">
              <span className="tg-topbar-login-full">Já tem conta? </span>
              <b>Entrar</b>
            </Link>
            <span className="tg-pill-tag">Teste grátis · 24h</span>
          </div>
        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="tg-hero">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 tg-hero-inner">
          <div className="hero-grid" style={{ gap: "2.75rem", alignItems: "start" }}>
            <div>
              <span className="tg-eyebrow">Teste grátis · 24 horas · sem cartão</span>
              <h1 className="f-display hero-heading tg-hero" style={{ color: "var(--paper)", marginTop: "1rem" }}>
                Decore uma vez.<br />Escreva em <span className="gold" style={{ color: "var(--gold)" }}>qualquer tema</span>.
              </h1>
              <p className="hero-sub" style={{ color: "var(--muted-onink)", marginTop: "1.1rem", maxWidth: "62ch", lineHeight: 1.7 }}>
                O Sistema Coringa é um esqueleto fixo de 4 parágrafos, um banco de 10 repertórios coringa e um treino de
                memorização baseado em ciência cognitiva. Você testa o sistema inteiro de graça, por 24 horas — sem
                cartão, sem compromisso. Se fizer sentido pra você, dá pra continuar depois por R$9,90 por mês.
              </p>

              <div className="flex flex-wrap items-center" style={{ gap: "1rem", marginTop: "1.9rem" }}>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="f-body inline-flex items-center justify-center gap-2 font-semibold rounded-xl"
                  style={{ background: "var(--gold)", color: "var(--ink)", padding: "1.05rem 1.9rem", fontSize: "1.02rem", boxShadow: "0 14px 30px -10px var(--gold-glow)" }}
                >
                  Começar teste grátis de 24h
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
              </div>
              <p className="tg-hero-cta-note" style={{ marginTop: "0.75rem" }}>
                Ativação pelo WhatsApp, em minutos — sem gateway, sem cartão, sem pagar nada agora.
              </p>

              <div className="tg-stat-row">
                <div className="tg-stat-chip"><span className="num f-mono">4</span><span className="lbl">cartas na estrutura</span></div>
                <div className="tg-stat-chip"><span className="num f-mono">10</span><span className="lbl">repertórios coringa</span></div>
                <div className="tg-stat-chip"><span className="num f-mono">47</span><span className="lbl">cartões de revisão</span></div>
                <div className="tg-stat-chip"><span className="num f-mono">IA</span><span className="lbl">correção do simulado</span></div>
              </div>
            </div>

            <div className="tg-offer-wrap">
              <OfferFlipCard />
            </div>
          </div>
        </div>
      </section>

      {/* ================= O PROBLEMA ================= */}
      <section className="ruled" style={{ background: "var(--paper)", color: "var(--ink-text)", padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block" >
            <span className="tg-eyebrow tg-eyebrow--paper">O problema</span>
            <h2 className="f-display" style={{ fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              Você não trava na escrita. Trava no tema.
            </h2>
            <p style={{ color: "var(--muted-onpaper)", marginTop: "1.1rem", maxWidth: "62ch", lineHeight: 1.7 }}>
              O tema só sai na hora da prova. Se o seu repertório depende de sorte — lembrar o autor certo, a referência
              certa, no momento certo —, a ansiedade começa muito antes de a redação começar de verdade.
            </p>
          </Reveal>
          <Reveal className="tg-notes-grid">
            <div className="tg-note">“E se o tema for algo que eu nunca estudei?”</div>
            <div className="tg-note">“Na hora da prova, não lembro de nenhum repertório bom.”</div>
            <div className="tg-note">“Minha conclusão sempre fica vaga, sem os 5 elementos da proposta.”</div>
          </Reveal>
        </div>
      </section>

      {/* ================= A ESTRUTURA ================= */}
      <section style={{ padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block">
            <span className="tg-eyebrow">A estrutura</span>
            <h2 className="f-display" style={{ color: "var(--paper)", fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              4 cartas fixas. Decoradas uma vez, servem pra qualquer tema.
            </h2>
            <p style={{ color: "var(--muted-onink)", marginTop: "1.1rem", maxWidth: "62ch", lineHeight: 1.7 }}>
              Cada carta traz encaixes prontos — ganchos, conectivos, fórmulas — pra você preencher com o tema do dia.
              Você não decora um texto pronto: decora um raciocínio que se adapta.
            </p>
          </Reveal>

          <Reveal className="tg-fan-wrap">
            <div className="tg-fan">
              {ESTRUTURA.map((c) => (
                <div className="tg-fan-card" key={c.idx}>
                  <span className="f-mono tg-idx">{c.idx}</span>
                  <div className="tg-mark"><JokerMark className="w-18 h-18" style={{ color: "var(--paper-3)", width: 20, height: 23 }} /></div>
                  <div className="f-display tg-nome">{c.nome}</div>
                  <div className="tg-sub">{c.sub}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="tg-legend-grid">
            {ESTRUTURA.map((c) => (
              <div key={c.idx}>
                <div className="f-mono n">{c.idx.slice(0, 2)}</div>
                <div className="f-display t">{c.nome}</div>
                <div className="d">{c.desc}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ================= REPERTÓRIO ================= */}
      <section className="bg-paper" style={{ color: "var(--ink-text)", padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block">
            <span className="tg-eyebrow tg-eyebrow--paper">O banco coringa</span>
            <h2 className="f-display" style={{ fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              10 referências. Aprende uma vez, encaixa em quase qualquer prova.
            </h2>
            <p style={{ color: "var(--muted-onpaper)", marginTop: "1.1rem", maxWidth: "62ch", lineHeight: 1.7 }}>
              Cada carta do banco já vem com um modelo de frase pronto — só muda o nome do tema. É o repertório que
              resolve a Competência 2 e sustenta a argumentação da Competência 3.
            </p>
          </Reveal>
          <Reveal className="tg-rep-grid">
            {REPERTORIO.map((r) => (
              <div className="tg-rep-card" key={r.n}>
                <span className="f-mono n">{r.n}</span>
                <span className="f-display t">{r.t}</span>
                <span className="a">{r.a}</span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ================= COMO FUNCIONA ================= */}
      <section style={{ padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block">
            <span className="tg-eyebrow">Como funciona</span>
            <h2 className="f-display" style={{ color: "var(--paper)", fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              Do WhatsApp ao acesso completo, em minutos
            </h2>
          </Reveal>
          <Reveal className="tg-steps">
            <div className="tg-step">
              <div className="bullet f-mono">1</div>
              <div><div className="t">Chame no WhatsApp</div><div className="d">Peça seu teste grátis de 24h direto na conversa — sem pagar nada agora.</div></div>
            </div>
            <div className="tg-step">
              <div className="bullet f-mono">2</div>
              <div><div className="t">Receba seu login</div><div className="d">E-mail e senha gerados na hora, só seus, prontos pra usar.</div></div>
            </div>
            <div className="tg-step">
              <div className="bullet f-mono">3</div>
              <div><div className="t">Use por 24 horas corridas</div><div className="d">Sistema inteiro liberado de graça: estrutura, repertório, flashcards e simulado com correção por IA.</div></div>
            </div>
          </Reveal>
          <Reveal>
            <p className="tg-steps-note">
              A ativação é feita à mão, uma pessoa de cada vez — por isso pode levar alguns minutos e por isso não dá
              pra atender todo mundo ao mesmo tempo.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= O QUE INCLUI ================= */}
      <section className="bg-paper" style={{ color: "var(--ink-text)", padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block">
            <span className="tg-eyebrow tg-eyebrow--paper">O que você destrava</span>
            <h2 className="f-display" style={{ fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              Tudo isso, liberado de graça por 24 horas
            </h2>
          </Reveal>
          <Reveal className="tg-checklist">
            {CHECKLIST.map((c) => (
              <div className="tg-check-item" key={c.titulo}>
                <svg viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                <div className="txt"><b>{c.titulo}</b>{c.texto}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ================= CIÊNCIA ================= */}
      <section className="bg-ink-2" style={{ padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block">
            <span className="tg-eyebrow">A ciência por trás</span>
            <h2 className="f-display" style={{ color: "var(--paper)", fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              Por que decorar assim funciona
            </h2>
          </Reveal>
          <div className="science-grid" style={{ gap: "2.25rem", alignItems: "start" }}>
            <Reveal>
              <p style={{ color: "var(--muted-onink)", maxWidth: "62ch", lineHeight: 1.7 }}>
                Em 2013, os pesquisadores John Dunlosky, Katherine Rawson e colegas revisaram centenas de estudos sobre
                dez técnicas de estudo populares. Só duas se mostraram consistentemente eficazes em qualquer idade e
                conteúdo: o autoteste (testar a própria memória em vez de reler) e a prática distribuída (espaçar as
                revisões ao longo do tempo). Grifar, reler e resumir — os hábitos mais comuns entre estudantes — ficaram
                entre as técnicas menos eficientes. O Sistema Coringa é construído em cima dessas duas ideias: cada
                flashcard é um autoteste, e o algoritmo de repetição decide quando trazer cada carta de volta.
              </p>
            </Reveal>
            <Reveal className="tg-sci-cards">
              <div className="tg-sci-card">
                <span className="tg-eyebrow" style={{ fontSize: ".66rem" }}>Retenção após 1 semana</span>
                <div className="f-mono big">80%<small>vs 36%</small></div>
                <p>Autoteste repetido vs. releitura, num experimento clássico com pares de palavras.</p>
              </div>
              <div className="tg-sci-card">
                <span className="tg-eyebrow" style={{ fontSize: ".66rem" }}>Estudo com 14 mil participantes</span>
                <div className="f-mono big">47%<small>vs 37%</small></div>
                <p>Prática espaçada supera o estudo concentrado — a famosa “virada de véspera”.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= PREÇO FINAL ================= */}
      <section className="tg-price-section" style={{ padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8" style={{ textAlign: "center" }}>
          <span className="tg-eyebrow">Comece de graça</span>
          <h2 className="f-display" style={{ color: "var(--paper)", fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
            24 horas grátis. Sem cartão. Sem compromisso.
          </h2>

          <Reveal className="tg-price-card">
            <div className="f-display amount">Grátis</div>
            <p className="desc">acesso completo ao Sistema Coringa por 24 horas corridas, sem pagar nada</p>
            <p className="compare">Depois, se quiser continuar: R$9,90 por mês — menos que um lanche na cantina.</p>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="f-body inline-flex items-center justify-center gap-2 font-semibold rounded-xl"
              style={{ background: "var(--gold)", color: "var(--ink)", padding: "1.05rem 1.9rem", fontSize: "1.02rem", width: "100%", marginTop: "1.6rem" }}
            >
              <svg width="20" height="20" viewBox="0 0 32 32" fill="none"><path d="M16.02 4C9.4 4 4.03 9.36 4.03 15.98c0 2.11.55 4.09 1.52 5.81L4 28l6.4-1.5a11.96 11.96 0 0 0 5.62 1.41h.01c6.62 0 11.99-5.36 11.99-11.98C28.02 9.32 22.65 4 16.02 4Zm0 21.9h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.79.89.9-3.67-.24-.38a9.9 9.9 0 0 1-1.53-5.27C5.94 10.46 10.42 6 16.02 6c2.68 0 5.2 1.05 7.09 2.94a9.9 9.9 0 0 1 2.91 7.04c0 5.55-4.48 9.92-9.99 9.92Z" fill="currentColor" /></svg>
              Começar meu teste grátis
            </a>
            <p className="trust">Sem cartão agora · sem cobrança automática · você decide se assina depois das 24h</p>
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="bg-paper" style={{ color: "var(--ink-text)", padding: "3.5rem 0" }}>
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Reveal className="tg-head-block">
            <span className="tg-eyebrow tg-eyebrow--paper">Perguntas frequentes</span>
            <h2 className="f-display" style={{ fontSize: "1.7rem", lineHeight: 1.15, marginTop: ".75rem" }}>
              Antes de chamar no WhatsApp
            </h2>
          </Reveal>
          <Reveal className="tg-faq-list">
            {FAQS.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section style={{ padding: "3.5rem 0", textAlign: "center" }}>
        <Reveal className="max-w-5xl mx-auto px-5 sm:px-8">
          <span className="tg-eyebrow" style={{ justifyContent: "center" }}>Sua vez de jogar</span>
          <h2 className="f-display" style={{ color: "var(--paper)", marginTop: ".75rem", fontSize: "1.9rem" }}>Essa é a sua jogada.</h2>
          <p style={{ color: "var(--muted-onink)", margin: "1rem auto 0", maxWidth: "62ch", textAlign: "center" }}>
            24 horas de acesso completo, de graça. Sem cartão, sem compromisso.
          </p>
          <div style={{ marginTop: "2rem" }}>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="f-body inline-flex items-center justify-center gap-2 font-semibold rounded-xl"
              style={{ background: "var(--gold)", color: "var(--ink)", padding: "1.05rem 1.9rem", fontSize: "1.02rem" }}
            >
              Quero minha ficha de 24h
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </a>
          </div>
        </Reveal>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="tg-footer">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 tg-footer-inner">
          <div className="flex items-center gap-2">
            <JokerMark className="w-18 h-18" style={{ color: "var(--gold)", width: 20, height: 22 }} />
            <span className="f-display text-paper">Redação Coringa</span>
          </div>
          <p className="tg-footer-note">
            Sistema de memorização para a redação do Enem. A correção por IA fornece uma estimativa de nota e não
            substitui a nota oficial do Enem.
          </p>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="tg-footer-link">
            Falar no WhatsApp: +55 82 9613-7186
          </a>
        </div>
      </footer>

      <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="tg-wa-float" aria-label="Falar no WhatsApp" title="Falar no WhatsApp">
        <svg viewBox="0 0 32 32" width="28" height="28" fill="none">
          <path d="M16.02 4C9.4 4 4.03 9.36 4.03 15.98c0 2.11.55 4.09 1.52 5.81L4 28l6.4-1.5a11.96 11.96 0 0 0 5.62 1.41h.01c6.62 0 11.99-5.36 11.99-11.98C28.02 9.32 22.65 4 16.02 4Zm0 21.9h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.79.89.9-3.67-.24-.38a9.9 9.9 0 0 1-1.53-5.27C5.94 10.46 10.42 6 16.02 6c2.68 0 5.2 1.05 7.09 2.94a9.9 9.9 0 0 1 2.91 7.04c0 5.55-4.48 9.92-9.99 9.92Z" fill="#FFFFFF" />
          <path d="M12.5 10.6c-.24-.53-.5-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.1-1.14 2.7 0 1.58 1.16 3.1 1.32 3.32.16.21 2.24 3.57 5.53 4.87 2.74 1.08 3.3.86 3.89.81.6-.05 1.9-.77 2.17-1.52.27-.75.27-1.39.19-1.52-.08-.13-.3-.21-.62-.37-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.73.16-.22.32-.83 1.04-1.02 1.25-.19.21-.37.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.7-1.77-.98-2.4Z" fill="#25D366" />
        </svg>
      </a>
    </div>
  );
}
