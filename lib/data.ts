export interface DailyMealItem {
  id: string;
  name: string;
  category: 'Meals' | 'Braai' | 'Specials';
  description: string;
  samplePriceNote: string;
  image: string;
  prepOptions: string[];
  isSample: boolean;
}

export interface BulkHamperItem {
  id: string;
  name: string;
  category: 'Family Packs' | 'Braai Packs' | 'Bulk Beef' | 'Chicken' | 'Mixed Meat';
  description: string;
  cutsSummary: string;
  editablePriceLabel: string;
  defaultQuantity: number;
  image: string;
  isSample: boolean;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Chisanyama Grill' | 'Daily Platters' | 'Spit Braai Concept' | 'Butchery Cuts';
  caption: string;
  image: string;
  aspectRatio: string;
  sourceType: 'Sample Concept Photography' | 'Actual Business Media Slot';
}

export const BUSINESS_INFO = {
  name: 'K.M. Mothupi Butchery & Chisanyama',
  shortName: 'K.M. Mothupi',
  address: '45 Kgoro Street, Seshego-B, Polokwane, Limpopo, South Africa',
  street: '45 Kgoro Street',
  suburb: 'Seshego-B',
  city: 'Polokwane',
  province: 'Limpopo',
  country: 'South Africa',
  phoneDisplay: '+27 79 967 1691',
  phoneTel: '+27799671691',
  whatsappNumber: '27799671691',
  googleReviewsNote: '4.5 ★ Rating · 95 Google Reviews (Reference — verify before publishing)',
  conceptDisclaimer: 'Unofficial Concept Preview · Sample Menu & Illustrative Photography',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=45+Kgoro+Street+Seshego-B+Polokwane+Limpopo+South+Africa',
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encoded}`;
}

export const INITIAL_DAILY_MEALS: DailyMealItem[] = [
  {
    id: 'meal-chisanyama-combo',
    name: 'Signature Chisanyama Chuck & Wors Meal',
    category: 'Meals',
    description:
      'Sample menu concept: Flame-grilled beef chuck and traditional spiced boerewors served hot off the coals with classic white pap and house chakalaka relish.',
    samplePriceNote: 'Placeholder: R -- (Owner to Confirm)',
    image: '/images/daily_meal_platter.jpg',
    prepOptions: ['Pap & Chakalaka', 'Pap & Spinach/Morogo (Subject to Availability)', 'Meat Only'],
    isSample: true,
  },
  {
    id: 'meal-quarter-chicken',
    name: 'Flame-Grilled Quarter Chicken & Pap',
    category: 'Meals',
    description:
      'Sample menu concept: Marinated chicken quarter grilled over hardwood embers, paired with warm pap and tangy tomato-onion gravy or spicy chakalaka.',
    samplePriceNote: 'Placeholder: R -- (Owner to Confirm)',
    image: '/images/braai_special_ribs.jpg',
    prepOptions: ['Mild Herb Basting', 'Peri-Peri Flame Basting', 'Lemon & Black Pepper'],
    isSample: true,
  },
  {
    id: 'braai-tbone-wors',
    name: 'Charcoal T-Bone Steak & Boerewors Cut',
    category: 'Braai',
    description:
      'Sample menu concept: Freshly cut butchery T-bone steak and thick traditional boerewors coil seasoned with coarse salt and braai spice, grilled to order.',
    samplePriceNote: 'Placeholder: R -- (Owner to Confirm)',
    image: '/images/hero_chisanyama_grill.jpg',
    prepOptions: ['Medium-Well with Braai Spice', 'Well-Done Classic Chisanyama', 'With Pap & Relish'],
    isSample: true,
  },
  {
    id: 'braai-pork-lamb-chops',
    name: 'Artisanal Braai Chops & Wors Selection',
    category: 'Braai',
    description:
      'Sample menu concept: Seasoned chops and traditional boerewors flame-seared over glowing coals for smoky chisanyama character.',
    samplePriceNote: 'Placeholder: R -- (Owner to Confirm)',
    image: '/images/hero_chisanyama_grill.jpg',
    prepOptions: ['Traditional Coarse Salt & Herb', 'Sticky BBQ Braai Glaze', 'Peri-Peri Rub'],
    isSample: true,
  },
  {
    id: 'special-shared-platter',
    name: 'Seshego Sharing Chisanyama Board',
    category: 'Specials',
    description:
      'Sample menu concept: Generous mixed grill selection featuring beef cuts, boerewors, flame-grilled chicken pieces, and traditional sides for sharing.',
    samplePriceNote: 'Placeholder: R -- (Owner to Confirm)',
    image: '/images/daily_meal_platter.jpg',
    prepOptions: ['Standard Sharing Board', 'Extra Chakalaka & Pap', 'Custom Spice Selection'],
    isSample: true,
  },
  {
    id: 'special-ribs-wings',
    name: 'Glazed Short Ribs & Flame Wings Combo',
    category: 'Specials',
    description:
      'Sample menu concept: Flame-seared basted beef short ribs paired with charred chicken wings and house relish.',
    samplePriceNote: 'Placeholder: R -- (Owner to Confirm)',
    image: '/images/braai_special_ribs.jpg',
    prepOptions: ['Smoky Basting Glaze', 'Hot Peri-Peri Glaze', 'With Pap & Gravy'],
    isSample: true,
  },
];

export const INITIAL_BULK_HAMPERS: BulkHamperItem[] = [
  {
    id: 'bulk-family-monthly',
    name: 'Month-End Family Butchery Hamper',
    category: 'Family Packs',
    description:
      'Curated household selection of everyday beef stewing cuts, mince, traditional boerewors, and chicken portions tailored to your family budget.',
    cutsSummary: 'Custom combination · Final weights & pricing confirmed by butchery',
    editablePriceLabel: 'Price TBC on Enquiry',
    defaultQuantity: 1,
    image: '/images/bulk_meat_butcher_pack.jpg',
    isSample: true,
  },
  {
    id: 'bulk-weekend-braai',
    name: 'Seshego Weekend Braai Master Pack',
    category: 'Braai Packs',
    description:
      'Ready-for-the-coals assortment featuring butcher-cut steaks, traditional spiral boerewors, marinated chicken pieces, and braai chops.',
    cutsSummary: 'Braai assortment · Final weights & pricing confirmed by butchery',
    editablePriceLabel: 'Price TBC on Enquiry',
    defaultQuantity: 1,
    image: '/images/hero_chisanyama_grill.jpg',
    isSample: true,
  },
  {
    id: 'bulk-beef-selection',
    name: 'Bulk Fresh Beef Cuts & Boerewors Pack',
    category: 'Bulk Beef',
    description:
      'Freshly prepared beef chuck, brisket, T-bone or stewing beef selections packed to order for home freezers, stokvels, or family functions.',
    cutsSummary: 'Fresh beef selection · Cut thickness & weight packed to customer order',
    editablePriceLabel: 'Price TBC on Enquiry',
    defaultQuantity: 1,
    image: '/images/bulk_meat_butcher_pack.jpg',
    isSample: true,
  },
  {
    id: 'bulk-chicken-catering',
    name: 'Bulk Chicken Portions & Braai Pack',
    category: 'Chicken',
    description:
      'Bulk chicken quarters, drumsticks, wings, or whole bird selections ideal for household stocking, community catering, or weekend braais.',
    cutsSummary: 'Poultry bulk selection · Availability & weight confirmed on WhatsApp',
    editablePriceLabel: 'Price TBC on Enquiry',
    defaultQuantity: 1,
    image: '/images/braai_special_ribs.jpg',
    isSample: true,
  },
  {
    id: 'bulk-mixed-function',
    name: 'Mixed Function & Stokvel Meat Hamper',
    category: 'Mixed Meat',
    description:
      'Flexible bulk combination of beef, boerewors, and poultry prepared for family gatherings, celebrations, or cooperative group orders in Polokwane.',
    cutsSummary: 'Custom mixed bulk order · Quoted directly per cut & specification',
    editablePriceLabel: 'Price TBC on Enquiry',
    defaultQuantity: 1,
    image: '/images/daily_meal_platter.jpg',
    isSample: true,
  },
  {
    id: 'bulk-boerewors-special',
    name: 'Traditional Butchery Boerewors Bulk Rolls',
    category: 'Braai Packs',
    description:
      'Freshly spiced boerewors coils crafted for chisanyama grills, catering events, and family braais.',
    cutsSummary: 'Bulk boerewors · Ordered by custom requirement',
    editablePriceLabel: 'Price TBC on Enquiry',
    defaultQuantity: 1,
    image: '/images/hero_chisanyama_grill.jpg',
    isSample: true,
  },
];

export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: 'gal-1',
    title: 'Hardwood Ember Chisanyama Grill',
    category: 'Chisanyama Grill',
    caption:
      'Illustrative Sample Photography — T-bone steak, traditional spiral boerewors, and chops searing over hardwood coals.',
    image: '/images/hero_chisanyama_grill.jpg',
    aspectRatio: '16:9',
    sourceType: 'Sample Concept Photography',
  },
  {
    id: 'gal-2',
    title: 'Traditional Chisanyama Platter with Pap & Chakalaka',
    category: 'Daily Platters',
    caption:
      'Illustrative Sample Photography — Flame-grilled meat cuts served with fluffy white pap and spicy chakalaka relish.',
    image: '/images/daily_meal_platter.jpg',
    aspectRatio: '4:3',
    sourceType: 'Sample Concept Photography',
  },
  {
    id: 'gal-3',
    title: 'Whole Lamb Spit Braai Rotisserie Concept',
    category: 'Spit Braai Concept',
    caption:
      'Illustrative Sample Photography — Golden herb-basted spit roast over glowing charcoal embers for private and corporate functions.',
    image: '/images/spit_braai_roast.jpg',
    aspectRatio: '4:3',
    sourceType: 'Sample Concept Photography',
  },
  {
    id: 'gal-4',
    title: 'Master Butcher Fresh Cut & Hamper Display',
    category: 'Butchery Cuts',
    caption:
      'Illustrative Sample Photography — Marbled steaks, boerewors coils, and fresh poultry cuts prepared for bulk hampers.',
    image: '/images/bulk_meat_butcher_pack.jpg',
    aspectRatio: '4:3',
    sourceType: 'Sample Concept Photography',
  },
  {
    id: 'gal-5',
    title: 'Glazed Short Ribs & Peri-Peri Wings',
    category: 'Chisanyama Grill',
    caption:
      'Illustrative Sample Photography — Caramelized flame-seared ribs and wings off the cast-iron grill.',
    image: '/images/braai_special_ribs.jpg',
    aspectRatio: '4:3',
    sourceType: 'Sample Concept Photography',
  },
];

export const SPIT_BRAAI_MEAT_OPTIONS = [
  'Whole Lamb on the Spit',
  'Spit-Roasted Beef Cuts',
  'Flame-Grilled Chicken Quarters',
  'Traditional Butchery Boerewors',
  'Pap, Chakalaka & Traditional Gravy Sides',
  'On-Site Braai Master & Carving Service',
];

export const SPIT_BRAAI_EVENT_TYPES = [
  'Birthday',
  'Wedding',
  'Corporate',
  'Family Gathering',
  'Other',
] as const;
