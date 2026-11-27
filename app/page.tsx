'use client';

import React, {useState} from 'react';
import {DailyMealItem, BulkHamperItem} from '@/lib/data';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import DailyMealsSection, {SelectedMealOrder} from '@/components/DailyMealsSection';
import BulkMeatSection, {SelectedBulkEnquiry} from '@/components/BulkMeatSection';
import SpitBraaiCalculator from '@/components/SpitBraaiCalculator';
import AboutSection from '@/components/AboutSection';
import GallerySection from '@/components/GallerySection';
import LocationContactSection from '@/components/LocationContactSection';
import OrderDrawer from '@/components/OrderDrawer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import Footer from '@/components/Footer';

export default function HomePage() {
  const [selectedMeals, setSelectedMeals] = useState<Record<string, SelectedMealOrder>>({});
  const [selectedBulk, setSelectedBulk] = useState<Record<string, SelectedBulkEnquiry>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleUpdateMealOrder = (
    item: DailyMealItem,
    quantity: number,
    prepChoice: string
  ) => {
    setSelectedMeals((prev) => {
      if (quantity <= 0) {
        const next = {...prev};
        delete next[item.id];
        return next;
      }
      return {
        ...prev,
        [item.id]: {
          item,
          quantity,
          prepChoice,
        },
      };
    });
  };

  const handleUpdateBulkEnquiry = (
    item: BulkHamperItem,
    quantity: number,
    customPriceNote: string,
    cutNotes: string
  ) => {
    setSelectedBulk((prev) => {
      if (quantity <= 0) {
        const next = {...prev};
        delete next[item.id];
        return next;
      }
      return {
        ...prev,
        [item.id]: {
          item,
          quantity,
          customPriceNote,
          cutNotes,
        },
      };
    });
  };

  const handleClearAll = () => {
    setSelectedMeals({});
    setSelectedBulk({});
  };

  const totalMealsCount = Object.values(selectedMeals).reduce(
    (sum, entry) => sum + entry.quantity,
    0
  );
  const totalBulkCount = Object.values(selectedBulk).reduce(
    (sum, entry) => sum + entry.quantity,
    0
  );
  const totalItemsCount = totalMealsCount + totalBulkCount;

  return (
    <div className="min-h-screen flex flex-col bg-[#0B0A09] text-[#F7F3EB]">
      <Navbar
        totalItemsCount={totalItemsCount}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <main className="flex-1">
        <HeroSection />

        <DailyMealsSection
          selectedMeals={selectedMeals}
          onUpdateMealOrder={handleUpdateMealOrder}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <BulkMeatSection
          selectedBulk={selectedBulk}
          onUpdateBulkEnquiry={handleUpdateBulkEnquiry}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <SpitBraaiCalculator />

        <AboutSection />

        <GallerySection />

        <LocationContactSection />
      </main>

      <Footer />

      <FloatingWhatsApp
        totalItemsCount={totalItemsCount}
        onOpenDrawer={() => setDrawerOpen(true)}
      />

      <OrderDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedMeals={selectedMeals}
        onUpdateMealOrder={handleUpdateMealOrder}
        selectedBulk={selectedBulk}
        onUpdateBulkEnquiry={handleUpdateBulkEnquiry}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
