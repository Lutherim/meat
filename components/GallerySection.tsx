'use client';

import React, {useState, useEffect, useCallback} from 'react';
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Camera,
  Film,
  UploadCloud,
} from 'lucide-react';
import {GALLERY_ITEMS, GalleryPhoto, BUSINESS_INFO, buildWhatsAppUrl} from '@/lib/data';
import ResilientImage from './ResilientImage';

export default function GallerySection() {
  const [activeTab, setActiveTab] = useState<'Sample Gallery' | 'Actual Events & B-Roll'>(
    'Sample Gallery'
  );
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = [
    'All',
    'Chisanyama Grill',
    'Daily Platters',
    'Spit Braai Concept',
    'Butchery Cuts',
  ];

  const filteredPhotos: GalleryPhoto[] =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const handleNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleCloseLightbox();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, handleCloseLightbox, handlePrev, handleNext]);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const actualEventSlots = [
    {
      id: 'slot-event-1',
      type: 'Photograph Slot',
      title: 'On-Site Spit Braai Setup · Seshego & Polokwane Events',
      status: 'Reserved for Verified K.M. Mothupi Event Photography',
      description:
        'Dedicated showcase slot for real customer functions, stainless steel rotisserie setups, and on-site carving photographs supplied by the owner.',
      icon: Camera,
    },
    {
      id: 'slot-event-2',
      type: 'Photograph Slot',
      title: 'Kgoro Street Butchery Counter & Chisanyama Stand',
      status: 'Reserved for Verified Storefront & Grill Photography',
      description:
        'Dedicated slot for authentic storefront, fresh meat display counter, and weekend chisanyama grill photos at 45 Kgoro Street, Seshego-B.',
      icon: Camera,
    },
    {
      id: 'slot-broll-1',
      type: 'Future B-Roll Video Reel (16:9 / 9:16)',
      title: 'Live Spit Braai Rotisserie & Flame Grill B-Roll',
      status: 'Ready for MP4 / WebM B-Roll Video Embed',
      description:
        'Dedicated video slot engineered for high-impact slow-motion flame-grilling, basting, and spit braai carving B-roll clips once filmed on site.',
      icon: Film,
    },
  ];

  return (
    <section
      id="gallery"
      className="py-16 lg:py-24 border-b border-[#D4AF37]/15 bg-[#0B0A09]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D4AF37]">
              <span>05. Visual Showcase</span>
              <span aria-hidden="true">·</span>
              <span>Sample Concept Imagery vs. Actual Business Media</span>
            </div>
            <h2
              className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[#F7F3EB] tracking-tight"
              style={{textWrap: 'balance'}}
            >
              Culinary Gallery &amp; Event Media Archive
            </h2>
            <p className="text-sm sm:text-base text-[#D6CFC2] leading-relaxed">
              We strictly separate illustrative concept photography from actual business
              photographs. Switch between the Sample Food Gallery (with interactive lightbox) and
              the dedicated Actual Spit Braai Event &amp; Future B-Roll section below.
            </p>
          </div>

          {/* Primary Mode Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#141210] border border-[#D4AF37]/25 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('Sample Gallery')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'Sample Gallery'
                  ? 'bg-[#D4AF37] text-[#0B0A09]'
                  : 'text-[#D6CFC2] hover:text-[#F7F3EB]'
              }`}
            >
              Sample Concept Gallery ({GALLERY_ITEMS.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('Actual Events & B-Roll')}
              className={`px-4 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'Actual Events & B-Roll'
                  ? 'bg-[#D4AF37] text-[#0B0A09]'
                  : 'text-[#D6CFC2] hover:text-[#F7F3EB]'
              }`}
            >
              Actual Spit Braai Photos &amp; Future B-Roll
            </button>
          </div>
        </div>

        {activeTab === 'Sample Gallery' ? (
          <div className="space-y-8">
            {/* Category Filter Controls */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setLightboxIndex(null);
                    }}
                    className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-[#1C1917] text-[#D4AF37] border-[#D4AF37]'
                        : 'bg-[#141210] text-[#D6CFC2] border-white/10 hover:border-[#D4AF37]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[#D6CFC2]/80">
                All images below are clearly labelled as illustrative sample photography · Click any
                card to open Lightbox
              </span>
            </div>

            {/* Responsive Photo Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  className="group text-left rounded-xl bg-[#141210] border border-[#D4AF37]/15 hover:border-[#D4AF37]/50 overflow-hidden transition-all duration-150 flex flex-col justify-between cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1917]">
                    <ResilientImage
                      src={photo.image}
                      alt={photo.title}
                      containerClassName="relative w-full h-full"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sampleLabel="Sample Concept Photography · Illustrative Only"
                    />
                    <div className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-[#0B0A09]/80 border border-[#D4AF37]/30 flex items-center justify-center text-[#F7F3EB] group-hover:text-[#D4AF37] transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-5 space-y-2">
                    <div className="text-xs text-[#D4AF37]">
                      {photo.category} · {photo.sourceType}
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-base font-bold text-[#F7F3EB] group-hover:text-[#D4AF37] transition-colors">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-[#D6CFC2]/85 leading-relaxed">
                      {photo.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Dedicated Section for Actual Spit Braai Event Photographs & Future B-Roll Videos */
          <div className="space-y-8">
            <div className="p-6 rounded-xl bg-[#141210] border border-[#D4AF37]/30 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5 max-w-2xl">
                <div className="text-xs font-semibold text-[#D4AF37]">
                  Verified Business Media Architecture
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[#F7F3EB]">
                  Dedicated Repository for Actual Spit Braai Event Photos &amp; On-Site B-Roll
                </h3>
                <p className="text-xs sm:text-sm text-[#D6CFC2] leading-relaxed">
                  To uphold strict authenticity, no stock or AI images are passed off as actual K.M.
                  Mothupi events. These dedicated slots are pre-configured for the owner’s real
                  catering photographs and future video B-roll footage from Seshego and Polokwane.
                </p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BUSINESS_INFO.name}, I would like to share or request actual Spit Braai event photos and catering portfolio details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-[#0B0A09] bg-[#D4AF37] hover:bg-[#E5C158] rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <UploadCloud className="w-4 h-4 shrink-0" />
                <span>Request Actual Event Photos via WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {actualEventSlots.map((slot) => {
                const IconComponent = slot.icon;
                return (
                  <div
                    key={slot.id}
                    className="flex flex-col justify-between p-6 rounded-xl bg-[#141210] border border-dashed border-[#D4AF37]/35 space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="aspect-[16/10] w-full rounded-lg bg-[#0B0A09] border border-white/5 flex flex-col items-center justify-center p-6 text-center space-y-2">
                        <IconComponent className="w-8 h-8 text-[#D4AF37]" />
                        <span className="text-xs font-semibold text-[#F7F3EB]">
                          {slot.type}
                        </span>
                        <span className="text-[11px] text-[#D4AF37]">
                          {slot.status}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB]">
                          {slot.title}
                        </h4>
                        <p className="text-xs text-[#D6CFC2] leading-relaxed">
                          {slot.description}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-white/5 text-[11px] text-[#D6CFC2]/75">
                      Media Status: Pending owner upload of verified event assets
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
        >
          <div className="relative w-full max-w-4xl rounded-xl bg-[#141210] border border-[#D4AF37]/40 overflow-hidden shadow-2xl">
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10">
              <div className="text-xs text-[#D4AF37] font-medium">
                {activePhoto.category} · {activePhoto.sourceType} ({(lightboxIndex ?? 0) + 1} of{' '}
                {filteredPhotos.length})
              </div>
              <button
                type="button"
                onClick={handleCloseLightbox}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0B0A09] text-[#F7F3EB] hover:text-[#D4AF37] border border-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Lightbox Image Viewport */}
            <div className="relative aspect-[16/10] w-full bg-[#0B0A09]">
              <ResilientImage
                src={activePhoto.image}
                alt={activePhoto.title}
                sizes="100vw"
                containerClassName="relative w-full h-full"
                className="object-contain"
                sampleLabel="Illustrative Sample Photography — Not Actual Business Menu/Event Photo"
              />

              {/* Prev / Next Controls */}
              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0B0A09]/85 border border-[#D4AF37]/40 text-[#F7F3EB] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-[#0B0A09]/85 border border-[#D4AF37]/40 text-[#F7F3EB] hover:text-[#D4AF37] flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Lightbox Caption Footer */}
            <div className="p-5 space-y-1.5 bg-[#141210]">
              <h3 className="font-[family-name:var(--font-display)] text-lg font-bold text-[#F7F3EB]">
                {activePhoto.title}
              </h3>
              <p className="text-xs text-[#D6CFC2]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
