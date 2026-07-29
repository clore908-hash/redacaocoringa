"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Check, X, Shield, ArrowLeft, Loader2, RotateCcw, UserPlus, Copy, Trash2, Clock,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import JokerMark from "@/components/JokerMark";

const FILTROS = [
  { id: "pendente", label: "Pendentes" },
  { id: "aprovado", label: "Aprovados" },
  { id: "negado", label: "Negados" },
  { id: "todos", label: "Todos" },
];

function Emblema({ status }) {
  const estilos = {
    pendente: { bg: "rgba(200,154,68,.16)", cor: "var(--gold)", texto: "pendente" },
    aprovado: { bg: "rgba(63,110,82,.16)", cor: "var(--pine)", texto: "aprovado" },
    negado: { bg: "rgba(160,74,56,.14)", cor: "var(--brick)", texto: "negado" },
  };
  const e = estilos[status] || estilos.pendente;
  return (
    <span
      className="f-mono fs-10 uppercase tracking-wide px-2 py-1 rounded-full flex-shrink-0"
      style={{ background: e.bg, color: e.cor }}
    >
      {e.texto}
    </span>
  );
}

function infoExpiracao(expiraEm) {
  if (!expiraEm) return null;
  const diffMs = new Date(expiraEm).getTime() - Date.now();
  if (diffMs <= 0) return { texto: "expirado", expirado: true };
  const diffH = Math.round(diffMs / 3600000);
  if (diffH < 48) return { texto: `expira em ${diffH}h`, expirado: false };
  return { texto: `expira em ${Math.round(diffH / 24)}d`, expirado: false };
}

