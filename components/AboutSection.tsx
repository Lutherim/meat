'use client';

import React from 'react';
import {Flame, ShieldCheck, Users} from 'lucide-react';
import {BUSINESS_INFO} from '@/lib/data';

export default function AboutSection() {
  const values = [
    {
      number: '01.',
      title: 'Quality Butchery Selection',
      description:
        'Focused on fresh meat cuts prepared with care—from marbled steaks and traditional boerewors to everyday household beef and poultry.',
      icon: ShieldCheck,
    },
    {
      number: '02.',
      title: 'Authentic Chisanyama Culture',
      description:
        'Celebrating South Africa’s communal fire-grilled food heritage where real wood smoke, warm pap, and bold relish bring people together.',
      icon: Flame,
    },
    {
      number: '03.',
      title: 'Everyday Local Convenience',
      description:
        'Situated at 45 Kgoro Street in Seshego-B, offering straightforward WhatsApp ordering for daily hot meals, bulk hampers, and spit braai bookings.',
      icon: Users,
    },
  ];

  return (
    <section
      id="about"
      className="py-16 lg:py-24 border-b border-[#D4AF37]/15 bg-[#110F0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Brand Story */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
              <span>04. Our Craft &amp; Community</span>
              <span aria-hidden="true">·</span>
              <span>Seshego-B, Polokwane</span>
            </div>

            <h2
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F7F3EB] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Built on Fresh Cuts, Open Coals &amp; South African Hospitality
            </h2>

            <p className="text-base text-[#D6CFC2] leading-relaxed">
              At <strong className="text-[#F7F3EB] font-semibold">{BUSINESS_INFO.name}</strong>, good
              food begins at the butcher’s block and comes alive over glowing coals. Serving the
              Seshego and greater Polokwane community from Kgoro Street, our focus is simple:
              dependable fresh meat, honest portions, and the unmistakable flavour of proper
              Chisanyama.
            </p>

            <p className="text-sm sm:text-base text-[#D6CFC2]/90 leading-relaxed">
              Whether you are stopping by for a freshly grilled daily meal with pap and chakalaka,
              stocking up on bulk meat packs for your household, or planning a full spit braai for
              a special celebration, we combine traditional South African fire-cooking with fast,
              direct WhatsApp convenience.
            </p>
          </div>

          {/* Right Column: Verified Reference Card (No Invented Claims or Testimonials) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/25 space-y-5">
            <div className="text-xs font-semibold text-[#D4AF37]">
              Local Business Reference · Seshego-B
            </div>

            <div className="space-y-2 border-b border-white/10 pb-5">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-bold text-[#F7F3EB]">
                4.5 ★ <span className="text-base font-normal text-[#D6CFC2]">/ 5.0</span>
              </div>
              <p className="text-xs text-[#D6CFC2]">
                Referenced at <span className="font-mono tabular-nums font-semibold">95</span>{' '}
                Google reviews (verify live rating &amp; review count before official publication).
              </p>
            </div>

            <div className="space-y-2 text-xs text-[#D6CFC2]/85 leading-relaxed">
              <p>
                <span className="font-semibold text-[#F7F3EB]">Address:</span>{' '}
                {BUSINESS_INFO.address}
              </p>
              <p>
                <span className="font-semibold text-[#F7F3EB]">Core Offerings:</span> Daily
                Flame-Grilled Meals · Bulk Butchery Meat · Event Spit Braai Catering
              </p>
              <p className="text-[11px] text-[#D4AF37]/90 pt-1">
                Note: No unverified customer testimonials, historical claims, or awards are
                published in this concept preview.
              </p>
            </div>
          </div>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.title}
                className="p-6 rounded-xl bg-[#161412] border border-[#D4AF37]/15 space-y-3"
              >
                <div className="flex items-center justify-between text-xs text-[#D4AF37]">
                  <span className="font-mono tabular-nums font-semibold">{item.number}</span>
                  <IconComponent className="w-4 h-4 text-[#D96B27]" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB]">
                  {item.title}
                </h3>
                <p className="text-sm text-[#D6CFC2] leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
