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

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#EAE5DC] py-4 shadow-sm"
          : "bg-[#FAF8F5]/80 backdrop-blur-xs py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/#home"
          className="group flex items-center gap-3 focus-visible:outline-none"
        >
          <img
            src="/logo.png"
            alt="Soniya Poodar Design Studio"
            className="w-9 h-9 object-contain shrink-0"
          />

          <div className="flex flex-col">
            <span className="font-display tracking-[0.10em] text-sm sm:text-xl font-bold text-[#1C1A17] uppercase">
              Soniya Poodar
            </span>

            <span className="text-[9px] tracking-[0.25em] text-[#8C867A] uppercase -mt-0.5 font-medium">
              Design Studio
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 text-[13px] font-medium text-[#4D483F]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.link}
              className="hover:text-[var(--color-terracotta)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* CTA and Mobile Menu Button */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#1C1A17] hover:bg-[var(--color-terracotta)] active:scale-[0.98] transition-all rounded-full shadow-sm"
          >
            LET'S TALK
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[#1C1A17] hover:text-[var(--color-terracotta)] transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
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
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#EAE5DC] px-6 py-6 shadow-xl transition-all">
          <nav className="flex flex-col gap-4 text-sm font-medium text-[#38342D]">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.link}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1 hover:text-[var(--color-terracotta)] transition-colors border-b border-[#EFEBE3] pb-2"
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                className="w-full py-3 text-xs font-semibold tracking-wider uppercase text-white bg-[#1C1A17] hover:bg-[var(--color-terracotta)] rounded-full cursor-pointer"
              >
                Let's Talk
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
