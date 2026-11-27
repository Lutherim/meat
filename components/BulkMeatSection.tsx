'use client';

import React, {useState} from 'react';
import {
  Plus,
  Minus,
  MessageCircle,
  ClipboardList,
  Check,
  FileText,
} from 'lucide-react';
import {
  BulkHamperItem,
  INITIAL_BULK_HAMPERS,
  BUSINESS_INFO,
  buildWhatsAppUrl,
} from '@/lib/data';
import ResilientImage from './ResilientImage';

export interface SelectedBulkEnquiry {
  item: BulkHamperItem;
  quantity: number;
  customPriceNote: string;
  cutNotes: string;
}

interface BulkMeatSectionProps {
  selectedBulk: Record<string, SelectedBulkEnquiry>;
  onUpdateBulkEnquiry: (
    item: BulkHamperItem,
    quantity: number,
    customPriceNote: string,
    cutNotes: string
  ) => void;
  onOpenDrawer: () => void;
}

export default function BulkMeatSection({
  selectedBulk,
  onUpdateBulkEnquiry,
  onOpenDrawer,
}: BulkMeatSectionProps) {
  const [activeCategory, setActiveCategory] = useState<
    'All' | 'Family Packs' | 'Braai Packs' | 'Bulk Beef' | 'Chicken' | 'Mixed Meat'
  >('All');

  // Local editable price/budget note and cut instructions per card
  const [priceInputs, setPriceInputs] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    INITIAL_BULK_HAMPERS.forEach((h) => {
      map[h.id] = h.editablePriceLabel;
    });
    return map;
  });

  const [cutNotesMap, setCutNotesMap] = useState<Record<string, string>>({});

  const categories: Array<
    'All' | 'Family Packs' | 'Braai Packs' | 'Bulk Beef' | 'Chicken' | 'Mixed Meat'
  > = ['All', 'Family Packs', 'Braai Packs', 'Bulk Beef', 'Chicken', 'Mixed Meat'];

  const filteredHampers =
    activeCategory === 'All'
      ? INITIAL_BULK_HAMPERS
      : INITIAL_BULK_HAMPERS.filter((item) => item.category === activeCategory);

  const handlePriceInputChange = (item: BulkHamperItem, value: string) => {
    setPriceInputs((prev) => ({...prev, [item.id]: value}));
    const existingQty = selectedBulk[item.id]?.quantity || 0;
    if (existingQty > 0) {
      onUpdateBulkEnquiry(item, existingQty, value, cutNotesMap[item.id] || '');
    }
  };

  const handleCutNoteChange = (item: BulkHamperItem, value: string) => {
    setCutNotesMap((prev) => ({...prev, [item.id]: value}));
    const existingQty = selectedBulk[item.id]?.quantity || 0;
    if (existingQty > 0) {
      onUpdateBulkEnquiry(
        item,
        existingQty,
        priceInputs[item.id] || item.editablePriceLabel,
        value
      );
    }
  };

  const selectedBulkList = Object.values(selectedBulk).filter((b) => b.quantity > 0);
  const totalBulkCount = selectedBulkList.reduce((acc, b) => acc + b.quantity, 0);

  const buildBulkWhatsAppUrl = () => {
    const itemLines = selectedBulkList.map((entry, index) => {
      const noteSegment = entry.cutNotes ? ` | Notes: ${entry.cutNotes}` : '';
      return `${index + 1}. ${entry.quantity}x ${entry.item.name} (${entry.item.category}) — [Target/Price Ref: ${entry.customPriceNote}${noteSegment}]`;
    });

    const msg = [
      `Hello ${BUSINESS_INFO.name}, I would like to submit a *Bulk Meat & Hamper Enquiry*:`,
      '',
      ...itemLines,
      '',
      'Please confirm current cut availability, pack weights, and final pricing. Thank you!',
    ].join('\n');

    return buildWhatsAppUrl(msg);
  };

  return (
    <section
      id="bulk-meat"
      className="py-16 lg:py-24 border-b border-[#D4AF37]/15 bg-[#110F0D]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
              <span>02. Butchery Bulk Counter</span>
              <span aria-hidden="true">·</span>
              <span>Family Packs, Stokvels &amp; Event Meat</span>
              <span aria-hidden="true">·</span>
              <span>Availability &amp; Pricing Confirmed by Business</span>
            </div>
            <h2
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F7F3EB] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Bulk Meat Hampers &amp; Custom Butcher Packs
            </h2>
            <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">
              Build your bulk meat shopping enquiry list. Specify your preferred hamper quantity,
              target budget or editable price reference, and cut preferences—then send your
              complete summary directly to our butchery on WhatsApp.
            </p>
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter Bulk Meat Hampers"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#0B0A09] border border-[#D4AF37]/20 rounded-lg"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#D4AF37] text-[#0B0A09]'
                    : 'text-[#D6CFC2] hover:text-[#F7F3EB]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Truth-in-Pricing & Availability Statement */}
        <div className="p-4 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#D6CFC2]">
          <div>
            <span className="font-semibold text-[#D4AF37]">
              Butchery Confirmation Policy:
            </span>{' '}
            Because fresh meat cuts and pack weights are prepared to order, no unverified prices or
            fixed weights are invented online. Final availability, cut weights, and exact pricing
            are confirmed directly by {BUSINESS_INFO.name} via WhatsApp.
          </div>
          <span className="font-mono tabular-nums text-[#D4AF37] whitespace-nowrap shrink-0">
            Enquiry List: {totalBulkCount} {totalBulkCount === 1 ? 'Pack' : 'Packs'}
          </span>
        </div>

        {/* Catalogue Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredHampers.map((item) => {
            const currentQty = selectedBulk[item.id]?.quantity || 0;
            const currentPriceLabel = priceInputs[item.id] ?? item.editablePriceLabel;
            const currentCutNote = cutNotesMap[item.id] ?? '';

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-xl bg-[#161412] border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 overflow-hidden transition-all duration-150"
              >
                <div>
                  {/* 4:3 Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1917]">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      containerClassName="relative w-full h-full"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      sampleLabel="Sample Butchery Photography · Illustrative Concept"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#D4AF37]">
                      <span>{item.category}</span>
                      <span>Cut to Order</span>
                    </div>

                    <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB] leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-sm text-[#D6CFC2] leading-relaxed">
                      {item.description}
                    </p>

                    <p className="text-xs text-[#D6CFC2]/80 pt-1 border-t border-white/5">
                      {item.cutsSummary}
                    </p>

                    {/* Editable Price / Target Budget Field */}
                    <div className="grid grid-cols-1 gap-3 pt-2">
                      <div>
                        <label
                          htmlFor={`bulk-price-${item.id}`}
                          className="block text-xs font-medium text-[#D6CFC2] mb-1"
                        >
                          Editable Target Budget / Owner Price Reference
                        </label>
                        <input
                          id={`bulk-price-${item.id}`}
                          type="text"
                          value={currentPriceLabel}
                          onChange={(e) => handlePriceInputChange(item, e.target.value)}
                          placeholder="e.g. Price TBC or Target Budget R1,500"
                          className="w-full px-3 py-2 text-xs font-mono bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#D4AF37] focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`bulk-notes-${item.id}`}
                          className="block text-xs font-medium text-[#D6CFC2] mb-1"
                        >
                          Custom Cut / Portion Notes (Optional)
                        </label>
                        <input
                          id={`bulk-notes-${item.id}`}
                          type="text"
                          value={currentCutNote}
                          onChange={(e) => handleCutNoteChange(item, e.target.value)}
                          placeholder="e.g. Extra boerewors, thick braai cuts..."
                          className="w-full px-3 py-2 text-xs bg-[#0B0A09] border border-white/10 rounded-lg text-[#F7F3EB] placeholder:text-[#D6CFC2]/40 focus:outline-none focus:border-[#D4AF37]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Quantity Stepper + Add to Enquiry List */}
                <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between gap-3">
                  <div className="inline-flex items-center bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg p-1">
                    <button
                      type="button"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() =>
                        onUpdateBulkEnquiry(
                          item,
                          Math.max(0, currentQty - 1),
                          currentPriceLabel,
                          currentCutNote
                        )
                      }
                      className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D6CFC2] hover:text-[#F7F3EB] hover:bg-[#1C1917] transition-colors cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min={0}
                      max={99}
                      aria-label={`Quantity for ${item.name}`}
                      value={currentQty}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        const nextQty = Number.isNaN(parsed) ? 0 : Math.max(0, parsed);
                        onUpdateBulkEnquiry(
                          item,
                          nextQty,
                          currentPriceLabel,
                          currentCutNote
                        );
                      }}
                      className="w-10 text-center font-mono tabular-nums text-xs font-semibold text-[#F7F3EB] bg-transparent focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() =>
                        onUpdateBulkEnquiry(
                          item,
                          currentQty + 1,
                          currentPriceLabel,
                          currentCutNote
                        )
                      }
                      className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D4AF37] hover:bg-[#1C1917] transition-colors cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onUpdateBulkEnquiry(
                        item,
                        currentQty === 0 ? 1 : currentQty,
                        currentPriceLabel,
                        currentCutNote
                      )
                    }
                    className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      currentQty > 0
                        ? 'bg-[#1C1917] text-[#D4AF37] border border-[#D4AF37]/50'
                        : 'bg-[#D4AF37] text-[#0B0A09] hover:bg-[#E5C158]'
                    }`}
                  >
                    {currentQty > 0 ? (
                      <>
                        <Check className="w-3.5 h-3.5 shrink-0" />
                        <span>In Enquiry List ({currentQty})</span>
                      </>
                    ) : (
                      <>
                        <ClipboardList className="w-3.5 h-3.5 shrink-0" />
                        <span>Add to Enquiry List</span>
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Interactive WhatsApp Bulk Order Summary Box */}
        <div className="p-6 sm:p-8 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/30 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
                <FileText className="w-4 h-4" />
                <span>WhatsApp Bulk Meat Enquiry Summary</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F3EB]">
                {selectedBulkList.length > 0
                  ? `${totalBulkCount} Bulk Meat ${
                      totalBulkCount === 1 ? 'Pack' : 'Packs'
                    } Selected for Quotation`
                  : 'Select Bulk Meat Packs Above to Build Your Enquiry'}
              </h3>
            </div>

            {selectedBulkList.length > 0 && (
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenDrawer}
                  className="px-4 py-2.5 text-xs font-semibold text-[#F7F3EB] bg-[#161412] hover:bg-[#1C1917] border border-[#D4AF37]/30 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  Open Combined Order Drawer
                </button>
                <a
                  href={buildBulkWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Send Bulk Enquiry on WhatsApp</span>
                </a>
              </div>
            )}
          </div>

          {selectedBulkList.length > 0 ? (
            <div className="space-y-3">
              {selectedBulkList.map((entry) => (
                <div
                  key={entry.item.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-2.5 px-4 rounded-lg bg-[#161412] border border-white/5 text-xs"
                >
                  <div className="space-y-0.5">
                    <span className="font-semibold text-[#F7F3EB]">
                      <span className="font-mono tabular-nums text-[#D4AF37]">
                        {entry.quantity}x
                      </span>{' '}
                      {entry.item.name}
                    </span>
                    {entry.cutNotes && (
                      <p className="text-[#D6CFC2]/80">Cut Notes: {entry.cutNotes}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-mono tabular-nums text-[#D4AF37]">
                      {entry.customPriceNote}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateBulkEnquiry(
                          entry.item,
                          0,
                          entry.customPriceNote,
                          entry.cutNotes
                        )
                      }
                      className="text-[#D6CFC2]/70 hover:text-[#B93829] underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
              <p className="text-xs text-[#D6CFC2]/75 pt-1">
                * Final availability, actual scale weights, and exact pricing will be confirmed by{' '}
                {BUSINESS_INFO.name} when they reply to your WhatsApp enquiry.
              </p>
            </div>
          ) : (
            <p className="text-sm text-[#D6CFC2]/80">
              No bulk hampers added yet. Use the quantity steppers or{' '}
              <span className="text-[#F7F3EB] font-medium">&ldquo;Add to Enquiry List&rdquo;</span>{' '}
              buttons on any hamper card above to generate your prefilled WhatsApp summary.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
