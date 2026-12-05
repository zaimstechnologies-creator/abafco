import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "gold" | "light" | "dark" | "ghost-light" | "ghost-dark";

const styles: Record<Variant, string> = {
  gold: "bg-gold text-night hover:bg-gold-soft",
  light: "bg-paper text-night hover:bg-white",
  dark: "bg-night text-paper hover:bg-navy",
  "ghost-light": "border border-paper/30 text-paper hover:border-gold hover:text-gold",
  "ghost-dark": "border border-ink/25 text-ink hover:border-navy hover:text-navy",
};

/** Button-styled link. External links (http, mailto, tel) open as plain anchors. */
export function LinkButton({
  href,
  children,
  variant = "gold",
  icon = true,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  icon?: boolean;
  className?: string;
}) {
  const cls = `group inline-flex min-h-12 items-center gap-3 rounded-full px-6 text-sm font-medium transition-colors duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-300 ease-out-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
        />
      )}
    </>
  );
  if (/^(https?:|mailto:|tel:)/.test(href)) {
    const external = href.startsWith("http");
    return (
      <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
