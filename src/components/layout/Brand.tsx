import Image from "next/image";
import Link from "next/link";
import { images } from "@/components/assets/images";

/** The official ABAFCO logo on a light tile (its navy and grey need a light ground), plus the region label. */
export function Brand({ href, sub, className = "" }: { href: string; sub?: string; className?: string }) {
  return (
    <Link href={href} className={`flex min-h-11 items-center gap-3 ${className}`}>
      <span className="block rounded-sm bg-paper px-2 py-1">
        <Image src={images.brand.abafcoLogo} alt="ABAFCO" className="h-12 w-auto" sizes="80px" priority />
      </span>
      {sub && <span className="label !text-[0.625rem] opacity-70">{sub}</span>}
    </Link>
  );
}
