'use client';

import React, {useState} from 'react';
import {
  Flame,
  Calendar,
  MapPin,
  Users,
  Check,
  MessageCircle,
  Sliders,
  Copy,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  BUSINESS_INFO,
  SPIT_BRAAI_EVENT_TYPES,
  SPIT_BRAAI_MEAT_OPTIONS,
  buildWhatsAppUrl,
} from '@/lib/data';
import ResilientImage from './ResilientImage';

export default function SpitBraaiCalculator() {
  const [eventDate, setEventDate] = useState('');
  const [eventLocation, setEventLocation] = useState('Seshego, Polokwane');
  const [guestCount, setGuestCount] = useState<number>(50);
  const [eventType, setEventType] = useState<string>('Family Gathering');
  const [selectedMeats, setSelectedMeats] = useState<string[]>([
    'Whole Lamb on the Spit',
    'Pap, Chakalaka & Traditional Gravy Sides',
  ]);
  const [additionalRequirements, setAdditionalRequirements] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');

  // Owner Pricing Configuration gate (Defaults to false — never invents catering prices)
  const [showOwnerConfigPanel, setShowOwnerConfigPanel] = useState(false);
  const [ownerPerGuestRateInput, setOwnerPerGuestRateInput] = useState<string>('');

  // Form feedback states
  const [validationError, setValidationError] = useState<string | null>(null);
  const [enquirySubmitted, setEnquirySubmitted] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const parsedOwnerRate = parseFloat(ownerPerGuestRateInput);
  const hasValidOwnerPricing = !Number.isNaN(parsedOwnerRate) && parsedOwnerRate > 0;
  const preliminaryEstimate = hasValidOwnerPricing
    ? Math.round(guestCount * parsedOwnerRate)
    : null;

  const guestPresets = [30, 50, 80, 100, 150, 200];

  const toggleMeatSelection = (meat: string) => {
    setSelectedMeats((prev) =>
      prev.includes(meat) ? prev.filter((m) => m !== meat) : [...prev, meat]
    );
  };

  const formatWhatsAppEnquiryText = () => {
    const lines = [
      `Hello ${BUSINESS_INFO.name}, I would like to request a *Spit Braai Catering Quotation*:`,
      '',
      `• *Customer Name:* ${customerName.trim() || 'Not provided'}`,
      `• *Phone Number:* ${customerPhone.trim() || 'Not provided'}`,
      `• *Event Type:* ${eventType}`,
      `• *Event Date:* ${eventDate || 'To be confirmed'}`,
      `• *Event Location:* ${eventLocation.trim() || 'Seshego / Polokwane area'}`,
      `• *Estimated Guests:* ${guestCount} guests`,
      `• *Preferred Meat & Service Selection:* ${
        selectedMeats.length > 0 ? selectedMeats.join(', ') : 'Standard Spit Braai Package'
      }`,
    ];

    if (additionalRequirements.trim()) {
      lines.push(`• *Additional Requirements:* ${additionalRequirements.trim()}`);
    }

    if (hasValidOwnerPricing && preliminaryEstimate !== null) {
      lines.push(
        `• *Preliminary Estimate (Owner Configured Rate @ R${parsedOwnerRate}/guest):* R${preliminaryEstimate.toLocaleString(
          'en-ZA'
        )} (Subject to final confirmation)`
      );
    } else {
      lines.push(
        '• *Quotation Request:* Please provide your official Spit Braai package pricing and availability for this event.'
      );
    }

    return lines.join('\n');
  };

  const handleSendWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!customerName.trim()) {
      setValidationError('Please enter your name so we can address your quotation.');
      return;
    }
    if (!customerPhone.trim()) {
      setValidationError('Please enter your phone or WhatsApp contact number.');
      return;
    }
    if (selectedMeats.length === 0) {
      setValidationError('Please select at least one preferred meat or spit braai option.');
      return;
    }

    const url = buildWhatsAppUrl(formatWhatsAppEnquiryText());
    setEnquirySubmitted(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formatWhatsAppEnquiryText());
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  return (
    <section
      id="spit-braai"
      className="py-16 lg:py-24 border-b border-[#D4AF37]/15 bg-[#0B0A09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
              <span>03. Signature Catering Service</span>
              <span aria-hidden="true">·</span>
              <span>Seshego &amp; Greater Polokwane</span>
              <span aria-hidden="true">·</span>
              <span>Custom Event Quotations</span>
            </div>
            <h2
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F7F3EB] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Spit Braai Quote Calculator &amp; Event Booking
            </h2>
            <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">
              Plan your birthday, wedding, corporate function, or family gathering. Configure your
              guest numbers, meat preferences, and venue details below to generate an instant
              WhatsApp quotation request.
            </p>
          </div>

          {/* Optional Owner Pricing Configuration Toggle */}
          <button
            type="button"
            onClick={() => setShowOwnerConfigPanel((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#D4AF37] bg-[#141210] hover:bg-[#1C1917] border border-[#D4AF37]/30 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sliders className="w-3.5 h-3.5" />
            <span>
              {showOwnerConfigPanel
                ? 'Hide Owner Rate Configuration'
                : 'Owner Rate Configuration (Optional)'}
            </span>
          </button>
        </div>

        {/* Expandable Owner Pricing Configuration Panel */}
        {showOwnerConfigPanel && (
          <div className="p-6 rounded-xl bg-[#141210] border border-[#D4AF37]/40 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#F7F3EB]">
                  Owner Catering Rate Configuration Sandbox
                </h3>
                <p className="text-xs text-[#D6CFC2]">
                  No catering prices are invented by default. If the business owner supplies a
                  per-guest rate below, the calculator displays a clearly labelled preliminary
                  estimate. Leave blank to show the standard Enquiry Summary mode.
                </p>
              </div>
              {hasValidOwnerPricing && (
                <button
                  type="button"
                  onClick={() => setOwnerPerGuestRateInput('')}
                  className="text-xs text-[#D96B27] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Clear Rate (Return to Quotation-Only Mode)
                </button>
              )}
            </div>

            <div className="max-w-xs">
              <label
                htmlFor="owner-guest-rate"
                className="block text-xs font-medium text-[#D4AF37] mb-1.5"
              >
                Owner Supplied Rate Per Guest (ZAR)
              </label>
              <input
                id="owner-guest-rate"
                type="number"
                min={0}
                step={5}
                value={ownerPerGuestRateInput}
                onChange={(e) => setOwnerPerGuestRateInput(e.target.value)}
                placeholder="Unconfigured (Quotation Mode)"
                className="w-full px-3.5 py-2 text-sm font-mono bg-[#0B0A09] border border-[#D4AF37]/40 rounded-lg text-[#F7F3EB] focus:outline-none focus:border-[#D4AF37]"
              />
            </div>
          </div>
        )}

        {/* Main 2-Column Split: Form Left (7 cols) + Live Summary & Spit Braai Showcase Right (5 cols) */}
        <form
          onSubmit={handleSendWhatsAppEnquiry}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          {/* Left Column: Interactive Configurator Controls */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-xl bg-[#141210] border border-[#D4AF37]/20 space-y-8">
            {/* Step 1: Guest Count Configurator */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="guest-count-input"
                  className="flex items-center gap-2 text-sm font-semibold text-[#F7F3EB]"
                >
                  <Users className="w-4 h-4 text-[#D4AF37]" />
                  <span>1. Number of Guests</span>
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="guest-count-input"
                    type="number"
                    min={10}
                    max={1000}
                    value={guestCount}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setGuestCount(Number.isNaN(val) ? 20 : Math.max(10, Math.min(1000, val)));
                    }}
                    className="w-24 px-3 py-1.5 text-right font-mono tabular-nums text-base font-bold text-[#D4AF37] bg-[#0B0A09] border border-[#D4AF37]/40 rounded-lg focus:outline-none focus:border-[#D4AF37]"
                  />
                  <span className="text-xs text-[#D6CFC2]">Guests</span>
                </div>
              </div>

              <input
                type="range"
                min={20}
                max={300}
                step={5}
                aria-label="Slide to select number of guests"
                value={Math.min(300, guestCount)}
                onChange={(e) => setGuestCount(parseInt(e.target.value, 10))}
                className="w-full accent-[#D4AF37] cursor-pointer h-2 bg-[#0B0A09] rounded-lg"
              />

              {/* Quick Guest Presets */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-[#D6CFC2] mr-1">Quick select:</span>
                {guestPresets.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setGuestCount(preset)}
                    className={`px-3 py-1.5 text-xs font-mono tabular-nums font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      guestCount === preset
                        ? 'bg-[#D4AF37] text-[#0B0A09] border-[#D4AF37]'
                        : 'bg-[#0B0A09] text-[#D6CFC2] border-white/10 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {preset} Guests
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Event Type */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <span className="block text-sm font-semibold text-[#F7F3EB]">
                2. Event Type
              </span>
              <div className="flex flex-wrap gap-2">
                {SPIT_BRAAI_EVENT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setEventType(type)}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      eventType === type
                        ? 'bg-[#D4AF37] text-[#0B0A09] border-[#D4AF37]'
                        : 'bg-[#0B0A09] text-[#D6CFC2] border-white/10 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Event Date & Event Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/10">
              <div>
                <label
                  htmlFor="event-date"
                  className="flex items-center gap-2 text-xs font-semibold text-[#F7F3EB] mb-2"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>3. Event Date</span>
                </label>
                <input
                  id="event-date"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="event-location"
                  className="flex items-center gap-2 text-xs font-semibold text-[#F7F3EB] mb-2"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>4. Event Location / Suburb</span>
                </label>
                <input
                  id="event-location"
                  type="text"
                  value={eventLocation}
                  onChange={(e) => setEventLocation(e.target.value)}
                  placeholder="e.g. Seshego-B, Polokwane, Venue Address"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] placeholder:text-[#D6CFC2]/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {/* Step 5: Preferred Meat Selection */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-[#F7F3EB]">
                  5. Preferred Meat &amp; Service Selection
                </span>
                <span className="text-xs text-[#D4AF37]">
                  {selectedMeats.length} selected
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SPIT_BRAAI_MEAT_OPTIONS.map((meat) => {
                  const isSelected = selectedMeats.includes(meat);
                  return (
                    <button
                      key={meat}
                      type="button"
                      onClick={() => toggleMeatSelection(meat)}
                      className={`flex items-center justify-between gap-3 px-4 py-3 text-left text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#1C1917] text-[#F7F3EB] border-[#D4AF37]'
                          : 'bg-[#0B0A09] text-[#D6CFC2] border-white/10 hover:border-[#D4AF37]/30'
                      }`}
                    >
                      <span>{meat}</span>
                      <span
                        className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#D4AF37] text-[#0B0A09]'
                            : 'border border-white/25'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 6: Additional Requirements */}
            <div className="pt-6 border-t border-white/10">
              <label
                htmlFor="spit-additional"
                className="block text-sm font-semibold text-[#F7F3EB] mb-2"
              >
                6. Additional Requirements or Special Requests
              </label>
              <textarea
                id="spit-additional"
                rows={3}
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                placeholder="Tell us about serving time, cutlery/chafing dish needs, halal/dietary notes, or specific carcass preferences..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] placeholder:text-[#D6CFC2]/40 focus:outline-none focus:border-[#D4AF37]"
              />
            </div>

            {/* Step 7 & 8: Customer Name & Phone Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/10">
              <div>
                <label
                  htmlFor="customer-name"
                  className="block text-xs font-semibold text-[#F7F3EB] mb-2"
                >
                  7. Your Full Name <span className="text-[#D96B27]">*</span>
                </label>
                <input
                  id="customer-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Thabo Mothupi"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] placeholder:text-[#D6CFC2]/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label
                  htmlFor="customer-phone"
                  className="block text-xs font-semibold text-[#F7F3EB] mb-2"
                >
                  8. Your Phone / WhatsApp Number <span className="text-[#D96B27]">*</span>
                </label>
                <input
                  id="customer-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="e.g. 079 000 0000"
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] placeholder:text-[#D6CFC2]/40 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>
            </div>

            {validationError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-[#B93829]/15 border border-[#B93829] flex items-center gap-2.5 text-xs text-[#F7F3EB]"
              >
                <AlertCircle className="w-4 h-4 text-[#D96B27] shrink-0" />
                <span>{validationError}</span>
              </div>
            )}
          </div>

          {/* Right Column: Live Quotation Summary & WhatsApp Dispatch */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="rounded-xl bg-[#141210] border border-[#D4AF37]/35 overflow-hidden">
              {/* Visual Spit Braai Header */}
              <div className="relative aspect-[16/9] w-full bg-[#1C1917]">
                <ResilientImage
                  src="/images/spit_braai_roast.jpg"
                  alt="Whole roast lamb turning on a stainless steel spit braai rotisserie over glowing coals"
                  containerClassName="relative w-full h-full"
                  className="object-cover"
                  sampleLabel="Sample Concept Photography · Spit Braai Catering"
                />
              </div>

              <div className="p-6 sm:p-7 space-y-6">
                {/* Pricing Status Box: Preliminary Estimate ONLY if Owner Configured, else Quotation Summary */}
                <div className="p-4 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/25 space-y-2">
                  {hasValidOwnerPricing && preliminaryEstimate !== null ? (
                    <>
                      <div className="text-xs font-semibold text-[#D4AF37]">
                        Preliminary Estimate (Owner Supplied Rate @ R{parsedOwnerRate}/guest)
                      </div>
                      <div className="font-mono tabular-nums text-3xl font-bold text-[#F7F3EB]">
                        R {preliminaryEstimate.toLocaleString('en-ZA')}
                      </div>
                      <p className="text-[11px] text-[#D6CFC2]/80">
                        * Preliminary estimate only based on {guestCount} guests. Final quotation
                        depends on exact carcass weight, travel distance, and side selections.
                      </p>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-xs text-[#D4AF37] font-semibold">
                        <span>Official Quotation Request</span>
                        <span className="font-mono tabular-nums">{guestCount} Guests</span>
                      </div>
                      <div className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F3EB]">
                        Custom Spit Braai Quotation
                      </div>
                      <p className="text-xs text-[#D6CFC2]/85 leading-relaxed">
                        No online catering prices are invented. Submit your event specification
                        below to receive a direct quotation from {BUSINESS_INFO.name} based on
                        current meat market rates and your location.
                      </p>
                    </>
                  )}
                </div>

                {/* Structured Enquiry Summary */}
                <div className="space-y-3 text-xs">
                  <div className="text-xs font-semibold text-[#D4AF37] border-b border-white/10 pb-2">
                    Your Event Specification Summary
                  </div>

                  <div className="flex justify-between gap-4 py-1 border-b border-white/5">
                    <span className="text-[#D6CFC2]">Event Type &amp; Guests:</span>
                    <span className="font-semibold text-[#F7F3EB] text-right font-mono tabular-nums">
                      {eventType} · {guestCount} Guests
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 py-1 border-b border-white/5">
                    <span className="text-[#D6CFC2]">Preferred Date:</span>
                    <span className="font-semibold text-[#F7F3EB] text-right">
                      {eventDate || 'Flexible / TBC'}
                    </span>
                  </div>

                  <div className="flex justify-between gap-4 py-1 border-b border-white/5">
                    <span className="text-[#D6CFC2]">Location:</span>
                    <span className="font-semibold text-[#F7F3EB] text-right">
                      {eventLocation || 'Seshego / Polokwane'}
                    </span>
                  </div>

                  <div className="py-1 border-b border-white/5 space-y-1">
                    <span className="text-[#D6CFC2] block">Selected Meat &amp; Services:</span>
                    <span className="font-medium text-[#F7F3EB] block leading-relaxed">
                      {selectedMeats.length > 0
                        ? selectedMeats.join(' · ')
                        : 'None selected yet'}
                    </span>
                  </div>

                  {customerName && (
                    <div className="flex justify-between gap-4 py-1">
                      <span className="text-[#D6CFC2]">Contact:</span>
                      <span className="font-semibold text-[#F7F3EB] text-right">
                        {customerName} {customerPhone ? `(${customerPhone})` : ''}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="space-y-3 pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors cursor-pointer shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Send Spit Braai Enquiry on WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#D6CFC2] hover:text-[#F7F3EB] bg-[#0B0A09] hover:bg-[#1C1917] border border-white/10 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedSummary ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Enquiry Summary Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Formatted Enquiry Text</span>
                      </>
                    )}
                  </button>
                </div>

                {enquirySubmitted && (
                  <div className="p-3.5 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-start gap-2.5 text-xs text-[#F7F3EB]">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-[#D4AF37]">
                        WhatsApp Enquiry Prepared:
                      </span>{' '}
                      Your spit braai request has been opened in WhatsApp for{' '}
                      {BUSINESS_INFO.phoneDisplay}.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
