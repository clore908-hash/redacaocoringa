"use client";

import {
  Home, Layers, Library, Brain, Target, Gauge, ChevronRight, Flame, LogOut, Shield,
} from "lucide-react";
import { useRouter } from "next/navigation";
import JokerMark from "./JokerMark";

export const NAV_ITEMS = [
  { id: "inicio", label: "Início", icon: Home },
  { id: "estrutura", label: "Estrutura", icon: Layers },
  { id: "repertorio", label: "Repertório", icon: Library },
  { id: "memorizar", label: "Memorizar", icon: Brain },
  { id: "treinar", label: "Treinar", icon: Target },
  { id: "progresso", label: "Progresso", icon: Gauge },
];

export function Sidebar({ ativo, onNavigate, streak, dueCount, userEmail, onLogout, isAdmin }) {
  const router = useRouter();
  return (
    <aside
      className="hidden lg:flex fixed left-0 top-0 h-screen w-sidebar flex-col border-r z-30"
      style={{ background: "var(--ink)", borderColor: "var(--ink-3)" }}
    >
      <div className="flex items-center gap-3 px-6 pt-7 pb-6">
        <JokerMark className="w-8 h-9" stroke={1.4} style={{ color: "var(--gold)" }} />
        <div>
          <div className="f-display text-lg leading-none" style={{ color: "var(--paper)" }}>
            Redação Coringa
          </div>
          <div className="f-mono fs-10 tr-15 uppercase mt-1" style={{ color: "var(--muted-onink)" }}>
            Sistema de memorização
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 mt-2 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = ativo === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="w-full flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-medium transition-colors f-body"
              style={{
                background: isActive ? "var(--ink-3)" : "transparent",
                color: isActive ? "var(--gold-soft)" : "var(--muted-onink)",
              }}
            >
              <Icon className="w-18 h-18" style={{ color: isActive ? "var(--gold)" : "currentColor" }} />
              {item.label}
              {item.id === "memorizar" && dueCount > 0 && (
                <span
                  className="f-mono ml-auto fs-10 px-1.5 py-0.5 rounded-full"
                  style={{ background: "var(--brick)", color: "var(--paper)" }}
                >
                  {dueCount}
                </span>
              )}
              {isActive && <ChevronRight className="w-3.5 h-3.5 ml-auto" style={{ opacity: item.id === "memorizar" && dueCount > 0 ? 0 : 1 }} />}
            </button>
          );
        })}
      </nav>

      <div className="px-6 pb-5 pt-4 space-y-3">
        {isAdmin && (
          <button
            onClick={() => router.push("/admin")}
            className="w-full flex items-center gap-2.5 rounded-xl px-4 py-3 fs-13"
            style={{ background: "rgba(200,154,68,.14)", color: "var(--gold)", border: "1px solid rgba(200,154,68,.3)" }}
          >
            <Shield className="w-4 h-4" /> Painel de aprovação
          </button>
        )}

        <div className="rounded-2xl px-4 py-3.5 flex items-center gap-3" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="flex items-center justify-center w-9 h-9 rounded-xl" style={{ background: "rgba(160,74,56,.18)" }}>
            <Flame className="w-18 h-18" style={{ color: streak > 0 ? "var(--brick-soft)" : "var(--muted-onink)" }} />
          </div>
          <div>
            <div className="f-mono text-base leading-none font-medium" style={{ color: "var(--paper)" }}>
              {streak} {streak === 1 ? "dia" : "dias"}
            </div>
            <div className="fs-11 mt-1" style={{ color: "var(--muted-onink)" }}>
              de sequência
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 px-1">
          <span className="fs-11-5 truncate" style={{ color: "var(--muted-onink)" }} title={userEmail}>
            {userEmail}
          </span>
          <button
            onClick={onLogout}
            className="flex-shrink-0 flex items-center gap-1.5 fs-11-5 f-mono px-2.5 py-1.5 rounded-lg transition-colors"
            style={{ color: "var(--muted-onink)" }}
            title="Sair da conta"
          >
            <LogOut className="w-3.5 h-3.5" /> sair
          </button>
        </div>
      </div>
    </aside>
  );
}

export function TopBar({ streak, userEmail, onLogout, isAdmin }) {
  const router = useRouter();
  return (
    <header
      className="lg:hidden sticky top-0 z-20 flex items-center justify-between px-4 py-3.5 border-b"
      style={{ background: "var(--ink)", borderColor: "var(--ink-3)" }}
    >
      <div className="flex items-center gap-2.5">
        <JokerMark className="w-6 h-7" style={{ color: "var(--gold)" }} />
        <span className="f-display text-base" style={{ color: "var(--paper)" }}>
          Redação Coringa
        </span>
      </div>
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 f-mono text-xs" style={{ color: "var(--brick-soft)" }}>
          <Flame className="w-4 h-4" />
          {streak}
        </div>
        {isAdmin && (
          <button onClick={() => router.push("/admin")} title="Painel de aprovação" style={{ color: "var(--gold)" }}>
            <Shield className="w-4 h-4" />
          </button>
        )}
        <button onClick={onLogout} title={userEmail} style={{ color: "var(--muted-onink)" }}>
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}

export function BottomNav({ ativo, onNavigate, dueCount }) {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 grid border-t"
      style={{ gridTemplateColumns: `repeat(${NAV_ITEMS.length}, 1fr)`, background: "var(--ink)", borderColor: "var(--ink-3)" }}
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = ativo === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className="relative flex flex-col items-center justify-center gap-1 py-2.5"
            style={{ color: isActive ? "var(--gold)" : "var(--muted-onink)" }}
          >
            <Icon className="w-5 h-5" />
            <span className="f-mono fs-9-5 tracking-wide uppercase">{item.label}</span>
            {item.id === "memorizar" && dueCount > 0 && (
              <span className="absolute top-1.5 dot-badge-pos w-2 h-2 rounded-full" style={{ background: "var(--brick)" }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}
