import Link from "next/link";
import { DICTIONARIES, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const dict = DICTIONARIES[locale];

  return (
    <footer className="site-footer mt-16 border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 sm:justify-start">
          <Link href={`/${locale}`} className="inline-flex items-baseline gap-0.5">
            <span className="brand-main text-lg font-bold tracking-tight text-zinc-900">
              pattaya
            </span>
            <span className="brand-accent text-lg font-bold tracking-tight text-[#d94e34]">
              25
            </span>
          </Link>
          <span className="hidden text-zinc-300 sm:inline">·</span>
          <p className="footer-muted text-xs text-zinc-500">
            {dict.footer.tagline}
          </p>
        </div>

        <div className="footer-links flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <Link href={`/${locale}/about`} className="hover:text-zinc-700">
            About
          </Link>
          <Link href={`/${locale}/privacy`} className="hover:text-zinc-700">
            Privacy
          </Link>
          <Link href={`/${locale}/terms`} className="hover:text-zinc-700">
            Terms
          </Link>
          <span>© {new Date().getFullYear()} pattaya25.</span>
        </div>
      </div>
    </footer>
  );
}
