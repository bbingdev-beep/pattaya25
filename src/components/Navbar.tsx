"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DICTIONARIES, LOCALES, LOCALE_META, type Locale } from "@/lib/i18n";

export function Navbar({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const dict = DICTIONARIES[locale];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const switchLocalePath = (targetLocale: Locale) => {
    if (!pathname) return `/${targetLocale}`;
    const segments = pathname.split("/");
    if (segments.length > 1) {
      segments[1] = targetLocale;
      return segments.join("/") || `/${targetLocale}`;
    }
    return `/${targetLocale}`;
  };

  const navItems = [
    { href: `/${locale}`, label: dict.nav.magazine },
    { href: `/${locale}/places`, label: dict.nav.places },
    {
      href: `/${locale}/magazine/after-midnight-pattaya-neon-route`,
      label: dict.nav.tonight,
    },
    { href: `/${locale}/partner`, label: dict.nav.partner },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-[#faf9f6]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Editorial Brand Wordmark */}
        <Link href={`/${locale}`} className="flex items-baseline gap-0.5">
          <span className="text-2xl font-bold tracking-tight text-zinc-900">
            pattaya
          </span>
          <span className="text-2xl font-bold tracking-tight text-[#d94e34]">
            25
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-zinc-900 underline decoration-[#d94e34] decoration-2 underline-offset-8"
                    : "text-zinc-600 hover:text-zinc-900"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls: Globe Language Dropdown + CTA */}
        <div className="flex items-center gap-2.5">
          {/* Compact Globe + Current Language Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((prev) => !prev)}
              aria-expanded={langOpen}
              aria-haspopup="listbox"
              className={`inline-flex items-center gap-1.5 rounded-full border bg-white px-3.5 py-1.5 text-xs font-bold transition ${
                langOpen
                  ? "border-[#d94e34] text-[#d94e34]"
                  : "border-zinc-300 text-zinc-800 hover:border-zinc-900"
              }`}
            >
              <Globe className="h-4 w-4" />
              <span>{LOCALE_META[locale].short}</span>
            </button>

            {langOpen && (
              <div
                role="listbox"
                className="absolute right-0 mt-2 w-40 overflow-hidden rounded-2xl border border-zinc-200/80 bg-white py-2 shadow-xl"
              >
                {LOCALES.map((loc) => {
                  const isActive = loc === locale;
                  return (
                    <Link
                      key={loc}
                      href={switchLocalePath(loc)}
                      onClick={() => setLangOpen(false)}
                      className={`block px-5 py-2.5 text-sm transition-colors ${
                        isActive
                          ? "font-bold text-[#d94e34]"
                          : "font-medium text-zinc-800 hover:bg-zinc-50"
                      }`}
                    >
                      {LOCALE_META[loc].nativeName}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          <Link
            href={`/${locale}/places?partner=true`}
            className="btn-coral hidden items-center rounded-full px-4 py-2 text-xs font-semibold md:inline-flex"
          >
            {dict.nav.bookNow}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white p-2 text-zinc-700 md:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-zinc-800 hover:bg-zinc-100"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
