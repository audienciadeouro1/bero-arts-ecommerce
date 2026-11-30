import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, ShoppingCart, Search, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageFlags from "./landing/LanguageFlags";

interface HeaderProps {
  cartCount?: number;
  wishlistCount?: number;
}

export default function Header({ cartCount = 0, wishlistCount = 0 }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();

  const navLinks = [
    { label: t("nav.home"), href: "/" },
    { label: t("nav.shop"), href: "/shop" },
    { label: t("nav.about"), href: "/about" },
    { label: t("nav.collections"), href: "/collections" },
    { label: t("nav.contact"), href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#161412]/10 bg-[#F4EFE6]/95 text-[#161412] backdrop-blur-md">
      <div className="container flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 bg-[#11100E] px-3 py-1.5">
          <img
            src="/images/bero/logo-caza-do-bero.png"
            alt="Caza do Béro Ateliê"
            className="h-10 w-auto object-contain"
          />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:text-[#D94B2B]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageFlags variant="light" compact />
          </div>

          <button className="p-2 transition-colors hover:bg-[#161412]/5" aria-label="Buscar">
            <Search size={18} />
          </button>

          <Link href="/wishlist" className="relative p-2 transition-colors hover:bg-[#161412]/5">
            <Heart size={18} />
            {wishlistCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D94B2B] text-[10px] text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link href="/cart" className="relative p-2 transition-colors hover:bg-[#161412]/5">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#D94B2B] text-[10px] text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            className="p-2 transition-colors hover:bg-[#161412]/5 md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav className="border-t border-[#161412]/10 bg-[#F4EFE6] md:hidden">
          <div className="container flex flex-col gap-4 py-4">
            <LanguageFlags variant="light" />
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-sm font-medium tracking-wider uppercase hover:text-[#D94B2B]"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
