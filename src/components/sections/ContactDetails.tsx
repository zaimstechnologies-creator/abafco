import { FileText, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import type { Contact, Shared } from "@/content/types";
import { isPending } from "@/content/types";
import { Txt } from "@/components/ui/Txt";
import { Reveal } from "@/components/motion/Reveal";

/** Contact channels as cards. No backend form: WhatsApp, email, phone and the existing Google Form. */
export function ContactDetails({ contact, t }: { contact: Contact; t: Shared }) {
  const cards: { icon: React.ReactNode; label: string; value: React.ReactNode; href?: string; ltr?: boolean }[] = [];

  if (contact.quoteForm)
    cards.push({ icon: <FileText aria-hidden />, label: t.requestQuote, value: "Google Form", href: contact.quoteForm });
  if (contact.whatsapp)
    cards.push({ icon: <MessageCircle aria-hidden />, label: t.whatsapp, value: `+${contact.whatsapp}`, href: `https://wa.me/${contact.whatsapp}`, ltr: true });
  cards.push({
    icon: <Mail aria-hidden />,
    label: t.email,
    value: <Txt value={contact.email} pendingLabel={t.pendingLabel} />,
    href: isPending(contact.email) ? undefined : `mailto:${contact.email}`,
  });
  contact.phones.forEach((p) =>
    cards.push({
      icon: <Phone aria-hidden />,
      label: t.phone,
      value: <Txt value={p} pendingLabel={t.pendingLabel} />,
      href: isPending(p) ? undefined : `tel:${p.replace(/\s/g, "")}`,
      ltr: !isPending(p),
    }),
  );
  cards.push({ icon: <MapPin aria-hidden />, label: t.location, value: <Txt value={contact.location} pendingLabel={t.pendingLabel} /> });

  return (
    <Reveal className="grid gap-px bg-ink/15 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
      {cards.map((c, i) => {
        const inner = (
          <>
            <span className="grid size-11 place-items-center rounded-full bg-navy text-paper [&>svg]:size-5">{c.icon}</span>
            <span className="label mt-8 block text-ink/50">{c.label}</span>
            <span className="mt-2 block text-xl break-words" dir={c.ltr ? "ltr" : undefined}>
              {c.value}
            </span>
          </>
        );
        const cls = "block h-full bg-sand p-8 transition-colors";
        return (
          <div key={i} data-reveal>
            {c.href ? (
              <a
                href={c.href}
                className={`${cls} hover:bg-paper`}
                {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </div>
        );
      })}
    </Reveal>
  );
}
