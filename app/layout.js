import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const TITULO = "Redação Coringa — Sistema de memorização para o ENEM";
const DESCRICAO =
  "Decore uma estrutura de redação flexível para o ENEM com repetição espaçada, banco de repertório e correção por IA.";

export const metadata = {
  metadataBase: new URL("https://reda-o-coringa-eight.vercel.app"),
  title: TITULO,
  description: DESCRICAO,
  openGraph: {
    title: TITULO,
    description: DESCRICAO,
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

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="rc-root">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
