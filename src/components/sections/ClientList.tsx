import type { IraqContent } from "@/content/types";
import { SectionHead } from "@/components/sections/SectionHead";
import { Reveal } from "@/components/motion/Reveal";

/** Client references as plain names (no logos), then the "Why ABAFCO" points (Iraq). */
export function ClientList({ clients, pendingLabel }: { clients: IraqContent["clients"]; pendingLabel: string }) {
  return (
    <div>
      <SectionHead intro={clients.intro} pendingLabel={pendingLabel} tone="dark" className="mb-14" />
      <Reveal className="grid grid-cols-2 gap-px bg-paper/15 sm:grid-cols-3 lg:grid-cols-6" stagger={0.03}>
        {clients.names.map((n) => (
          <p key={n} data-reveal className="flex min-h-24 items-center bg-night px-4 py-6 text-lg font-medium text-paper/85">
            {/* Latin names keep their own word order on Arabic pages ("77 Group") */}
            <span dir="ltr">{n}</span>
          </p>
        ))}
      </Reveal>
      <p className="label mt-20 text-paper/50">{clients.whyLabel}</p>
      <Reveal className="mt-6 grid gap-px bg-paper/15 sm:grid-cols-2 lg:grid-cols-5" stagger={0.06}>
        {clients.why.map((w, i) => (
          <div key={w} data-reveal className="bg-night py-8 lg:px-6 lg:first:ps-0">
            <span className="label text-gold">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-4 text-xl">{w}</p>
          </div>
        ))}
      </Reveal>
    </div>
  );
}
