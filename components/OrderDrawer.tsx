'use client';

import React, {useState} from 'react';
import {
  X,
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import {BUSINESS_INFO, buildWhatsAppUrl, DailyMealItem, BulkHamperItem} from '@/lib/data';
import {SelectedMealOrder} from './DailyMealsSection';
import {SelectedBulkEnquiry} from './BulkMeatSection';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMeals: Record<string, SelectedMealOrder>;
  onUpdateMealOrder: (item: DailyMealItem, quantity: number, prepChoice: string) => void;
  selectedBulk: Record<string, SelectedBulkEnquiry>;
  onUpdateBulkEnquiry: (
    item: BulkHamperItem,
    quantity: number,
    customPriceNote: string,
    cutNotes: string
  ) => void;
  onClearAll: () => void;
}

export default function OrderDrawer({
  isOpen,
  onClose,
  selectedMeals,
  onUpdateMealOrder,
  selectedBulk,
  onUpdateBulkEnquiry,
  onClearAll,
}: OrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [collectionPreference, setCollectionPreference] = useState<
    'Collection at 45 Kgoro Street' | 'Enquire About Local Delivery'
  >('Collection at 45 Kgoro Street');
  const [orderNotes, setOrderNotes] = useState('');
  const [sentConfirmation, setSentConfirmation] = useState(false);

  if (!isOpen) return null;

  const mealsList = Object.values(selectedMeals).filter((m) => m.quantity > 0);
  const bulkList = Object.values(selectedBulk).filter((b) => b.quantity > 0);
  const totalCount =
    mealsList.reduce((acc, m) => acc + m.quantity, 0) +
    bulkList.reduce((acc, b) => acc + b.quantity, 0);

  const buildCombinedWhatsAppUrl = () => {
    const sections: string[] = [
      `Hello ${BUSINESS_INFO.name}, I would like to submit an *Order & Price Confirmation Enquiry*:`,
    ];

    if (customerName.trim()) {
      sections.push(`\n*Customer Name:* ${customerName.trim()}`);
    }
    sections.push(`*Fulfilment Preference:* ${collectionPreference}`);

    if (mealsList.length > 0) {
      sections.push('\n*--- DAILY MEALS & CHISANYAMA ---*');
      mealsList.forEach((m, idx) => {
        sections.push(
          `${idx + 1}. ${m.quantity}x ${m.item.name} (${m.prepChoice}) — [${
            m.item.samplePriceNote
          }]`
        );
      });
    }

    if (bulkList.length > 0) {
      sections.push('\n*--- BULK MEAT HAMPERS & CUTS ---*');
      bulkList.forEach((b, idx) => {
        const noteText = b.cutNotes ? ` | Cut Notes: ${b.cutNotes}` : '';
        sections.push(
          `${idx + 1}. ${b.quantity}x ${b.item.name} — [Ref: ${b.customPriceNote}${noteText}]`
        );
      });
    }

    if (orderNotes.trim()) {
      sections.push(`\n*Additional Notes:* ${orderNotes.trim()}`);
    }

    sections.push(
      '\nPlease confirm current availability, weights, and final pricing. Thank you!'
    );

    return buildWhatsAppUrl(sections.join('\n'));
  };

  const handleDispatchWhatsApp = () => {
    const url = buildCombinedWhatsAppUrl();
    setSentConfirmation(true);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="WhatsApp Order & Enquiry Tray"
      className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-lg bg-[#141210] border-l border-[#D4AF37]/30 h-full flex flex-col justify-between shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-4 bg-[#0B0A09] border-b border-[#D4AF37]/20 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#D4AF37]" />
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB]">
                WhatsApp Order &amp; Enquiry Tray
              </h2>
              <p className="text-xs text-[#D6CFC2]">
                {totalCount} {totalCount === 1 ? 'item' : 'items'} selected · Final prices
                confirmed by business
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Order Tray"
            className="w-9 h-9 rounded-lg bg-[#141210] border border-white/10 flex items-center justify-center text-[#D6CFC2] hover:text-[#F7F3EB] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {totalCount === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#0B0A09] border border-[#D4AF37]/25 mx-auto flex items-center justify-center text-[#D4AF37]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1.5 max-w-xs mx-auto">
                <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB]">
                  Your Enquiry Tray is Empty
                </h3>
                <p className="text-xs text-[#D6CFC2] leading-relaxed">
                  Select dishes from Daily Meals or packs from Bulk Meat Hampers to build a
                  prefilled WhatsApp order summary.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href="#daily-meals"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-[#0B0A09] bg-[#D4AF37] rounded-lg"
                >
                  Browse Daily Meals
                </a>
                <a
                  href="#bulk-meat"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold text-[#F7F3EB] bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg"
                >
                  Browse Bulk Meat
                </a>
              </div>
            </div>
          ) : (
            <>
              {/* Daily Meals List */}
              {mealsList.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#D4AF37] border-b border-white/10 pb-1.5">
                    Daily Chisanyama Meals ({mealsList.length})
                  </div>
                  {mealsList.map((entry) => (
                    <div
                      key={entry.item.id}
                      className="p-3.5 rounded-lg bg-[#0B0A09] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-[#F7F3EB]">
                          {entry.item.name}
                        </div>
                        <div className="text-[11px] text-[#D6CFC2]">
                          Prep: {entry.prepChoice} · {entry.item.samplePriceNote}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Decrease ${entry.item.name}`}
                          onClick={() =>
                            onUpdateMealOrder(
                              entry.item,
                              Math.max(0, entry.quantity - 1),
                              entry.prepChoice
                            )
                          }
                          className="w-7 h-7 rounded bg-[#141210] border border-white/10 flex items-center justify-center text-[#D6CFC2] hover:text-[#F7F3EB] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-mono tabular-nums text-xs font-bold text-[#F7F3EB]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${entry.item.name}`}
                          onClick={() =>
                            onUpdateMealOrder(
                              entry.item,
                              entry.quantity + 1,
                              entry.prepChoice
                            )
                          }
                          className="w-7 h-7 rounded bg-[#141210] border border-white/10 flex items-center justify-center text-[#D4AF37] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bulk Meat Hampers List */}
              {bulkList.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-[#D4AF37] border-b border-white/10 pb-1.5">
                    Bulk Meat Hampers ({bulkList.length})
                  </div>
                  {bulkList.map((entry) => (
                    <div
                      key={entry.item.id}
                      className="p-3.5 rounded-lg bg-[#0B0A09] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div className="space-y-0.5">
                        <div className="text-xs font-bold text-[#F7F3EB]">
                          {entry.item.name}
                        </div>
                        <div className="text-[11px] text-[#D4AF37] font-mono">
                          {entry.customPriceNote}
                        </div>
                        {entry.cutNotes && (
                          <div className="text-[11px] text-[#D6CFC2]">
                            Notes: {entry.cutNotes}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          aria-label={`Decrease ${entry.item.name}`}
                          onClick={() =>
                            onUpdateBulkEnquiry(
                              entry.item,
                              Math.max(0, entry.quantity - 1),
                              entry.customPriceNote,
                              entry.cutNotes
                            )
                          }
                          className="w-7 h-7 rounded bg-[#141210] border border-white/10 flex items-center justify-center text-[#D6CFC2] hover:text-[#F7F3EB] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-mono tabular-nums text-xs font-bold text-[#F7F3EB]">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase ${entry.item.name}`}
                          onClick={() =>
                            onUpdateBulkEnquiry(
                              entry.item,
                              entry.quantity + 1,
                              entry.customPriceNote,
                              entry.cutNotes
                            )
                          }
                          className="w-7 h-7 rounded bg-[#141210] border border-white/10 flex items-center justify-center text-[#D4AF37] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Customer Details for WhatsApp Summary */}
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div>
                  <label
                    htmlFor="drawer-customer-name"
                    className="block text-xs font-semibold text-[#F7F3EB] mb-1.5"
                  >
                    Your Name (Optional)
                  </label>
                  <input
                    id="drawer-customer-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter your name for the order"
                    className="w-full px-3 py-2 text-xs bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#F7F3EB] mb-1.5">
                    Fulfilment Preference
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {(
                      [
                        'Collection at 45 Kgoro Street',
                        'Enquire About Local Delivery',
                      ] as const
                    ).map((pref) => (
                      <button
                        key={pref}
                        type="button"
                        onClick={() => setCollectionPreference(pref)}
                        className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer ${
                          collectionPreference === pref
                            ? 'bg-[#1C1917] text-[#D4AF37] border-[#D4AF37]'
                            : 'bg-[#0B0A09] text-[#D6CFC2] border-white/10'
                        }`}
                      >
                        {pref}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="drawer-order-notes"
                    className="block text-xs font-semibold text-[#F7F3EB] mb-1.5"
                  >
                    Special Instructions or Preferred Collection Time
                  </label>
                  <textarea
                    id="drawer-order-notes"
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="e.g. Collecting around 14:00, extra spicy chakalaka..."
                    className="w-full px-3 py-2 text-xs bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg text-[#F7F3EB] focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {totalCount > 0 && (
          <div className="p-6 bg-[#0B0A09] border-t border-[#D4AF37]/20 space-y-3">
            <p className="text-[11px] text-[#D6CFC2]/80">
              Final availability, actual scale weights, and pricing are confirmed directly by{' '}
              {BUSINESS_INFO.name} via WhatsApp.
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClearAll}
                aria-label="Clear all selected items"
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-3 text-xs font-medium text-[#D6CFC2] hover:text-[#B93829] bg-[#141210] border border-white/10 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onClick={handleDispatchWhatsApp}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-xs sm:text-sm font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Send Order on WhatsApp ({totalCount})</span>
              </button>
            </div>

            {sentConfirmation && (
              <div className="pt-1 flex items-center gap-2 text-xs text-[#D4AF37]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Opened in WhatsApp ({BUSINESS_INFO.phoneDisplay})</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
