"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Mail, Lock, ArrowRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import JokerMark from "./JokerMark";

export default function LoginForm() {
  const router = useRouter();
  const supabase = createClient();

  const [modo, setModo] = useState("entrar"); // "entrar" | "criar"
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErro(null);
    setCarregando(true);
    try {
      if (modo === "entrar") {
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({ email, password: senha });
        if (error) throw error;
      }
      // Login e cadastro caem no mesmo lugar: o proxy.js decide se a conta
      // já está aprovada (vai pro app) ou ainda pendente (vai pra /aguardando).
      router.replace("/");
      router.refresh();
    } catch (err) {
      setErro(traduzirErro(err?.message));
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="rc-root min-h-screen flex items-center justify-center px-5 bg-ink">
      <style>{`.login-card input::placeholder{ color: var(--muted-onpaper); }`}</style>
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center gap-3 mb-8">
          <JokerMark className="w-10 h-11" style={{ color: "var(--gold)" }} />
          <div className="text-center">
            <div className="f-display text-2xl" style={{ color: "var(--paper)" }}>
              Redação Coringa
            </div>
            <div className="f-mono fs-11 tr-15 uppercase mt-1" style={{ color: "var(--muted-onink)" }}>
              Sistema de memorização
            </div>
          </div>
        </div>

        <div className="login-card rounded-3xl p-7 sm:p-8 bg-paper paper-grain" style={{ border: "1px solid var(--paper-3)", boxShadow: "var(--shadow-lg)" }}>
          <div className="flex gap-1 p-1 rounded-xl mb-6" style={{ background: "var(--paper-2)" }}>
            <button
              onClick={() => { setModo("entrar"); setErro(null); }}
              className="flex-1 f-body text-sm font-medium py-2.5 rounded-lg transition-colors"
              style={{ background: modo === "entrar" ? "var(--ink)" : "transparent", color: modo === "entrar" ? "var(--paper)" : "var(--muted-onpaper)" }}
            >
              Entrar
            </button>
            <button
              onClick={() => { setModo("criar"); setErro(null); }}
              className="flex-1 f-body text-sm font-medium py-2.5 rounded-lg transition-colors"
              style={{ background: modo === "criar" ? "var(--ink)" : "transparent", color: modo === "criar" ? "var(--paper)" : "var(--muted-onpaper)" }}
            >
              Solicitar acesso
            </button>
          </div>

          {modo === "criar" && (
            <p className="fs-12-5 leading-relaxed mb-5" style={{ color: "var(--muted-onpaper)" }}>
              Crie seu e-mail e senha abaixo. Sua conta fica pendente até ser
              aprovada manualmente — nenhuma confirmação por e-mail é
              necessária.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="f-mono fs-11 uppercase tracking-wide mb-1.5 block" style={{ color: "var(--muted-onpaper)" }}>
                E-mail
              </label>
              <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-3" style={{ background: "var(--paper-2)", border: "1px solid var(--paper-3)" }}>
                <Mail className="w-4 h-4 flex-shrink-0" style={{ color: "var(--muted-onpaper)" }} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="voce@email.com"
                  className="w-full bg-transparent outline-none fs-14 f-body"
                  style={{ color: "var(--ink-text)" }}
                />
              </div>
            </div>

            <div>
              <label className="f-mono fs-11 uppercase tracking-wide mb-1.5 block" style={{ color: "var(--muted-onpaper)" }}>
                Senha
              </label>
              <div className="flex items-center gap-2.5 rounded-xl px-3.5 py-3" style={{ background: "var(--paper-2)", border: "1px solid var(--paper-3)" }}>
                <Lock className="w-4 h-4 flex-shrink-0" style={{ color: "var(--muted-onpaper)" }} />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={senha}
                  onChange={(e) => setSenha(e.target.value)}
                  placeholder="mínimo 6 caracteres"
                  className="w-full bg-transparent outline-none fs-14 f-body"
                  style={{ color: "var(--ink-text)" }}
                />
              </div>
            </div>

            {erro && (
              <p className="fs-12-5 leading-relaxed" style={{ color: "var(--brick)" }}>
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="w-full f-body inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-60"
              style={{ background: "var(--gold)", color: "var(--ink)" }}
            >
              {carregando ? (
                <Loader2 className="w-4 h-4 rc-spin" />
              ) : (
                <>
                  {modo === "entrar" ? "Entrar" : "Solicitar acesso"}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="text-center fs-11-5 mt-6" style={{ color: "var(--muted-onink)" }}>
          O acesso é liberado manualmente. Depois de solicitar, aguarde a aprovação.
        </p>
      </div>
    </div>
  );
}

function traduzirErro(msg) {
  if (!msg) return "Não foi possível concluir. Tente novamente.";
  if (msg.includes("Invalid login credentials")) return "E-mail ou senha incorretos.";
  if (msg.includes("User already registered")) return "Já existe uma conta com esse e-mail. Tente entrar.";
  if (msg.includes("Password should be at least")) return "A senha precisa ter pelo menos 6 caracteres.";
  if (msg.includes("Unable to validate email address")) return "E-mail inválido.";
  return msg;
}
