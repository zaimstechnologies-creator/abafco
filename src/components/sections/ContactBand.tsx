import type { Contact, Intro, Shared } from "@/content/types";
import { isPending } from "@/content/types";
import { LinkButton } from "@/components/ui/LinkButton";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "./SectionHead";

/** Closing call to action: quote form, WhatsApp, email and phone — whichever the region has confirmed. */
export function ContactBand({
  intro,
  contact,
  t,
  compactTop = false,
}: {
  intro: Intro;
  contact: Contact;
  t: Shared;
  compactTop?: boolean;
}) {
  const phone = contact.phones.find((p): p is string => !isPending(p));
  return (
    <section className="relative overflow-hidden bg-navy text-paper">
      <div aria-hidden className="absolute -end-40 -top-40 size-[36rem] rounded-full border border-gold/20" />
      <div aria-hidden className="absolute -end-20 -top-20 size-[28rem] rounded-full border border-gold/10" />
      <div className={`container-site relative ${compactTop ? "pt-12 pb-24 sm:pt-16 sm:pb-32" : "py-24 sm:py-32"}`}>
        <SectionHead intro={intro} pendingLabel={t.pendingLabel} tone="dark" />
        <Reveal className="mt-10 flex flex-wrap gap-3">
          {contact.quoteForm && (
            <span data-reveal>
              <LinkButton href={contact.quoteForm}>{t.requestQuote}</LinkButton>
            </span>
          )}
          {contact.whatsapp && (
            <span data-reveal>
              <LinkButton href={`https://wa.me/${contact.whatsapp}`} variant="ghost-light">
                {t.whatsapp}
              </LinkButton>
            </span>
          )}
          {!isPending(contact.email) && (
            <span data-reveal>
              <LinkButton href={`mailto:${contact.email}`} variant={contact.quoteForm ? "ghost-light" : "gold"}>
                {contact.email}
              </LinkButton>
            </span>
          )}
          {phone && (
            <span data-reveal>
              <LinkButton href={`tel:${phone.replace(/\s/g, "")}`} variant="ghost-light">
                <span dir="ltr">{phone}</span>
              </LinkButton>
            </span>
          )}
        </Reveal>
      </div>
    </section>
  );
}
