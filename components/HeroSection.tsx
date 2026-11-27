'use client';

import React from 'react';
import {MessageCircle, Flame, ArrowRight, Utensils, PackageCheck} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '@/lib/data';
import ResilientImage from './ResilientImage';

export default function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I visited your concept preview website and would like to enquire about today's fresh meat, daily chisanyama meals, or placing an order.`
  );

  const pillars = [
    {
      index: '01.',
      title: 'Daily Meals',
      subtitle: 'Fresh off the hardwood coals',
      description:
        'Flame-grilled beef chuck, traditional boerewors, T-bone steaks, and chicken served with warm pap and spicy chakalaka.',
      href: '#daily-meals',
      cta: 'Explore Sample Menu',
      icon: Utensils,
    },
    {
      index: '02.',
      title: 'Bulk Meat',
      subtitle: 'Custom hampers & butcher cuts',
      description:
        'Family month-end hampers, weekend braai packs, bulk beef, poultry, and mixed function boxes packed to your requirements.',
      href: '#bulk-meat',
      cta: 'Build Bulk Enquiry',
      icon: PackageCheck,
    },
    {
      index: '03.',
      title: 'Spit Braai',
      subtitle: 'Full-service event catering',
      description:
        'Unforgettable spit braai experiences for birthdays, weddings, corporate events, and family gatherings across Seshego and Polokwane.',
      href: '#spit-braai',
      cta: 'Request Spit Braai Quote',
      icon: Flame,
    },
  ];

  return (
    <section id="top" className="relative border-b border-[#D4AF37]/15 bg-[#0B0A09]">
      {/* Subtle Top Concept Notice Strip (<= 36px height) */}
      <div className="bg-[#141210] border-b border-[#D4AF37]/15 px-4 py-2">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6CFC2]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[#D4AF37] font-medium">Unofficial Concept Preview</span>
            <span aria-hidden="true">·</span>
            <span>{BUSINESS_INFO.address}</span>
          </div>
          <div className="flex items-center gap-2 text-[#D6CFC2]/80">
            <span>{BUSINESS_INFO.googleReviewsNote}</span>
          </div>
        </div>
      </div>

      {/* Main Split Hero */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Brand Typography & Direct CTAs */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Unboxed Metadata Kicker (Zero-Pill Discipline) */}
              <div className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#D4AF37]">
                <span>K.M. Mothupi Butchery &amp; Chisanyama</span>
                <span aria-hidden="true">·</span>
                <span>Seshego-B, Polokwane</span>
                <span aria-hidden="true">·</span>
                <span>Limpopo</span>
              </div>

              <h1
                className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-[#F7F3EB] leading-[1.08]"
                style={{textWrap: 'balance'}}
              >
                Fresh Meat. Real Flavour. Proper Chisanyama.
              </h1>

              <p className="text-base sm:text-lg text-[#D6CFC2] leading-relaxed max-w-xl">
                Your destination for daily meals, quality meat and unforgettable spit braai
                experiences in Seshego.
              </p>
            </div>

            <div className="space-y-6">
              {/* Primary Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Order on WhatsApp</span>
                </a>

                <a
                  href="#spit-braai"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#F7F3EB] bg-[#1C1917] hover:bg-[#26221F] border border-[#D4AF37]/35 rounded-lg transition-all duration-150 whitespace-nowrap shrink-0"
                >
                  <Flame className="w-4 h-4 text-[#D96B27] shrink-0" />
                  <span>Book a Spit Braai</span>
                </a>
              </div>

              {/* Clean Unboxed Trust & Location Metadata */}
              <div className="pt-4 border-t border-[#D4AF37]/15 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#D6CFC2]/85">
                <span>Direct WhatsApp Ordering: {BUSINESS_INFO.phoneDisplay}</span>
                <span aria-hidden="true">·</span>
                <span>45 Kgoro Street, Seshego-B</span>
                <span aria-hidden="true">·</span>
                <span>Prices &amp; Availability Confirmed on Enquiry</span>
              </div>
            </div>
          </div>

          {/* Right Column: Cinematic Grilled Meat Photography */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[320px] sm:min-h-[400px] lg:min-h-[460px] rounded-xl overflow-hidden border border-[#D4AF37]/25 bg-[#141210]">
              <ResilientImage
                src="/images/hero_chisanyama_grill.jpg"
                alt="Flame-grilled South African T-bone steak, traditional spiral boerewors, and lamb chops sizzling over hardwood charcoal embers"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                containerClassName="relative w-full h-full"
                className="object-cover"
                sampleLabel="Sample Concept Photography · Illustrative Chisanyama Grill Imagery"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Core Offerings Strip Below Hero Split */}
        <div className="mt-12 pt-10 border-t border-[#D4AF37]/15 grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => {
            const IconComponent = pillar.icon;
            return (
              <a
                key={pillar.title}
                href={pillar.href}
                className="group flex flex-col justify-between p-6 rounded-xl bg-[#141210] border border-[#D4AF37]/15 hover:border-[#D4AF37]/45 transition-all duration-150"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                    <span className="font-mono tabular-nums font-semibold">
                      {pillar.index} {pillar.subtitle}
                    </span>
                    <IconComponent className="w-4 h-4 text-[#D96B27]" />
                  </div>
                  <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F3EB] group-hover:text-[#D4AF37] transition-colors">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-[#D6CFC2] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold text-[#D4AF37]">
                  <span>{pillar.cta}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
