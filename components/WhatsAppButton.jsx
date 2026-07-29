"use client";

const NUMERO_WHATSAPP = "558296137186"; // +55 82 9613-7186
const MENSAGEM = "Olá! Tenho interesse em ter acesso ao Redação Coringa.";

export default function WhatsAppButton() {
  const href = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(MENSAGEM)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      title="Falar no WhatsApp"
      className="fixed z-40 flex items-center justify-center rounded-full whatsapp-fab"
      style={{
        width: 58,
        height: 58,
        background: "#25D366",
        boxShadow: "0 10px 26px -6px rgba(37,211,102,.55)",
      }}
    >
      <svg viewBox="0 0 32 32" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16.02 4C9.4 4 4.03 9.36 4.03 15.98c0 2.11.55 4.09 1.52 5.81L4 28l6.4-1.5a11.96 11.96 0 0 0 5.62 1.41h.01c6.62 0 11.99-5.36 11.99-11.98C28.02 9.32 22.65 4 16.02 4Zm0 21.9h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.79.89.9-3.67-.24-.38a9.9 9.9 0 0 1-1.53-5.27C5.94 10.46 10.42 6 16.02 6c2.68 0 5.2 1.05 7.09 2.94a9.9 9.9 0 0 1 2.91 7.04c0 5.55-4.48 9.92-9.99 9.92Z"
          fill="#FFFFFF"
        />
        <path
          d="M12.5 10.6c-.24-.53-.5-.54-.73-.55h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.1-1.14 2.7 0 1.58 1.16 3.1 1.32 3.32.16.21 2.24 3.57 5.53 4.87 2.74 1.08 3.3.86 3.89.81.6-.05 1.9-.77 2.17-1.52.27-.75.27-1.39.19-1.52-.08-.13-.3-.21-.62-.37-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.73.16-.22.32-.83 1.04-1.02 1.25-.19.21-.37.24-.7.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.6-1.9-1.78-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.7-1.77-.98-2.4Z"
          fill="#25D366"
        />
      </svg>
    </a>
  );
}
