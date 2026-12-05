import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cog, Phone } from "lucide-react";
import abafcoLogo from "../assets/images/ABAFCO Logo.png";
import iraqFlag from "../assets/images/flags/iraq.png";
import saudiFlag from "../assets/images/flags/saudi.png";
import uaeFlag from "../assets/images/flags/uae.png";

type CountryFlagCode = "sa" | "iq" | "ae";

function CountryFlag({ code }: { code: CountryFlagCode }) {
  const countryNames = {
    sa: "Saudi Arabia",
    iq: "Iraq",
    ae: "the United Arab Emirates",
  };

  return (
    <span
      role="img"
      aria-label={`Flag of ${countryNames[code]}`}
      className="flex h-9 w-14 shrink-0 overflow-hidden rounded border border-outline-variant shadow-sm md:h-16 md:w-24"
    >
      {code === "sa" && (
        <Image
          src={saudiFlag}
          alt=""
          className="h-full w-full object-contain"
        />
      )}
      {code === "iq" && (
        <Image
          src={iraqFlag}
          alt=""
          className="h-full w-full object-contain"
        />
      )}
      {code === "ae" && (
        <Image
          src={uaeFlag}
          alt=""
          className="h-full w-full object-contain"
        />
      )}
    </span>
  );
}

export default function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="flex items-center justify-between gap-3 bg-surface px-5 py-3 md:hidden">
        <div className="flex min-w-0 items-center gap-2">
          <span className="block h-10 w-12 shrink-0 rounded-lg bg-white">
            <Image
              src={abafcoLogo}
              alt="ABAFCO"
              width={1448}
              height={1086}
              priority
              className="h-full w-full object-contain"
            />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="font-headline text-label-lg leading-5 text-on-surface">
              ABAFCO
            </span>
            <span className="font-body text-micro text-on-surface-variant">
              Aswar Bawabat Alfiha Co.
            </span>
          </div>
        </div>
        <a
          href="tel:+966535109403"
          aria-label="Call ABAFCO at +966 53 510 9403"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-primary px-3 py-2 font-label text-label-sm text-on-primary"
        >
          <Phone size={16} strokeWidth={2} aria-hidden="true" />
          Call
        </a>
      </header>
      <div className="grid flex-1 grid-cols-1 md:grid-cols-12">
      <aside
        className="hidden min-h-svh flex-col justify-between gap-8 bg-inverse-surface p-6 text-inverse-on-surface sm:p-7.5 md:col-span-5 md:flex md:min-h-0 md:gap-0 md:px-4 md:pb-0 md:pt-6 lg:px-10"
        style={{
          backgroundColor: "#001d35",
          backgroundImage:
            "linear-gradient(rgba(26, 82, 118, 0.24) 1px, transparent 1px), linear-gradient(90deg, rgba(26, 82, 118, 0.24) 1px, transparent 1px)",
          backgroundSize: "30px 30px",
        }}
      >
        <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:flex-nowrap md:gap-x-2 md:min-h-15 lg:gap-x-4">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="block h-12 w-16 shrink-0 rounded-2xl bg-white lg:h-15 lg:w-20">
              <Image
                src={abafcoLogo}
                alt="ABAFCO"
                width={1448}
                height={1086}
                priority
                className="h-full w-full object-contain"
              />
            </span>
            <div className="flex flex-col">
              <span className="font-headline text-title-md leading-5 text-white">
                ABAFCO
              </span>
              <span className="font-body text-micro text-primary-container sm:text-label-sm">
                Aswar Bawabat Alfiha Co.
              </span>
            </div>
          </div>
          <span className="shrink-0 whitespace-nowrap rounded-full border border-secondary px-2.5 py-1 font-mono text-micro font-medium tracking-label text-secondary">
            EST. GCC
          </span>
        </header>

        <div className="anim-fade-up flex flex-col gap-3 md:flex-1 md:justify-center">
          <div
            className="anim-gold-line h-1 w-14 rounded-full bg-secondary"
            aria-hidden="true"
          />
          <h1 className="w-full text-balance font-display text-display-md-mobile text-white md:text-display-lg-mobile lg:text-display-md">
            Industrial Supply, Manpower &amp; Marine Systems
          </h1>
          <p className="w-full text-pretty font-body text-body-sm text-primary-container lg:text-body-md">
            Certified EPC procurement, oilfield workforce mobilization, and
            port radar upgrades across Saudi Arabia, Iraq, and the UAE.
          </p>
          <div className="mt-0.5 overflow-hidden rounded-lg border border-white/10 bg-primary shadow-lg shadow-black/15">
            <div
              className="relative min-h-30 max-h-56 w-full overflow-hidden"
              style={{ aspectRatio: "4.5 / 1" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=85"
                alt="Cargo ship and cranes at an industrial port"
                fill
                sizes="(max-width: 1023px) 100vw, 42vw"
                unoptimized
                className="object-cover transition-transform duration-surface-enter ease-surface-enter hover:scale-105"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2.5">
              <div className="flex min-w-0 flex-col">
                <span className="wrap-break-word font-headline text-label-sm text-white">
                  Al Khobar &amp; Jubail Hub
                </span>
                <span className="wrap-break-word font-body text-micro text-primary-container">
                  Steel piping, EPC manpower &amp; marine radar
                </span>
              </div>
              <Cog
                size={16}
                strokeWidth={2}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

      </aside>

      <main className="flex min-h-0 flex-col justify-between gap-0 bg-surface px-5 py-4 sm:px-6 sm:py-5 md:col-span-7 md:min-h-0 md:gap-0 md:px-6 md:pb-0 md:pt-6 lg:px-10">
        <header className="hidden flex-wrap items-center justify-end gap-x-6 gap-y-3 md:flex md:min-h-15">
          <a
            href="tel:+966535109403"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap font-mono text-mono-md tabular-nums text-on-surface-variant"
          >
            <Phone
              size={16}
              strokeWidth={2}
              className="text-primary"
              aria-hidden="true"
            />
            +966 53 510 9403
          </a>
          <a
            href="mailto:info@abaf.co"
            className="shrink-0 whitespace-nowrap font-label text-label-lg text-primary hover:underline"
          >
            info@abaf.co
          </a>
          <Link
            href="#arabic"
            className="shrink-0 whitespace-nowrap rounded border border-outline-variant px-3 py-1 font-label text-label-sm text-on-surface hover:border-primary"
          >
            العربية
          </Link>
        </header>

        <section className="mx-auto flex w-full max-w-xl flex-1 flex-col justify-center gap-4 sm:gap-5">
          <div className="anim-fade-up flex flex-col gap-1.5">
            <h2 className="font-headline text-headline-lg-mobile text-on-surface lg:text-headline-lg">
              Select Your Region
            </h2>
            <p className="font-body text-body-sm text-on-surface-variant lg:text-body-md">
              Choose your operating country to enter the regional portal.
            </p>
          </div>

          <div className="flex flex-col gap-3.5">
            <Link
              href="#ksa-portal"
              className="anim-fade-up anim-delay-1 group flex items-center justify-between gap-3 rounded-md border border-outline-variant bg-surface p-3 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-4 sm:p-4 lg:p-5"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <CountryFlag code="sa" />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="wrap-break-word font-headline text-label-lg text-on-surface group-hover:text-primary md:text-title-md">
                      <span className="md:hidden">Saudi Arabia</span>
                      <span className="hidden md:inline">
                        Kingdom of Saudi Arabia
                      </span>
                    </h3>
                    <span className="rounded-full bg-secondary-container px-2 py-0.5 font-label text-label-sm text-on-secondary-container">
                      HQ
                    </span>
                  </div>
                  <p className="wrap-break-word font-body text-label-sm text-on-surface-variant md:text-body-sm lg:text-body-md">
                    Al Khobar, Jubail &amp; Eastern Province
                  </p>
                </div>
              </div>
              <ArrowRight
                size={20}
                strokeWidth={2}
                className="shrink-0 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#iraq-portal"
              className="anim-fade-up anim-delay-2 group flex items-center justify-between gap-3 rounded-md border border-outline-variant bg-surface p-3 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-4 sm:p-4 lg:p-5"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <CountryFlag code="iq" />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <h3 className="wrap-break-word font-headline text-label-lg text-on-surface group-hover:text-primary md:text-title-md">
                    Republic of Iraq
                  </h3>
                  <p className="wrap-break-word font-body text-label-sm text-on-surface-variant md:text-body-sm lg:text-body-md">
                    Basra &amp; Southern Oilfields
                  </p>
                </div>
              </div>
              <ArrowRight
                size={20}
                strokeWidth={2}
                className="shrink-0 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="#uae-portal"
              className="anim-fade-up anim-delay-3 group flex items-center justify-between gap-3 rounded-md border border-outline-variant bg-surface p-3 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:border-primary hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary sm:gap-4 sm:p-4 lg:p-5"
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <CountryFlag code="ae" />
                <div className="flex min-w-0 flex-col gap-0.5">
                  <h3 className="wrap-break-word font-headline text-label-lg text-on-surface group-hover:text-primary md:text-title-md">
                    United Arab Emirates
                  </h3>
                  <p className="wrap-break-word font-body text-label-sm text-on-surface-variant md:text-body-sm lg:text-body-md">
                    Abu Dhabi &amp; Dubai Operations
                  </p>
                </div>
              </div>
              <ArrowRight
                size={20}
                strokeWidth={2}
                className="shrink-0 text-primary transition-transform duration-state-change ease-state-change group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>

      </main>
      </div>

      <footer className="grid grid-cols-1 border-t border-secondary sm:grid-cols-2 md:grid-cols-12">
        <div className="flex items-center justify-between gap-3 px-5 py-3 sm:col-span-2 md:hidden">
          <a
            href="tel:+966535109403"
            className="whitespace-nowrap font-mono text-micro tabular-nums text-on-surface"
          >
            +966 53 510 9403
          </a>
          <a
            href="mailto:info@abaf.co"
            className="whitespace-nowrap font-label text-label-sm text-primary"
          >
            info@abaf.co
          </a>
        </div>
        <div
          className="hidden grid-cols-3 gap-3 bg-inverse-surface p-6 text-inverse-on-surface sm:col-span-2 md:col-span-5 md:grid md:px-10 md:py-3"
          style={{
            backgroundColor: "#001d35",
            backgroundImage:
              "linear-gradient(rgba(26, 82, 118, 0.24) 1px, transparent 1px), linear-gradient(90deg, rgba(26, 82, 118, 0.24) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
          }}
        >
          <div className="flex flex-col gap-0.5">
            <span className="font-headline text-label-sm text-secondary">
              3 Hubs
            </span>
            <span className="font-body text-micro text-primary-container">
              KSA · IRQ · UAE
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-headline text-label-sm text-secondary">
              EPC Ready
            </span>
            <span className="font-body text-micro text-primary-container">
              ISO &amp; ADNOC
            </span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="font-headline text-label-sm text-secondary">
              24h RFQ
            </span>
            <span className="font-body text-micro text-primary-container">
              Direct Desk
            </span>
          </div>
        </div>
        <div className="hidden flex-col justify-center gap-2 bg-surface px-6 py-4 text-on-surface-variant sm:col-span-2 sm:flex-row sm:items-center sm:justify-between md:col-span-7 md:flex md:px-10 md:py-3">
          <p className="font-body text-label-sm">
            © 2026 ABAFCO Aswar Bawabat Alfiha Co.
          </p>
          <span className="font-body text-label-sm">
            Eastern Province, Saudi Arabia
          </span>
        </div>
      </footer>
    </div>
  );
}
