"use client";

import { useRouter } from "next/navigation";
import { AlertCircle, LogOut } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import JokerMark from "@/components/JokerMark";

export default function ExpiradoPage() {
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
            style={{ background: "rgba(160,74,56,.14)" }}
          >
            <AlertCircle className="w-7 h-7" style={{ color: "var(--brick)" }} />
          </div>
          <h1 className="f-display text-2xl mt-5" style={{ color: "var(--ink)" }}>
            Seu período de teste acabou
          </h1>
          <p className="fs-13-5 mt-3 leading-relaxed" style={{ color: "var(--muted-onpaper)" }}>
            O acesso temporário à sua conta expirou. Fale pelo WhatsApp (botão
            no canto da tela) para renovar o acesso.
          </p>

          <div className="flex justify-center mt-7">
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
