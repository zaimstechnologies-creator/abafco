import { MessageCircle } from "lucide-react";

/** Floating WhatsApp link (KSA only — the only region with a confirmed WhatsApp number). */
export function WhatsAppButton({ number, label }: { number: string; label: string }) {
  return (
    <a
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 end-5 z-40 grid size-14 place-items-center rounded-full bg-[#1f7a4d] text-white shadow-lg shadow-night/30 transition-transform duration-300 hover:scale-105"
    >
      <MessageCircle aria-hidden className="size-6" />
      <span className="sr-only">{label}</span>
    </a>
  );
}
