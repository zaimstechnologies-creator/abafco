import Link from "next/link";

/** Bilingual, because not-found pages do not receive route params. */
export default function NotFound() {
  return (
    <main id="main" className="grid min-h-[100svh] place-items-center bg-night px-5 text-paper">
      <div className="text-center">
        <p className="label text-gold">404</p>
        <h1 className="display mt-4 text-5xl">Page not found</h1>
        <p className="display mt-2 text-3xl text-paper/70" lang="ar" dir="rtl">
          الصفحة غير موجودة
        </p>
        <div className="mt-10 flex justify-center gap-3">
          <Link href="/en" className="inline-flex min-h-12 items-center rounded-full bg-gold px-6 text-sm font-medium text-night">
            ABAFCO — English
          </Link>
          <Link href="/ar" lang="ar" className="inline-flex min-h-12 items-center rounded-full border border-paper/30 px-6 text-sm">
            أبافكو — العربية
          </Link>
        </div>
      </div>
    </main>
  );
}
