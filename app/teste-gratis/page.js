import TesteGratisLanding from "@/components/TesteGratisLanding";

const TITULO = "Redação Coringa — Teste grátis de 24 horas";
const DESCRICAO =
  "Teste grátis por 24 horas: estrutura fixa, banco de repertório, flashcards com repetição espaçada e simulado com correção por IA. Sem cartão, sem compromisso — R$9,90 por mês só se você quiser continuar depois.";

export const metadata = {
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    title: TITULO,
    description:
      "Decore uma vez. Escreva em qualquer tema. Teste grátis por 24 horas, sem cartão — R$9,90 por mês só se quiser continuar depois.",
    siteName: "Redação Coringa",
    locale: "pt_BR",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: TITULO }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITULO,
    description: DESCRICAO,
    images: ["/og-image.png"],
  },
};

export default function TesteGratisPage() {
  return <TesteGratisLanding />;
}
