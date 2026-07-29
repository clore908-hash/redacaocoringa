"use client";

import { useRouter } from "next/navigation";
import { Clock, LogOut, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import JokerMark from "@/components/JokerMark";

export default function AguardandoPage() {
  const router = useRouter();
  const supabase = createClient();

  const sair = async () => {
    await supabase.auth.signOut();
    router.replace("/login");
  };

  return (
    <div className="rc-root min-h-screen flex items-center justify-center px-5 bg-ink">
      <div className="w-full max-w-md text-center">
        <div className="flex flex-col items-center gap-3 mb-8">
          <JokerMark className="w-10 h-11" style={{ color: "var(--gold)" }} />
          <div className="f-display text-2xl" style={{ color: "var(--paper)" }}>
            Redação Coringa
          </div>
        </div>

        <div className="rounded-3xl p-8 bg-paper paper-grain" style={{ border: "1px solid var(--paper-3)", boxShadow: "var(--shadow-lg)" }}>
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto"
            style={{ background: "rgba(200,154,68,.16)" }}
          >
            <Clock className="w-7 h-7" style={{ color: "var(--gold)" }} />
          </div>
          <h1 className="f-display text-2xl mt-5" style={{ color: "var(--ink)" }}>
            Sua conta está aguardando aprovação
          </h1>
          <p className="fs-13-5 mt-3 leading-relaxed" style={{ color: "var(--muted-onpaper)" }}>
            Sua solicitação de acesso foi recebida. Assim que for aprovada, é
            só recarregar esta página — não precisa criar outra conta nem
            confirmar nada por e-mail.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mt-7 justify-center">
            <button
              onClick={() => router.refresh()}
              className="f-body inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm"
              style={{ background: "var(--gold)", color: "var(--ink)" }}
            >
              <RefreshCw className="w-4 h-4" /> Verificar de novo
            </button>
            <button
              onClick={sair}
              className="f-body inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border"
              style={{ borderColor: "var(--ink-text)", color: "var(--ink-text)" }}
            >
              <LogOut className="w-4 h-4" /> Sair
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
