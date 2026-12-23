
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenConsultation: () => void;
}

const navItems = [
  { label: "Home", link: "/#home" },
  { label: "About", link: "/#about" },
  { label: "Projects", link: "/#portfolio" },
  { label: "Awards", link: "/#accolades" },
  { label: "Contact", link: "/#contact" },
];

export const Navbar: React.FC<NavbarProps> = ({
  onOpenConsultation,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleResize);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE5DC] shadow-sm"
          : "bg-[#FAF8F5]/80 backdrop-blur-md"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between transition-all duration-300 ${
          isScrolled ? "py-3" : "py-4 sm:py-5"
        }`}
      >
        {/* Logo */}
        <Link
          href="/#home"
          onClick={closeMobileMenu}
          className="group flex items-center gap-2 sm:gap-3 min-w-0 focus-visible:outline-none"
        >
          <img
            src="/logo.png"
            alt="Soniya Poodar Design Studio"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain shrink-0"
          />

          <div className="flex flex-col min-w-0">
            <span className="font-display tracking-[0.08em] sm:tracking-[0.10em] text-sm sm:text-xl font-bold text-[#1C1A17] uppercase whitespace-nowrap">
              Soniya Potdarr
            </span>

            <span className="text-[8px] sm:text-[9px] tracking-[0.20em] sm:tracking-[0.25em] text-[#8C867A] uppercase -mt-0.5 font-medium">
              Design Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8 text-[13px] font-medium text-[#4D483F]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.link}
              className="hover:text-[var(--color-terracotta)] transition-colors whitespace-nowrap"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA and Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center justify-center px-4 sm:px-6 py-2.5 text-[10px] sm:text-xs font-semibold tracking-wider uppercase text-white bg-[#1C1A17] hover:bg-[var(--color-terracotta)] active:scale-[0.98] transition-all rounded-full shadow-sm whitespace-nowrap"
          >
            Let's Talk
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full text-[#1C1A17] hover:bg-[#EAE5DC] hover:text-[var(--color-terracotta)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-terracotta)] cursor-pointer"
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-navigation"
        className={`lg:hidden absolute top-full left-0 right-0 bg-[#FAF8F5] border-b border-[#EAE5DC] shadow-xl overflow-y-auto overscroll-contain transition-all duration-300 ${
          mobileMenuOpen
            ? "visible opacity-100 translate-y-0"
            : "invisible opacity-0 -translate-y-2 pointer-events-none"
        }`}
        style={{
          maxHeight: "calc(100dvh - 80px - env(safe-area-inset-top))",
        }}
        aria-hidden={!mobileMenuOpen}
      >
        <nav className="flex flex-col px-5 sm:px-6 py-5 gap-1 text-sm font-medium text-[#38342D]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.link}
              tabIndex={mobileMenuOpen ? 0 : -1}
              onClick={closeMobileMenu}
              className="py-3 border-b border-[#EFEBE3] hover:text-[var(--color-terracotta)] transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-4">
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                onOpenConsultation();
              }}
              className="w-full py-3.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#1C1A17] hover:bg-[var(--color-terracotta)] active:scale-[0.99] transition-all rounded-full cursor-pointer"
            >
              Let's Talk
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};
