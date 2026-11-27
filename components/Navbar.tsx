'use client';

import React, {useState} from 'react';
import {ShoppingBag, Menu, X} from 'lucide-react';

interface NavbarProps {
  totalItemsCount: number;
  onOpenDrawer: () => void;
}

export default function Navbar({totalItemsCount, onOpenDrawer}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    {label: 'Daily Meals', href: '#daily-meals'},
    {label: 'Bulk Meat', href: '#bulk-meat'},
    {label: 'Spit Braai', href: '#spit-braai'},
    {label: 'Gallery', href: '#gallery'},
    {label: 'Contact', href: '#contact'},
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0A09]/95 backdrop-blur-md border-b border-[#D4AF37]/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8 px-4 sm:px-6 lg:px-8 h-16">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-bold tracking-tight text-[#F7F3EB] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
        >
          K.M. Mothupi
        </a>

        {/* Zone 2: 5 clean single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6CFC2]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#D4AF37]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (+ mobile menu toggle on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span>
              WhatsApp Order{' '}
              <span className="font-mono tabular-nums">({totalItemsCount})</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D4AF37]/30 text-[#F7F3EB] hover:bg-[#1C1917] transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#141210] border-b border-[#D4AF37]/25 px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-[#F7F3EB] hover:text-[#D4AF37] hover:bg-[#1C1917] rounded-lg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
