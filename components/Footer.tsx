'use client';

import React from 'react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '@/lib/data';

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to enquire about your butchery and chisanyama services.`
  );

  return (
    <footer className="bg-[#0B0A09] border-t border-[#D4AF37]/20 text-[#D6CFC2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#top"
              className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F3EB] hover:text-[#D4AF37] transition-colors inline-block"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-xs sm:text-sm text-[#D6CFC2]/85 leading-relaxed max-w-sm">
              Fresh Meat. Real Flavour. Proper Chisanyama. Serving daily flame-grilled meals,
              custom bulk meat hampers, and full-service spit braai catering in Seshego-B,
              Polokwane.
            </p>
            <p className="text-xs text-[#D4AF37] pt-1">
              {BUSINESS_INFO.address}
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold text-[#F7F3EB] tracking-wide">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#daily-meals" className="hover:text-[#D4AF37] transition-colors">
                  Daily Meals (Sample Menu)
                </a>
              </li>
              <li>
                <a href="#bulk-meat" className="hover:text-[#D4AF37] transition-colors">
                  Bulk Meat Hampers
                </a>
              </li>
              <li>
                <a href="#spit-braai" className="hover:text-[#D4AF37] transition-colors">
                  Spit Braai Quote Calculator
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#D4AF37] transition-colors">
                  About Our Craft
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#D4AF37] transition-colors">
                  Photo Gallery &amp; Event Media
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#D4AF37] transition-colors">
                  Location &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Channels & Concept Disclaimer */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold text-[#F7F3EB] tracking-wide">
              Direct Ordering &amp; Demo Safety Notice
            </h3>
            <div className="space-y-1.5 text-xs">
              <p>
                <span className="text-[#F7F3EB] font-medium">Phone / WhatsApp:</span>{' '}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono tabular-nums text-[#D4AF37] hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p className="text-[#D6CFC2]/80 leading-relaxed pt-1">
                <strong className="text-[#D4AF37]">Unofficial Concept Preview:</strong> This
                website is a design and conversion concept preview configured with{' '}
                <code className="font-mono">noindex</code> metadata. All food photographs are
                clearly labelled as illustrative sample imagery, and all menu items, prices, weights,
                and operating hours are subject to confirmation by the business owner before
                official publication.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Meta Strip */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#D6CFC2]/70">
          <div>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} · Seshego-B, Polokwane, Limpopo
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span>Unofficial Concept Preview</span>
            <span aria-hidden="true">·</span>
            <span>WhatsApp Conversion Commerce</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
