"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "/projects", label: { de: "Projekte", en: "Projects" } },
  { href: "/blog", label: { de: "Blog", en: "Blog" } },
  { href: "/contact", label: { de: "Kontakt", en: "Contact" } },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [locale, setLocale] = useState<"de" | "en">("de");
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/90 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      )}
    >
      <div className="max-w-site mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-zinc-100 font-semibold tracking-tight hover:text-white transition-colors"
        >
          Claudio Mondillo
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 rounded-lg text-sm transition-colors",
                pathname === link.href
                  ? "text-white bg-zinc-800"
                  : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50"
              )}
            >
              {link.label[locale]}
            </Link>
          ))}
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language toggle */}
          <button
            onClick={() => setLocale(locale === "de" ? "en" : "de")}
            className="text-xs font-mono text-zinc-500 hover:text-zinc-300 transition-colors border border-zinc-800 hover:border-zinc-600 rounded-md px-2 py-1"
          >
            {locale.toUpperCase()}
          </button>
          <Link
            href="/contact"
            className="text-sm px-4 py-2 bg-accent hover:bg-accent-dim text-white rounded-lg transition-colors font-medium"
          >
            {locale === "de" ? "Kontakt" : "Contact"}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-zinc-400 hover:text-zinc-100 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-surface border-b border-border px-6 pb-6 pt-2 flex flex-col gap-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-zinc-400 hover:text-zinc-100 py-2 transition-colors text-sm"
            >
              {link.label[locale]}
            </Link>
          ))}
          <div className="mt-2 pt-4 border-t border-border flex items-center justify-between">
            <button
              onClick={() => setLocale(locale === "de" ? "en" : "de")}
              className="text-xs font-mono text-zinc-500 hover:text-zinc-300 border border-zinc-800 rounded-md px-2 py-1"
            >
              {locale === "de" ? "Switch to EN" : "Zu DE wechseln"}
            </button>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="text-sm px-4 py-2 bg-accent text-white rounded-lg font-medium"
            >
              {locale === "de" ? "Kontakt" : "Contact"}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}


