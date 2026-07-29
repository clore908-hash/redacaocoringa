"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { carregarProgresso, salvarProgresso, DADOS_PADRAO } from "@/lib/progresso";
import { FLASHCARDS, hojeISO, calcularStreak } from "@/lib/data";
import { Sidebar, TopBar, BottomNav } from "@/components/Nav";
import JokerMark from "@/components/JokerMark";

import Inicio from "@/components/sections/Inicio";
import Estrutura from "@/components/sections/Estrutura";
import Repertorio from "@/components/sections/Repertorio";
import Memorizar from "@/components/sections/Memorizar";
import Treinar from "@/components/sections/Treinar";
import Progresso from "@/components/sections/Progresso";

export default function AppPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [usuario, setUsuario] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [carregado, setCarregado] = useState(false);
  const [dados, setDados] = useState(DADOS_PADRAO);
  const [secao, setSecao] = useState("inicio");

  useEffect(() => {
    let ativo = true;
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }
      if (!ativo) return;
      setUsuario(user);

      const { data: perfil, error: erroPerfil } = await supabase.from("perfis").select("admin").eq("user_id", user.id).maybeSingle();
      if (erroPerfil) console.error("[app] falha ao consultar perfis:", erroPerfil.message);
      if (ativo) setIsAdmin(!!perfil?.admin);

      const d = await carregarProgresso(supabase, user.id);
      if (!ativo) return;
      setDados(d);
      setCarregado(true);
    })();

    const { data: listener } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") router.replace("/login");
    });

    return () => {
      ativo = false;
      listener?.subscription?.unsubscribe();
    };
  }, [supabase, router]);

  const bump = (base) => {
    const hoje = hojeISO();
    return { ...base, log: { ...base.log, [hoje]: (base.log[hoje] || 0) + 1 } };
  };

  const persistirDepois = useCallback(
    (atualizado) => {
      if (usuario) salvarProgresso(supabase, usuario.id, atualizado);
    },
    [supabase, usuario]
  );

  const onAtualizarCartao = useCallback(
    (cardId, novoEstado) => {
      setDados((prev) => {
        const atualizado = bump({ ...prev, cartoes: { ...prev.cartoes, [cardId]: novoEstado } });
        persistirDepois(atualizado);
        return atualizado;
      });
    },
    [persistirDepois]
  );

  const onRegistrarQuiz = useCallback(
    (acertou) => {
      setDados((prev) => {
        const quiz = { acertos: prev.quiz.acertos + (acertou ? 1 : 0), total: prev.quiz.total + 1 };
        const atualizado = bump({ ...prev, quiz });
        persistirDepois(atualizado);
        return atualizado;
      });
    },
    [persistirDepois]
  );

  const onRegistrarPratica = useCallback(
    (tema) => {
      setDados((prev) => {
        const pratica = [...prev.pratica, { tema, data: hojeISO() }];
        const atualizado = bump({ ...prev, pratica });
        persistirDepois(atualizado);
        return atualizado;
      });
    },
    [persistirDepois]
  );

  const onRegistrarTemaVisto = useCallback(
    (tema) => {
      setDados((prev) => {
        if ((prev.temasVistos || []).includes(tema)) return prev;
        const atualizado = { ...prev, temasVistos: [...(prev.temasVistos || []), tema] };
        persistirDepois(atualizado);
        return atualizado;
      });
    },
    [persistirDepois]
  );

  const onReiniciar = useCallback(() => {
    setDados(DADOS_PADRAO);
    if (usuario) salvarProgresso(supabase, usuario.id, DADOS_PADRAO);
  }, [supabase, usuario]);

  const onLogout = useCallback(async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  }, [supabase, router]);

  const streak = useMemo(() => calcularStreak(dados.log), [dados.log]);
  const dueCount = useMemo(() => {
    const hoje = hojeISO();
    return FLASHCARDS.filter((c) => {
      const e = dados.cartoes[c.id];
      return !e || e.vence <= hoje;
    }).length;
  }, [dados.cartoes]);
  const dominioPercent = useMemo(() => {
    const dominadas = FLASHCARDS.filter((c) => (dados.cartoes[c.id]?.intervalo || 0) >= 21).length;
    return Math.round((dominadas / FLASHCARDS.length) * 100);
  }, [dados.cartoes]);

  const navegar = (id) => {
    setSecao(id);
    try {
      window.scrollTo(0, 0);
    } catch (e) {}
  };

  if (!carregado) {
    return (
      <div className="rc-root min-h-screen flex items-center justify-center bg-ink">
        <div className="flex flex-col items-center gap-4">
          <JokerMark className="w-10 h-11 rc-pulse" style={{ color: "var(--gold)" }} />
          <span className="f-mono fs-11 uppercase tr-15" style={{ color: "var(--muted-onink)" }}>
            carregando seu progresso&#8230;
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="rc-root min-h-screen bg-ink">
      <Sidebar ativo={secao} onNavigate={navegar} streak={streak} dueCount={dueCount} userEmail={usuario?.email} onLogout={onLogout} isAdmin={isAdmin} />
      <TopBar streak={streak} userEmail={usuario?.email} onLogout={onLogout} isAdmin={isAdmin} />
      <main className="rc-main pb-24 lg:pb-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 lg:pt-14">
          {secao === "inicio" && (
            <Inicio onNavigate={navegar} streak={streak} dueCount={dueCount} totalCartoes={FLASHCARDS.length} dominioPercent={dominioPercent} />
          )}
          {secao === "estrutura" && <Estrutura onNavigate={navegar} />}
          {secao === "repertorio" && <Repertorio />}
          {secao === "memorizar" && <Memorizar dados={dados} onAtualizarCartao={onAtualizarCartao} />}
          {secao === "treinar" && (
            <Treinar
              dados={dados}
              onRegistrarQuiz={onRegistrarQuiz}
              onRegistrarPratica={onRegistrarPratica}
              onRegistrarTemaVisto={onRegistrarTemaVisto}
            />
          )}
          {secao === "progresso" && <Progresso dados={dados} streak={streak} onReiniciar={onReiniciar} />}
        </div>
      </main>
      <BottomNav ativo={secao} onNavigate={navegar} dueCount={dueCount} />
    </div>
  );
}
