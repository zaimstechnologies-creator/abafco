import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/meta";
import { getKsa, getShared } from "@/content";
import { Cta, Section } from "@/components/site/blocks";
import { KsClientWall, KsClientsHero } from "@/components/ksa/blocks";
import { Motion } from "@/components/site/Motion";

export async function generateMetadata({ params }: PageProps<"/[lang]/ksa/clients">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const c = getKsa(lang);
  return pageMeta(lang, c.meta.clients, "/ksa/clients");
}

export default async function KsaClients({ params }: PageProps<"/[lang]/ksa/clients">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = getKsa(lang);
  const t = getShared(lang);
  const clients = c.projects.clients;

  return (
    <>
      <KsClientsHero over={clients.over} title={clients.title} lead={clients.body} sectors={c.about.how.sectors} />

      <Section tone="surface">
        <KsClientWall names={clients.names} />
      </Section>

      <Cta intro={c.quote} contact={c.contact} t={t} />
      <Motion />
    </>
  );
}
