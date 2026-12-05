"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/types";
import { isPending } from "@/content/types";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Numbered service list. On desktop a sticky frame beside the list crossfades
 * to the hovered or focused service's image.
 */
export function ServiceIndex({
  items,
  href,
  illustrative,
  pendingLabel,
  tone = "light",
}: {
  items: Service[];
  /** Base URL of the services page; each row links to #id */
  href: string;
  illustrative: string;
  pendingLabel: string;
  tone?: "light" | "dark";
}) {
  const [active, setActive] = useState(0);
  const withImages = items.filter((s) => s.image);
  const line = tone === "dark" ? "border-paper/15" : "border-ink/15";
  const muted = tone === "dark" ? "text-paper/60" : "text-ink/60";

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <Reveal className="lg:col-span-7" stagger={0.06}>
        <ol className={`border-t ${line}`}>
          {items.map((s, i) => (
            <li key={s.id} data-reveal className={`border-b ${line}`}>
              <Link
                href={`${href}#${s.id}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group grid grid-cols-[3rem_1fr_auto] items-start gap-4 py-7 sm:grid-cols-[4rem_1fr_auto]"
              >
                <span className={`label pt-2 ${active === i ? "text-gold" : muted}`}>{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="display block text-2xl transition-colors group-hover:text-gold sm:text-3xl">{s.title}</span>
                  <span className={`mt-2 block max-w-xl text-sm ${muted}`}>
                    {isPending(s.summary) ? `${pendingLabel}: ${s.summary.hint}` : s.summary}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="mt-2 size-5 opacity-40 transition-all duration-300 group-hover:opacity-100 rtl:-scale-x-100"
                />
              </Link>
            </li>
          ))}
        </ol>
      </Reveal>

      {withImages.length > 0 && (
        <div className="hidden lg:col-span-5 lg:block">
          <div className="sticky top-28">
            <div className="relative aspect-[4/5] overflow-hidden bg-night-2">
              {items.map(
                (s, i) =>
                  s.image && (
                    <Image
                      key={s.id}
                      src={s.image.src}
                      alt={i === active ? s.image.alt : ""}
                      fill
                      sizes="(min-width: 1024px) 40vw, 0px"
                      className={`object-cover transition-[opacity,scale] duration-700 ease-out-soft ${
                        i === active ? "scale-100 opacity-100" : "scale-105 opacity-0"
                      }`}
                    />
                  ),
              )}
              <span className="label absolute bottom-3 start-3 rounded-sm bg-night/60 px-2 py-1 !text-[0.625rem] text-paper/80">
                {illustrative}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
