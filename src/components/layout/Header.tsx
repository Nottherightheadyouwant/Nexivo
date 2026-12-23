"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE, HERO } from "@/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setTime(formatted);
    };
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  if (!time) return null;
  return (
    <span className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.06em] text-fg-subtle uppercase tabular-nums xl:inline-flex">
      <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      AHM {time}
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const waHref = buildWhatsAppUrl(HERO.whatsappMessage);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 md:px-6 md:pt-4">
      <div
        className={`mx-auto flex h-14 max-w-[1280px] items-center justify-between rounded-full border px-3 pl-4 transition-[background-color,border-color,backdrop-filter] duration-300 md:h-[60px] md:px-4 md:pl-5 ${scrolled || menuOpen
          ? "border-line-strong bg-bg"
          : "border-line/80 bg-bg/90 backdrop-blur-md"
          }`}
      >
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center transition-opacity hover:opacity-90"
            aria-label={`${SITE.name} — Home`}
          >
            <Image
              src="/images/logo.png"
              alt={SITE.name}
              width={545}
              height={93}
              priority
              className="h-[18px] w-auto select-none sm:h-[21px] md:h-[23px]"
            />
          </Link>
          <LiveClock />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.07em] uppercase transition-colors ${
                  active
                    ? "bg-surface-elevated text-accent"
                    : "text-fg-muted hover:bg-surface-elevated hover:text-fg"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/book"
            className={`group inline-flex h-10 items-center gap-1.5 rounded-full px-5 font-mono text-[11px] font-semibold tracking-[0.07em] uppercase transition-all ${pathname === "/book"
              ? "bg-fg text-bg"
              : "bg-accent text-bg hover:bg-fg"
              }`}
          >
            <span>Request a call</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line-strong bg-surface text-fg transition-colors hover:border-accent lg:hidden"
        >
          {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-4 top-[4.65rem] z-50 max-h-[calc(100svh-5.6rem)] overflow-y-auto overscroll-contain rounded-[24px] border border-line-strong bg-[#070709] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.95)] sm:p-6 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link, idx) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between rounded-[14px] px-3 py-3 font-display text-xl font-bold tracking-[-0.03em] transition-colors sm:py-3.5 sm:text-2xl ${
                    active
                      ? "bg-surface text-accent"
                      : "text-fg hover:bg-surface hover:text-accent"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[12px] text-cobalt-text tabular-nums">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-2.5">
            <Link
              href="/book"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-5 font-mono text-[12px] font-semibold tracking-[0.07em] text-bg uppercase"
            >
              Request a call
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("whatsapp_click", { source: "mobile_menu" });
                setMenuOpen(false);
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong px-5 font-mono text-[12px] font-medium tracking-[0.07em] text-fg uppercase"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </header>
  );
}
