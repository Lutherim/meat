'use client';

import React, {useState} from 'react';
import {
  Plus,
  Minus,
  MessageCircle,
  Edit3,
  Check,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import {
  DailyMealItem,
  INITIAL_DAILY_MEALS,
  BUSINESS_INFO,
  buildWhatsAppUrl,
} from '@/lib/data';
import ResilientImage from './ResilientImage';

export interface SelectedMealOrder {
  item: DailyMealItem;
  quantity: number;
  prepChoice: string;
}

interface DailyMealsSectionProps {
  selectedMeals: Record<string, SelectedMealOrder>;
  onUpdateMealOrder: (item: DailyMealItem, quantity: number, prepChoice: string) => void;
  onOpenDrawer: () => void;
}

export default function DailyMealsSection({
  selectedMeals,
  onUpdateMealOrder,
  onOpenDrawer,
}: DailyMealsSectionProps) {
  const [menuItems, setMenuItems] = useState<DailyMealItem[]>(INITIAL_DAILY_MEALS);
  const [activeCategory, setActiveCategory] = useState<'All' | 'Meals' | 'Braai' | 'Specials'>(
    'All'
  );
  const [isEditMode, setIsEditMode] = useState(false);
  const [prepSelections, setPrepSelections] = useState<Record<string, string>>({});

  const categories: Array<'All' | 'Meals' | 'Braai' | 'Specials'> = [
    'All',
    'Meals',
    'Braai',
    'Specials',
  ];

  const filteredItems =
    activeCategory === 'All'
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  const handleFieldChange = (
    id: string,
    field: 'name' | 'description' | 'samplePriceNote',
    value: string
  ) => {
    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? {...item, [field]: value} : item))
    );
  };

  const handleResetMenu = () => {
    setMenuItems(INITIAL_DAILY_MEALS);
    setIsEditMode(false);
  };

  const getPrepChoice = (item: DailyMealItem) => {
    return (
      selectedMeals[item.id]?.prepChoice ||
      prepSelections[item.id] ||
      item.prepOptions[0]
    );
  };

  const handlePrepChange = (item: DailyMealItem, newPrep: string) => {
    setPrepSelections((prev) => ({...prev, [item.id]: newPrep}));
    const existingQty = selectedMeals[item.id]?.quantity || 0;
    if (existingQty > 0) {
      onUpdateMealOrder(item, existingQty, newPrep);
    }
  };

  const selectedMealsList = Object.values(selectedMeals).filter((m) => m.quantity > 0);
  const totalSelectedMealsCount = selectedMealsList.reduce((acc, m) => acc + m.quantity, 0);

  const buildDirectDailyMealWhatsApp = () => {
    const lines = selectedMealsList.map(
      (entry, idx) =>
        `${idx + 1}. ${entry.quantity}x ${entry.item.name} (${entry.prepChoice}) — [${entry.item.samplePriceNote}]`
    );
    const message = [
      `Hello ${BUSINESS_INFO.name}, I would like to place a *Daily Meals Order / Enquiry*:`,
      '',
      ...lines,
      '',
      'Please confirm today’s menu availability and final total price. Thank you!',
    ].join('\n');
    return buildWhatsAppUrl(message);
  };

  return (
    <section
      id="daily-meals"
      className="py-16 lg:py-24 border-b border-[#D4AF37]/15 bg-[#0B0A09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
              <span>01. Daily Chisanyama Kitchen</span>
              <span aria-hidden="true">·</span>
              <span>Sample Menu Concept</span>
              <span aria-hidden="true">·</span>
              <span>Placeholder Prices Pending Owner Confirmation</span>
            </div>
            <h2
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F7F3EB] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Daily Meals &amp; Flame-Grilled Chisanyama
            </h2>
            <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">
              Select your preferred flame-grilled meals, braai cuts, and traditional sides to build
              a direct WhatsApp order. All menu descriptions and placeholder prices below are
              editable for owner preview and confirmation.
            </p>
          </div>

          {/* Interactive Filter Controls + Owner Menu Editor Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter Daily Meals by Category"
              className="inline-flex items-center gap-1 p-1 bg-[#141210] border border-[#D4AF37]/20 rounded-lg"
            >
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeCategory === cat
                      ? 'bg-[#D4AF37] text-[#0B0A09]'
                      : 'text-[#D6CFC2] hover:text-[#F7F3EB]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setIsEditMode((prev) => !prev)}
              className={`inline-flex items-center gap-2 px-3.5 py-2.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isEditMode
                  ? 'bg-[#D96B27] text-[#0B0A09] border-[#D96B27]'
                  : 'bg-[#141210] text-[#D4AF37] border-[#D4AF37]/30 hover:border-[#D4AF37]'
              }`}
            >
              {isEditMode ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Done Editing Menu</span>
                </>
              ) : (
                <>
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Edit Sample Menu</span>
                </>
              )}
            </button>

            {isEditMode && (
              <button
                type="button"
                onClick={handleResetMenu}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-[#D6CFC2] hover:text-[#F7F3EB] bg-[#1C1917] rounded-lg border border-white/10 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Sample Menu Transparency Banner */}
        <div className="p-4 rounded-xl bg-[#141210] border border-[#D4AF37]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#D6CFC2]">
          <div>
            <span className="font-semibold text-[#D4AF37]">Sample Menu &amp; Price Notice:</span>{' '}
            Menu items and prices shown here are illustrative placeholders until confirmed by K.M.
            Mothupi Butchery &amp; Chisanyama. Click{' '}
            <span className="text-[#F7F3EB] font-medium">&ldquo;Edit Sample Menu&rdquo;</span> to
            test custom dish names or placeholder prices before sending via WhatsApp.
          </div>
          {totalSelectedMealsCount > 0 && (
            <button
              type="button"
              onClick={onOpenDrawer}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View {totalSelectedMealsCount} selected in Order Tray</span>
            </button>
          )}
        </div>

        {/* Product Grid: 3 Columns on Desktop, 2 on Tablet */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredItems.map((item) => {
            const currentQty = selectedMeals[item.id]?.quantity || 0;
            const currentPrep = getPrepChoice(item);

            const singleItemWhatsAppUrl = buildWhatsAppUrl(
              `Hello ${BUSINESS_INFO.name}, I would like to enquire/order from your Daily Meals menu:\n\n• ${
                currentQty > 0 ? currentQty : 1
              }x ${item.name} (${currentPrep})\n• Reference Price Label: ${
                item.samplePriceNote
              }\n\nPlease confirm today's availability and actual price.`
            );

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-xl bg-[#141210] border border-[#D4AF37]/15 hover:border-[#D4AF37]/40 overflow-hidden transition-all duration-150"
              >
                <div>
                  {/* 4:3 Image Frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1917]">
                    <ResilientImage
                      src={item.image}
                      alt={item.name}
                      containerClassName="relative w-full h-full"
                      className="object-cover group-hover:scale-[1.02] transition-transform duration-300"
                      sampleLabel="Sample Menu Photography · Illustrative Concept"
                    />
                  </div>

                  {/* Card Content */}
                  <div className="p-6 space-y-4">
                    {/* Clean Unboxed Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs text-[#D4AF37]">
                      <span>{item.category} · Sample Concept Item</span>
                      <span className="font-mono tabular-nums text-[#D96B27]">
                        {item.samplePriceNote}
                      </span>
                    </div>

                    {isEditMode ? (
                      <div className="space-y-3 pt-1">
                        <div>
                          <label
                            htmlFor={`meal-name-${item.id}`}
                            className="block text-[11px] text-[#D6CFC2] mb-1"
                          >
                            Editable Meal Title
                          </label>
                          <input
                            id={`meal-name-${item.id}`}
                            type="text"
                            value={item.name}
                            onChange={(e) => handleFieldChange(item.id, 'name', e.target.value)}
                            className="w-full px-3 py-2 text-sm bg-[#0B0A09] border border-[#D4AF37]/40 rounded-lg text-[#F7F3EB] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`meal-price-${item.id}`}
                            className="block text-[11px] text-[#D6CFC2] mb-1"
                          >
                            Editable Placeholder Price / Note
                          </label>
                          <input
                            id={`meal-price-${item.id}`}
                            type="text"
                            value={item.samplePriceNote}
                            onChange={(e) =>
                              handleFieldChange(item.id, 'samplePriceNote', e.target.value)
                            }
                            className="w-full px-3 py-2 text-xs font-mono bg-[#0B0A09] border border-[#D4AF37]/40 rounded-lg text-[#D4AF37] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`meal-desc-${item.id}`}
                            className="block text-[11px] text-[#D6CFC2] mb-1"
                          >
                            Editable Description
                          </label>
                          <textarea
                            id={`meal-desc-${item.id}`}
                            rows={2}
                            value={item.description}
                            onChange={(e) =>
                              handleFieldChange(item.id, 'description', e.target.value)
                            }
                            className="w-full px-3 py-2 text-xs bg-[#0B0A09] border border-[#D4AF37]/40 rounded-lg text-[#D6CFC2] focus:outline-none focus:border-[#D4AF37]"
                          />
                        </div>
                      </div>
                    ) : (
                      <>
                        <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB] leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-sm text-[#D6CFC2] leading-relaxed">
                          {item.description}
                        </p>
                      </>
                    )}

                    {/* Preparation Option Selector */}
                    <div className="pt-2">
                      <label
                        htmlFor={`prep-${item.id}`}
                        className="block text-xs font-medium text-[#D6CFC2] mb-1.5"
                      >
                        Preparation &amp; Side Preference
                      </label>
                      <select
                        id={`prep-${item.id}`}
                        value={currentPrep}
                        onChange={(e) => handlePrepChange(item, e.target.value)}
                        className="w-full px-3 py-2 text-xs bg-[#0B0A09] border border-[#D4AF37]/25 rounded-lg text-[#F7F3EB] focus:outline-none focus:border-[#D4AF37]"
                      >
                        {item.prepOptions.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Card Footer: Quantity Stepper + WhatsApp Order Action */}
                <div className="px-6 pb-6 pt-3 border-t border-white/5 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    {/* Quantity Controls */}
                    <div className="inline-flex items-center bg-[#0B0A09] border border-[#D4AF37]/30 rounded-lg p-1">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.name}`}
                        onClick={() =>
                          onUpdateMealOrder(item, Math.max(0, currentQty - 1), currentPrep)
                        }
                        className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D6CFC2] hover:text-[#F7F3EB] hover:bg-[#1C1917] transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center font-mono tabular-nums text-xs font-semibold text-[#F7F3EB]">
                        {currentQty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.name}`}
                        onClick={() => onUpdateMealOrder(item, currentQty + 1, currentPrep)}
                        className="w-8 h-8 inline-flex items-center justify-center rounded text-[#D4AF37] hover:bg-[#1C1917] transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Add / Update Button */}
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateMealOrder(item, currentQty === 0 ? 1 : currentQty, currentPrep)
                      }
                      className={`flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        currentQty > 0
                          ? 'bg-[#1C1917] text-[#D4AF37] border border-[#D4AF37]/50'
                          : 'bg-[#D4AF37] text-[#0B0A09] hover:bg-[#E5C158]'
                      }`}
                    >
                      <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {currentQty > 0 ? `In Order (${currentQty})` : 'Select for Order'}
                      </span>
                    </button>
                  </div>

                  {/* Direct Instant WhatsApp Link for this item */}
                  <a
                    href={singleItemWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 text-xs font-medium text-[#D6CFC2] hover:text-[#D4AF37] bg-[#0B0A09]/60 hover:bg-[#0B0A09] rounded-lg border border-white/5 transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                    <span>Enquire This Dish on WhatsApp</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Selected Daily Meals Summary Bar */}
        {selectedMealsList.length > 0 && (
          <div className="p-6 rounded-xl bg-[#141210] border border-[#D4AF37]/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#D4AF37]">
                Daily Meal Selection Ready ({totalSelectedMealsCount}{' '}
                {totalSelectedMealsCount === 1 ? 'Item' : 'Items'})
              </div>
              <p className="text-xs text-[#D6CFC2]">
                {selectedMealsList
                  .map((m) => `${m.quantity}x ${m.item.name} (${m.prepChoice})`)
                  .join(' · ')}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenDrawer}
                className="px-4 py-2.5 text-xs font-semibold text-[#F7F3EB] bg-[#1C1917] hover:bg-[#26221F] border border-[#D4AF37]/30 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Review Full Order Tray
              </button>
              <a
                href={buildDirectDailyMealWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Send Daily Meal Order on WhatsApp</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
