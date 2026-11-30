import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "wouter";
import { Menu, X, ArrowUpRight, ShoppingBag, Instagram } from "lucide-react";
import { BERO_INSTAGRAM_HANDLE, BERO_INSTAGRAM_URL } from "@/data/beroContent";
import LanguageFlags from "./LanguageFlags";

export default function LandingNav() {
  const { t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll while full-screen mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const navItems = [
    { href: "#historia", label: t("nav.story") },
    { href: "#obras", label: t("nav.works") },
    { href: "#experiencia", label: t("nav.experience") },
    { href: "#mundo", label: t("nav.world") },
  ];

  const handleAnchor = (href: string) => {
    setMobileOpen(false);
    setTimeout(() => {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? "border-b border-[#F4EFE6]/10 bg-[#11100E]/92 py-2.5 backdrop-blur-xl"
          : "bg-transparent py-3 sm:py-4"
      }`}
    >
      <div className="container flex items-center justify-between gap-2 sm:gap-4">
        {/* Official Caza do Béro Ateliê Logo */}
        <button
          onClick={() => {
            setMobileOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="group flex shrink-0 items-center focus:outline-none"
          aria-label="Caza do Béro Ateliê, Início"
        >
          <img
            src="/images/bero/logo-caza-do-bero.png"
            alt="Caza do Béro Ateliê"
            className="h-9 w-auto object-contain drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)] transition-transform duration-300 group-hover:scale-105 sm:h-12 lg:h-13"
          />
        </button>

        {/* Center Editorial Links (Desktop) */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleAnchor(item.href)}
              className="text-xs font-medium tracking-[0.14em] text-[#F4EFE6]/85 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] transition-colors hover:text-[#E8A838]"
            >
              {item.label}
            </button>
          ))}
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-[#F4EFE6]/75 uppercase drop-shadow-[0_1px_6px_rgba(0,0,0,0.65)] transition-colors hover:text-[#F4EFE6]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>{t("nav.shop")}</span>
          </Link>
        </nav>

        {/* Right: Real Country Flags (VISIBLE IMMEDIATELY ON MOBILE + DESKTOP!) + CTA / Menu */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Mobile Compact Real Flags Bar — instant 1-tap language switch for tourists */}
          <div className="sm:hidden">
            <LanguageFlags variant="dark" mobileBar />
          </div>

          {/* Desktop / Tablet Real Flags Bar */}
          <div className="hidden sm:block">
            <LanguageFlags variant="dark" />
          </div>

          <button
            onClick={() => handleAnchor("#visitar")}
            className="hidden items-center gap-1.5 bg-[#D94B2B] px-4 py-2 text-xs font-semibold tracking-wider text-[#F4EFE6] uppercase transition-colors hover:bg-[#E85B3A] md:inline-flex"
          >
            <span>{t("nav.cta")}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>

          {/* Mobile Menu Toggle (matched optical height with flags bar) */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#F4EFE6]/22 bg-[#11100E]/72 text-[#F4EFE6] backdrop-blur-md lg:hidden"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Full-Viewport Editorial Mobile Drawer (zero bleed-through) */}
      {mobileOpen && (
        <div className="flex min-h-[calc(100dvh-60px)] flex-col justify-between border-t border-[#F4EFE6]/10 bg-[#11100E]/98 px-5 py-7 backdrop-blur-2xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item, idx) => (
              <button
                key={item.href}
                onClick={() => handleAnchor(item.href)}
                className="flex min-h-[54px] items-center justify-between border-b border-[#F4EFE6]/10 text-left font-editorial text-2xl text-[#F4EFE6] transition-colors hover:text-[#E8A838]"
              >
                <span>{item.label}</span>
                <span className="font-catalog text-xs tracking-widest text-[#F4EFE6]/40">
                  0{idx + 1}
                </span>
              </button>
            ))}

            <Link
              href="/shop"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[54px] items-center justify-between border-b border-[#F4EFE6]/10 font-editorial text-2xl text-[#F4EFE6]/75"
            >
              <span>{t("nav.shop")}</span>
              <ShoppingBag className="h-4 w-4 text-[#E8A838]" />
            </Link>
          </div>

          <div className="mt-8 space-y-4 pb-6">
            <button
              onClick={() => handleAnchor("#visitar")}
              className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 bg-[#D94B2B] px-6 py-4 text-sm font-semibold tracking-wider text-[#F4EFE6] uppercase"
            >
              <span>{t("nav.cta")}</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <a
              href={BERO_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 border border-[#F4EFE6]/18 bg-[#181614] px-5 py-3 font-catalog text-xs tracking-[0.14em] text-[#E8A838] uppercase"
            >
              <Instagram className="h-4 w-4" />
              <span>@{BERO_INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
