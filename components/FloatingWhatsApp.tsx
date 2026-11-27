'use client';

import React from 'react';
import {MessageCircle} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '@/lib/data';

interface FloatingWhatsAppProps {
  totalItemsCount: number;
  onOpenDrawer: () => void;
}

export default function FloatingWhatsApp({
  totalItemsCount,
  onOpenDrawer,
}: FloatingWhatsAppProps) {
  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I am browsing your website and would like to enquire about your daily chisanyama meals, bulk meat packs, or spit braai catering.`
  );

  if (totalItemsCount > 0) {
    return (
      <div className="fixed bottom-5 right-5 z-30">
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label={`Open WhatsApp Order Tray with ${totalItemsCount} items`}
          className="inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0A09] font-semibold text-xs sm:text-sm shadow-xl transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>
            Review WhatsApp Order{' '}
            <span className="font-mono tabular-nums font-bold">({totalItemsCount})</span>
          </span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-30">
      <a
        href={directWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with K.M. Mothupi Butchery & Chisanyama on WhatsApp"
        className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#0B0A09] font-semibold text-xs sm:text-sm shadow-xl transition-transform duration-150 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        <span>WhatsApp Us</span>
      </a>
    </div>
  );
}