export default function AdminPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);

  const [perfis, setPerfis] = useState(null);
  const [filtro, setFiltro] = useState("pendente");
  const [processando, setProcessando] = useState(null);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(null);
  const [erro, setErro] = useState(null);

  const [emailNovo, setEmailNovo] = useState("");
  const [criando, setCriando] = useState(false);
  const [erroCriar, setErroCriar] = useState(null);
  const [credenciais, setCredenciais] = useState(null);
  const [copiado, setCopiado] = useState(false);

  const carregar = useCallback(async () => {
    const { data, error } = await supabase
      .from("perfis")
      .select("user_id, email, status, admin, criado_em, decidido_em, expira_em")
      .order("criado_em", { ascending: false });
    if (error) {
      setErro("Não consegui carregar a lista de contas.");
      return;
    }
    setPerfis(data || []);
  }, [supabase]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  const decidir = async (userId, novoStatus) => {
    setProcessando(userId);
    setErro(null);
    const { error } = await supabase
      .from("perfis")
      .update({ status: novoStatus, decidido_em: new Date().toISOString() })
      .eq("user_id", userId);
    if (error) setErro("Não consegui salvar essa decisão. Tente de novo.");
    else await carregar();
    setProcessando(null);
  };

  const estenderPrazo = async (userId, tipo) => {
    setProcessando(userId);
    setErro(null);
    let novaData = null;
    if (tipo === "mes") {
      const d = new Date();
      d.setMonth(d.getMonth() + 1);
      novaData = d.toISOString();
    } else if (tipo === "ano") {
      const d = new Date();
      d.setFullYear(d.getFullYear() + 1);
      novaData = d.toISOString();
    }
    // tipo === "permanente" -> novaData continua null (remove o prazo)
    const { error } = await supabase.from("perfis").update({ expira_em: novaData }).eq("user_id", userId);
    if (error) setErro("Não consegui atualizar o prazo dessa conta.");
    else await carregar();
    setProcessando(null);
  };

  const excluir = async (userId) => {
    if (confirmandoExclusao !== userId) {
      setConfirmandoExclusao(userId);
      setTimeout(() => setConfirmandoExclusao((atual) => (atual === userId ? null : atual)), 4000);
      return;
    }
    setProcessando(userId);
    setConfirmandoExclusao(null);
    setErro(null);
    try {
      const resp = await fetch("/api/admin/excluir", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const corpo = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(corpo.error || "Falha ao excluir.");
      await carregar();
    } catch (e) {
      setErro(e.message);
    } finally {
      setProcessando(null);
    }
  };

  const criarTeste = async (e) => {
    e.preventDefault();
    setCriando(true);
    setErroCriar(null);
    setCredenciais(null);
    try {
      const resp = await fetch("/api/admin/criar-teste", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailNovo.trim() }),
      });
      const corpo = await resp.json().catch(() => ({}));
      if (!resp.ok) throw new Error(corpo.error || "Falha ao criar conta.");
      setCredenciais(corpo);
      setEmailNovo("");
      await carregar();
    } catch (e) {
      setErroCriar(e.message);
    } finally {
      setCriando(false);
    }
  };

  const copiarCredenciais = async () => {
    if (!credenciais) return;
    try {
      await navigator.clipboard.writeText(`E-mail: ${credenciais.email}\nSenha: ${credenciais.senha}`);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 1800);
    } catch {}
  };

  const lista = useMemo(() => {
    if (!perfis) return [];
    if (filtro === "todos") return perfis;
    return perfis.filter((p) => p.status === filtro);
  }, [perfis, filtro]);

  const contagens = useMemo(() => {
    const c = { pendente: 0, aprovado: 0, negado: 0 };
    (perfis || []).forEach((p) => { if (c[p.status] !== undefined) c[p.status] += 1; });
    return c;
  }, [perfis]);

  return (
    <div className="rc-root min-h-screen bg-ink">
      <div className="max-w-3xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <JokerMark className="w-8 h-9" style={{ color: "var(--gold)" }} />
            <div>
              <div className="f-display text-xl" style={{ color: "var(--paper)" }}>
                Painel de aprovação
              </div>
              <div className="f-mono fs-10 tr-15 uppercase" style={{ color: "var(--muted-onink)" }}>
                <Shield className="w-3 h-3 inline mr-1" style={{ verticalAlign: -1 }} />
                acesso de administrador
              </div>
            </div>
          </div>
          <button
            onClick={() => router.push("/")}
            className="f-mono fs-12 flex items-center gap-1.5 px-3 py-2 rounded-lg"
            style={{ color: "var(--muted-onink)", border: "1px solid var(--ink-3)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" /> voltar ao app
          </button>
        </div>

        {/* Criar conta de teste */}
        <div className="rounded-2xl p-5 mb-7" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
          <div className="flex items-center gap-2 mb-3">
            <UserPlus className="w-4 h-4" style={{ color: "var(--gold)" }} />
            <span className="f-body font-semibold fs-14" style={{ color: "var(--paper)" }}>Criar conta de teste (24h)</span>
          </div>
          <form onSubmit={criarTeste} className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              required
              value={emailNovo}
              onChange={(e) => setEmailNovo(e.target.value)}
              placeholder="email@dapessoa.com"
              className="flex-1 rounded-lg px-3.5 py-2.5 fs-13 f-body outline-none"
              style={{ background: "var(--ink)", border: "1px solid var(--ink-3)", color: "var(--paper)" }}
            />
            <button
              type="submit"
              disabled={criando}
              className="f-body fs-13 font-semibold px-4 py-2.5 rounded-lg flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: "var(--gold)", color: "var(--ink)" }}
            >
              {criando ? <Loader2 className="w-4 h-4 rc-spin" /> : <UserPlus className="w-4 h-4" />}
              Criar
            </button>
          </form>
          {erroCriar && (
            <p className="fs-12 mt-2.5" style={{ color: "var(--brick-soft)" }}>{erroCriar}</p>
          )}
          {credenciais && (
            <div className="rc-fade-in rounded-xl p-4 mt-3.5" style={{ background: "rgba(63,110,82,.14)", border: "1px solid var(--pine)" }}>
              <p className="fs-12 mb-2" style={{ color: "var(--pine-soft)" }}>
                Conta criada — copie e envie essas credenciais agora, a senha não aparece de novo:
              </p>
              <p className="f-mono fs-12" style={{ color: "var(--paper)" }}>{credenciais.email}</p>
              <p className="f-mono fs-12" style={{ color: "var(--paper)" }}>{credenciais.senha}</p>
              <button
                onClick={copiarCredenciais}
                className="flex items-center gap-1.5 fs-11 f-mono px-2.5 py-1.5 rounded-lg mt-2.5"
                style={{ background: "var(--ink)", color: copiado ? "var(--pine-soft)" : "var(--paper)" }}
              >
                {copiado ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                {copiado ? "Copiado" : "Copiar"}
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-3 gap-3 mb-7">
          <div className="rounded-xl p-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
            <div className="f-mono text-2xl" style={{ color: "var(--gold)" }}>{contagens.pendente}</div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>pendentes</div>
          </div>
          <div className="rounded-xl p-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
            <div className="f-mono text-2xl" style={{ color: "var(--pine-soft)" }}>{contagens.aprovado}</div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>aprovados</div>
          </div>
          <div className="rounded-xl p-4" style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}>
            <div className="f-mono text-2xl" style={{ color: "var(--brick-soft)" }}>{contagens.negado}</div>
            <div className="fs-11" style={{ color: "var(--muted-onink)" }}>negados</div>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {FILTROS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFiltro(f.id)}
              className="f-mono fs-11 uppercase tracking-wide px-3 py-1.5 rounded-full border"
              style={{
                borderColor: filtro === f.id ? "var(--gold)" : "var(--ink-3)",
                background: filtro === f.id ? "var(--gold)" : "transparent",
                color: filtro === f.id ? "var(--ink)" : "var(--muted-onink)",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {erro && (
          <div className="rounded-xl p-4 mb-5" style={{ background: "rgba(160,74,56,.14)", border: "1px solid var(--brick)" }}>
            <p className="fs-13" style={{ color: "var(--paper)" }}>{erro}</p>
          </div>
        )}

        {perfis === null ? (
          <div className="text-center py-16">
            <Loader2 className="w-6 h-6 rc-spin mx-auto" style={{ color: "var(--gold)" }} />
          </div>
        ) : lista.length === 0 ? (
          <div className="text-center py-16 rounded-2xl" style={{ background: "var(--ink-2)", border: "1px dashed var(--ink-3)" }}>
            <p className="fs-13-5" style={{ color: "var(--muted-onink)" }}>Nenhuma conta nessa categoria.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {lista.map((p) => {
              const exp = infoExpiracao(p.expira_em);
              return (
                <div
                  key={p.user_id}
                  className="rounded-xl p-4 flex items-center justify-between gap-3 flex-wrap"
                  style={{ background: "var(--ink-2)", border: "1px solid var(--ink-3)" }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="fs-13-5 truncate" style={{ color: "var(--paper)" }}>{p.email}</span>
                      {p.admin && (
                        <span className="f-mono fs-10 uppercase px-1.5 py-0.5 rounded" style={{ background: "rgba(200,154,68,.16)", color: "var(--gold)" }}>
                          admin
                        </span>
                      )}
                      <Emblema status={p.status} />
                      {exp && (
                        <span
                          className="f-mono fs-10 uppercase tracking-wide px-2 py-1 rounded-full flex items-center gap-1"
                          style={{ background: exp.expirado ? "rgba(160,74,56,.14)" : "rgba(59,108,147,.14)", color: exp.expirado ? "var(--brick)" : "var(--rule-soft)" }}
                        >
                          <Clock className="w-2.5 h-2.5" /> {exp.texto}
                        </span>
                      )}
                    </div>
                    <div className="f-mono fs-10 mt-1" style={{ color: "var(--muted-onink)" }}>
                      solicitado em {new Date(p.criado_em).toLocaleDateString("pt-BR")}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 flex-wrap justify-end">
                    {processando === p.user_id ? (
                      <Loader2 className="w-4 h-4 rc-spin" style={{ color: "var(--gold)" }} />
                    ) : (
                      <>
                        {!p.admin && p.expira_em && (
                          <>
                            <button
                              onClick={() => estenderPrazo(p.user_id, "mes")}
                              className="fs-11 f-mono px-2.5 py-1.5 rounded-lg"
                              style={{ background: "rgba(59,108,147,.14)", color: "var(--rule-soft)" }}
                            >
                              +1 mês
                            </button>
                            <button
                              onClick={() => estenderPrazo(p.user_id, "ano")}
                              className="fs-11 f-mono px-2.5 py-1.5 rounded-lg"
                              style={{ background: "rgba(59,108,147,.14)", color: "var(--rule-soft)" }}
                            >
                              +1 ano
                            </button>
                            <button
                              onClick={() => estenderPrazo(p.user_id, "permanente")}
                              title="Remover prazo de validade"
                              className="fs-11 f-mono px-2.5 py-1.5 rounded-lg"
                              style={{ background: "var(--ink-3)", color: "var(--muted-onink)" }}
                            >
                              tornar permanente
                            </button>
                          </>
                        )}
                        {p.status !== "aprovado" && (
                          <button
                            onClick={() => decidir(p.user_id, "aprovado")}
                            className="flex items-center gap-1.5 fs-12 px-3 py-2 rounded-lg"
                            style={{ background: "rgba(63,110,82,.16)", color: "var(--pine-soft)" }}
                          >
                            <Check className="w-3.5 h-3.5" /> aprovar
                          </button>
                        )}
                        {p.status !== "negado" && !p.admin && (
                          <button
                            onClick={() => decidir(p.user_id, "negado")}
                            className="flex items-center gap-1.5 fs-12 px-3 py-2 rounded-lg"
                            style={{ background: "rgba(160,74,56,.14)", color: "var(--brick-soft)" }}
                          >
                            <X className="w-3.5 h-3.5" /> negar
                          </button>
                        )}
                        {p.status !== "pendente" && !p.admin && (
                          <button
                            onClick={() => decidir(p.user_id, "pendente")}
                            className="flex items-center gap-1.5 fs-12 px-3 py-2 rounded-lg"
                            style={{ background: "var(--ink-3)", color: "var(--muted-onink)" }}
                            title="Volta essa conta para pendente"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {!p.admin && (
                          <button
                            onClick={() => excluir(p.user_id)}
                            title="Apaga a conta e todos os dados dela, sem volta"
                            className="flex items-center gap-1.5 fs-11 f-mono px-2.5 py-2 rounded-lg"
                            style={{
                              background: confirmandoExclusao === p.user_id ? "var(--brick)" : "transparent",
                              border: "1px solid var(--brick)",
                              color: confirmandoExclusao === p.user_id ? "var(--paper)" : "var(--brick-soft)",
                            }}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            {confirmandoExclusao === p.user_id ? "confirmar" : ""}
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
