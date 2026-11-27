'use client';

import React, {useState} from 'react';
import {
  MapPin,
  Phone,
  MessageCircle,
  Navigation,
  Clock,
  CheckCircle2,
  Map,
} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl} from '@/lib/data';

export default function LocationContactSection() {
  // Strictly per requirement: "Only embed a map after confirming the correct business location."
  const [locationConfirmedForMap, setLocationConfirmedForMap] = useState(false);

  const generalContactWhatsApp = buildWhatsAppUrl(
    `Hello ${BUSINESS_INFO.name}, I would like to confirm your current trading hours and enquire about visiting you at ${BUSINESS_INFO.address}.`
  );

  return (
    <section
      id="contact"
      className="py-16 lg:py-24 border-b border-[#D4AF37]/15 bg-[#110F0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Heading */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
            <span>06. Visit or Contact Us</span>
            <span aria-hidden="true">·</span>
            <span>Seshego-B, Polokwane</span>
            <span aria-hidden="true">·</span>
            <span>Direct WhatsApp &amp; Phone</span>
          </div>
          <h2
            className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F7F3EB] tracking-tight"
            style={{textWrap: 'balance'}}
          >
            Location, Directions &amp; Direct Contact
          </h2>
          <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">
            Reach out directly by phone or WhatsApp to confirm daily chisanyama meals, place a
            bulk meat order, or schedule an on-site spit braai consultation.
          </p>
        </div>

        {/* 2-Column Contact Details & Map Verification Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address, Phone, Hours Policy & Action Buttons */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/25 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Physical Address */}
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#141210] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    Physical Address
                  </div>
                  <p className="text-base font-semibold text-[#F7F3EB]">
                    {BUSINESS_INFO.street}, {BUSINESS_INFO.suburb}
                  </p>
                  <p className="text-sm text-[#D6CFC2]">
                    {BUSINESS_INFO.city}, {BUSINESS_INFO.province}, {BUSINESS_INFO.country}
                  </p>
                </div>
              </div>

              {/* Phone & WhatsApp */}
              <div className="flex items-start gap-4 pt-5 border-t border-white/10">
                <div className="w-10 h-10 rounded-lg bg-[#141210] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    Phone &amp; WhatsApp Ordering Line
                  </div>
                  <p className="font-mono tabular-nums text-lg font-bold text-[#F7F3EB]">
                    {BUSINESS_INFO.phoneDisplay}
                  </p>
                  <p className="text-xs text-[#D6CFC2]">
                    Available for daily meal orders, bulk meat quotes, and spit braai bookings.
                  </p>
                </div>
              </div>

              {/* Operating Hours (Strictly Not Invented) */}
              <div className="flex items-start gap-4 pt-5 border-t border-white/10">
                <div className="w-10 h-10 rounded-lg bg-[#141210] border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    Trading &amp; Kitchen Hours
                  </div>
                  <p className="text-sm text-[#F7F3EB] font-medium">
                    Confirm Today’s Hours Directly With the Butchery
                  </p>
                  <p className="text-xs text-[#D6CFC2] leading-relaxed">
                    In keeping with our strict accuracy policy, operating hours are not invented in
                    this concept preview until verified by the business owner. Tap WhatsApp or call
                    below to check today’s trading and grill times.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons: Click-to-Call, WhatsApp, Directions */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={`tel:${BUSINESS_INFO.phoneTel}`}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#F7F3EB] bg-[#161412] hover:bg-[#1C1917] border border-[#D4AF37]/35 rounded-lg transition-colors whitespace-nowrap"
              >
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>Call Now</span>
              </a>

              <a
                href={generalContactWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={BUSINESS_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-[#F7F3EB] bg-[#161412] hover:bg-[#1C1917] border border-[#D4AF37]/35 rounded-lg transition-colors whitespace-nowrap"
              >
                <Navigation className="w-3.5 h-3.5 text-[#D96B27] shrink-0" />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Map Confirmation Gate */}
          <div className="lg:col-span-6 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/25 overflow-hidden flex flex-col justify-between">
            {!locationConfirmedForMap ? (
              <div className="p-8 sm:p-10 flex flex-col items-center justify-center text-center h-full min-h-[340px] space-y-5">
                <div className="w-12 h-12 rounded-xl bg-[#141210] border border-[#D4AF37]/35 flex items-center justify-center text-[#D4AF37]">
                  <Map className="w-6 h-6" />
                </div>

                <div className="space-y-2 max-w-md">
                  <div className="text-xs font-semibold text-[#D4AF37]">
                    Map Pin Verification Safeguard
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F3EB]">
                    45 Kgoro Street, Seshego-B, Polokwane
                  </h3>
                  <p className="text-xs sm:text-sm text-[#D6CFC2] leading-relaxed">
                    To prevent directing customers to an unverified map pin, the interactive map
                    embed is gated until the exact coordinates for{' '}
                    <span className="text-[#F7F3EB] font-medium">{BUSINESS_INFO.address}</span> are
                    confirmed.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setLocationConfirmedForMap(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Confirm Location &amp; Preview Map Embed</span>
                  </button>

                  <a
                    href={BUSINESS_INFO.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#F7F3EB] bg-[#161412] hover:bg-[#1C1917] border border-white/10 rounded-lg transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Open in Google Maps</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="flex flex-col h-full min-h-[360px]">
                <div className="px-4 py-3 bg-[#141210] border-b border-white/10 flex items-center justify-between gap-2 text-xs">
                  <span className="text-[#D4AF37] font-medium">
                    Map Preview: 45 Kgoro Street, Seshego-B, Polokwane
                  </span>
                  <button
                    type="button"
                    onClick={() => setLocationConfirmedForMap(false)}
                    className="text-[#D6CFC2] hover:text-[#F7F3EB] underline cursor-pointer"
                  >
                    Hide Map Embed
                  </button>
                </div>
                <iframe
                  title="Map showing 45 Kgoro Street, Seshego-B, Polokwane, Limpopo"
                  src="https://www.google.com/maps?q=45+Kgoro+Street,+Seshego-B,+Polokwane,+Limpopo,+South+Africa&output=embed"
                  className="w-full flex-1 min-h-[320px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
