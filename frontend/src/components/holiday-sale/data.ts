export type SingleSerum = {
  slug: string;
  titleLines: string[];
  fullName: string;
  category: string;
  regularPrice: string;
  salePrice: string;
  saleCents: number;
  savingsText: string;
  image: string;
  cardBg: string;
  imgGradientEnd: string;
};

export type BundleItemLine = {
  name: string;
  price: string;
};

export type HolidayBundle = {
  id: string;
  number: string;
  name: string;
  nameLines?: string[];
  subtitle: string;
  badge?: string;
  image: string;
  items: BundleItemLine[];
  regularPrice: string;
  salePrice: string;
  saleCents: number;
  savingsText: string;
  bestValue?: boolean;
};

export type GiftSet = {
  id: string;
  name: string;
  eyebrow: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  headerBg: string;
  ribbonGradient: string;
  items: string[];
  regularPrice: string;
  salePrice: string;
  saleCents: number;
  disclaimer: string;
};

export type SkinCategory = {
  title: string;
  subtitle: string;
  image: string;
  href: string;
  innerGradient: string;
};

export type CalendarDay = {
  month: string;
  day: string;
  weekday: string;
  title: string;
  descLines: string[];
  isNow?: boolean;
  isLastDay?: boolean;
  stripePattern: "a" | "b";
};

export type OfferTerm = {
  icon: string;
  title: string;
  description: string;
};

export type HolidayFaq = {
  question: string;
  answer: string;
};

export const ANNOUNCEMENT_TEXT =
  "The holiday sale runs 12 December – 10 January · Prices include VAT · Delivery extra";

export const SINGLE_SERUMS: SingleSerum[] = [
  {
    slug: "vitamin-c-face-serum",
    titleLines: ["Dermisque 3X Vitamin C Face", "Serum"],
    fullName: "Dermisque 3X Vitamin C Face Serum",
    category: "Face serum",
    regularPrice: "$24.00",
    salePrice: "$14.40",
    saleCents: 1440,
    savingsText: "Save $9.60 · 40% off",
    image: "/holiday-sale/products/vitamin-c-face-serum.webp",
    cardBg: "#FFFAEA",
    imgGradientEnd: "#FFFAEA",
  },
  {
    slug: "lip-serum",
    titleLines: ["Dermisque 3X Lip Serum"],
    fullName: "Dermisque 3X Lip Serum",
    category: "Lip serum",
    regularPrice: "$20.00",
    salePrice: "$12.00",
    saleCents: 1200,
    savingsText: "Save $8.00 · 40% off",
    image: "/holiday-sale/products/lip-serum.webp",
    cardBg: "#FFF8EA",
    imgGradientEnd: "#FFF8EA",
  },
  {
    slug: "skin-brightening-face-serum",
    titleLines: ["Dermisque 3X Skin Brightening", "Face Serum"],
    fullName: "Dermisque 3X Skin Brightening Face Serum",
    category: "Face serum",
    regularPrice: "$28.00",
    salePrice: "$16.80",
    saleCents: 1680,
    savingsText: "Save $11.20 · 40% off",
    image: "/holiday-sale/products/skin-brightening-face-serum.webp",
    cardBg: "#FCF5FF",
    imgGradientEnd: "#FCF5FF",
  },
  {
    slug: "anti-aging-face-serum",
    titleLines: ["Dermisque 3X Anti-Aging Face", "Serum"],
    fullName: "Dermisque 3X Anti-Aging Face Serum",
    category: "Face serum",
    regularPrice: "$26.00",
    salePrice: "$15.60",
    saleCents: 1560,
    savingsText: "Save $10.40 · 40% off",
    image: "/holiday-sale/products/anti-aging-face-serum.webp",
    cardBg: "#F0F8FC",
    imgGradientEnd: "#F0F8FC",
  },
  {
    slug: "skin-hydrating-face-serum",
    titleLines: ["Dermisque 3X Skin Hydrating Face", "Serum"],
    fullName: "Dermisque 3X Skin Hydrating Face Serum",
    category: "Face serum",
    regularPrice: "$26.00",
    salePrice: "$15.60",
    saleCents: 1560,
    savingsText: "Save $10.40 · 40% off",
    image: "/holiday-sale/products/skin-hydrating-face-serum.webp",
    cardBg: "#EEF8FB",
    imgGradientEnd: "#EEF8FB",
  },
  {
    slug: "gluta-glow-face-serum",
    titleLines: ["Dermisque 3X Gluta Glow Face", "Serum"],
    fullName: "Dermisque 3X Gluta Glow Face Serum",
    category: "Face serum",
    regularPrice: "$26.00",
    salePrice: "$15.60",
    saleCents: 1560,
    savingsText: "Save $10.40 · 40% off",
    image: "/holiday-sale/products/gluta-glow-face-serum.webp",
    cardBg: "#FFF4EC",
    imgGradientEnd: "#FFF4EC",
  },
  {
    slug: "aloe-glow-face-serum",
    titleLines: ["Dermisque 3X Aloe Glow Face", "Serum"],
    fullName: "Dermisque 3X Aloe Glow Face Serum",
    category: "Face serum",
    regularPrice: "$24.00",
    salePrice: "$14.40",
    saleCents: 1440,
    savingsText: "Save $9.60 · 40% off",
    image: "/holiday-sale/products/aloe-glow-face-serum.webp",
    cardBg: "#F1F8EC",
    imgGradientEnd: "#F1F8EC",
  },
  {
    slug: "dark-spot-corrector-face-serum",
    titleLines: ["Dermisque 3X Dark Spot Corrector", "Face Serum"],
    fullName: "Dermisque 3X Dark Spot Corrector Face Serum",
    category: "Face serum",
    regularPrice: "$26.00",
    salePrice: "$15.60",
    saleCents: 1560,
    savingsText: "Save $10.40 · 40% off",
    image: "/holiday-sale/products/dark-spot-corrector-face-serum.webp",
    cardBg: "#FFF6E6",
    imgGradientEnd: "#FFF6E6",
  },
  {
    slug: "skin-exfoliating-face-serum",
    titleLines: ["Dermisque 3X Skin Exfoliating", "Face Serum"],
    fullName: "Dermisque 3X Skin Exfoliating Face Serum",
    category: "Face serum",
    regularPrice: "$26.00",
    salePrice: "$15.60",
    saleCents: 1560,
    savingsText: "Save $10.40 · 40% off",
    image: "/holiday-sale/products/skin-exfoliating-face-serum.webp",
    cardBg: "#F2F7EC",
    imgGradientEnd: "#F2F7EC",
  },
  {
    slug: "hair-growth-serum",
    titleLines: ["Dermisque 3X Hair Growth Hair", "Serum"],
    fullName: "Dermisque 3X Hair Growth Hair Serum",
    category: "Hair serum",
    regularPrice: "$28.00",
    salePrice: "$16.80",
    saleCents: 1680,
    savingsText: "Save $11.20 · 40% off",
    image: "/holiday-sale/products/hair-growth-serum.webp",
    cardBg: "#EDF7FB",
    imgGradientEnd: "#EDF7FB",
  },
  {
    slug: "anti-gray-hair-serum",
    titleLines: ["Dermisque 3X Anti Gray Hair", "Serum"],
    fullName: "Dermisque 3X Anti Gray Hair Serum",
    category: "Hair serum",
    regularPrice: "$28.00",
    salePrice: "$16.80",
    saleCents: 1680,
    savingsText: "Save $11.20 · 40% off",
    image: "/holiday-sale/products/anti-gray-hair-serum.webp",
    cardBg: "#F2F2F2",
    imgGradientEnd: "#F2F2F2",
  },
];

export const HOLIDAY_BUNDLES: HolidayBundle[] = [
  {
    id: "holiday-bundle:glow-duo",
    number: "01",
    name: "Glow Duo",
    subtitle: "Vitamin C + Brightening",
    image: "/holiday-sale/bundles/glow-duo.webp",
    items: [
      { name: "3X Vitamin C Face Serum", price: "£24.00" },
      { name: "3X Skin Brightening Face Serum", price: "£28.00" },
    ],
    regularPrice: "£52.00",
    salePrice: "£26.00",
    saleCents: 2600,
    savingsText: "You save £26.00",
  },
  {
    id: "holiday-bundle:lip-glow-duo",
    number: "02",
    name: "Lip & Glow Duo",
    subtitle: "Lip + Gluta Glow",
    image: "/holiday-sale/bundles/lip-glow-duo.webp",
    items: [
      { name: "3X Lip Serum", price: "£20.00" },
      { name: "3X Gluta Glow Face Serum", price: "£26.00" },
    ],
    regularPrice: "£46.00",
    salePrice: "£23.00",
    saleCents: 2300,
    savingsText: "You save £23.00",
  },
  {
    id: "holiday-bundle:even-tone-trio",
    number: "03",
    name: "Even Tone Trio",
    subtitle: "Brightening + Dark Spot + Vitamin C",
    image: "/holiday-sale/bundles/even-tone-trio.webp",
    items: [
      { name: "3X Skin Brightening Face Serum", price: "£28.00" },
      { name: "3X Dark Spot Corrector Face Serum", price: "£26.00" },
      { name: "3X Vitamin C Face Serum", price: "£24.00" },
    ],
    regularPrice: "£78.00",
    salePrice: "£39.00",
    saleCents: 3900,
    savingsText: "You save £39.00",
  },
  {
    id: "holiday-bundle:fresh-skin-trio",
    number: "04",
    name: "Fresh Skin Trio",
    subtitle: "Hydrating + Aloe Glow + Exfoliating",
    image: "/holiday-sale/bundles/fresh-skin-trio.webp",
    items: [
      { name: "3X Skin Hydrating Face Serum", price: "£26.00" },
      { name: "3X Aloe Glow Face Serum", price: "£24.00" },
      { name: "3X Skin Exfoliating Face Serum", price: "£26.00" },
    ],
    regularPrice: "£76.00",
    salePrice: "£38.00",
    saleCents: 3800,
    savingsText: "You save £38.00",
  },
  {
    id: "holiday-bundle:hair-care-duo",
    number: "05",
    name: "Hair Care Duo",
    subtitle: "Hair Growth + Anti Gray",
    image: "/holiday-sale/bundles/hair-care-duo.webp",
    items: [
      { name: "3X Hair Growth Hair Serum", price: "£28.00" },
      { name: "3X Anti Gray Hair Serum", price: "£28.00" },
    ],
    regularPrice: "£56.00",
    salePrice: "£28.00",
    saleCents: 2800,
    savingsText: "You save £28.00",
  },
  {
    id: "holiday-bundle:complete-face-ritual",
    number: "06",
    name: "Complete Face Ritual",
    nameLines: ["Complete Face", "Ritual"],
    subtitle: "5 face serums in one set",
    badge: "BEST VALUE",
    image: "/holiday-sale/bundles/complete-face-ritual.webp",
    items: [
      { name: "3X Vitamin C Face Serum", price: "£24.00" },
      { name: "3X Skin Brightening Face Serum", price: "£28.00" },
      { name: "3X Skin Hydrating Face Serum", price: "£26.00" },
      { name: "3X Dark Spot Corrector Face Serum", price: "£26.00" },
      { name: "3X Skin Exfoliating Face Serum", price: "£26.00" },
    ],
    regularPrice: "£130.00",
    salePrice: "£65.00",
    saleCents: 6500,
    savingsText: "You save £65.00",
    bestValue: true,
  },
];

export const GIFT_SETS: GiftSet[] = [
  {
    id: "holiday-gift:radiance-set",
    name: "The Radiance Set",
    eyebrow: "GIFTABLE SET",
    image: "/holiday-sale/gifts/radiance-set.webp",
    imageWidth: 300,
    imageHeight: 433.55,
    headerBg: "#E9DDF3",
    ribbonGradient: "linear-gradient(0deg, #B3263A 58%, #4D1019 100%)",
    items: [
      "Dermisque 3X Vitamin C Face Serum",
      "Dermisque 3X Skin Brightening Face Serum",
      "Dermisque 3X Skin Hydrating Face Serum",
    ],
    regularPrice: "£78.00",
    salePrice: "£39.00",
    saleCents: 3900,
    disclaimer: "Gift set contents and stock confirmed at checkout. Delivery charged separately.",
  },
  {
    id: "holiday-gift:glow-set",
    name: "The Glow Set",
    eyebrow: "GIFTABLE SET",
    image: "/holiday-sale/gifts/glow-set.webp",
    imageWidth: 290,
    imageHeight: 421,
    headerBg: "#DCEBD3",
    ribbonGradient: "#B3263A",
    items: [
      "Dermisque 3X Aloe Glow Face Serum",
      "Dermisque 3X Lip Serum",
      "Dermisque 3X Anti-Aging Face Serum",
    ],
    regularPrice: "£70.00",
    salePrice: "£35.00",
    saleCents: 3500,
    disclaimer: "Gift set contents and stock confirmed at checkout. Delivery charged separately.",
  },
];

export const SKIN_CATEGORIES: SkinCategory[] = [
  {
    title: "Oily-looking skin",
    subtitle: "A lightweight routine",
    image: "/holiday-sale/skin-types/oily-skin.webp",
    href: "/shop?concern=acne",
    innerGradient: "linear-gradient(135deg, #B0413E 0%, #222222 100%)",
  },
  {
    title: "Dry-feeling skin",
    subtitle: "A comforting routine",
    image: "/holiday-sale/skin-types/dry-skin.webp",
    href: "/shop?concern=dryness",
    innerGradient: "linear-gradient(135deg, #6B5A3A 0%, #222222 100%)",
  },
  {
    title: "Sensitive skin",
    subtitle: "A gentle routine",
    image: "/holiday-sale/skin-types/sensitive-skin.webp",
    href: "/shop",
    innerGradient: "linear-gradient(135deg, #5B57C9 0%, #222222 100%)",
  },
  {
    title: "Radiance",
    subtitle: "A glow-focused ritual",
    image: "/holiday-sale/skin-types/radiance.webp",
    href: "/shop?concern=dull-skin",
    innerGradient: "linear-gradient(135deg, #8A6A3A 0%, #222222 100%)",
  },
];

export const CALENDAR_DAYS: CalendarDay[] = [
  {
    month: "DEC",
    day: "12",
    weekday: "SATURDAY",
    title: "Sale opens",
    descLines: ["40% off serums, 50% off", "bundles and gift sets."],
    isNow: true,
    stripePattern: "a",
  },
  {
    month: "DEC",
    day: "24",
    weekday: "THURSDAY",
    title: "Christmas Eve",
    descLines: ["Delivery cut-offs shown at", "checkout."],
    stripePattern: "b",
  },
  {
    month: "DEC",
    day: "26",
    weekday: "SATURDAY",
    title: "Boxing Day",
    descLines: ["The same holiday prices", "continue."],
    stripePattern: "a",
  },
  {
    month: "JAN",
    day: "1",
    weekday: "FRIDAY",
    title: "New Year",
    descLines: ["Same prices. No new", "countdowns."],
    stripePattern: "b",
  },
  {
    month: "JAN",
    day: "10",
    weekday: "SUNDAY",
    title: "Last day",
    descLines: ["Sale ends 23:59 UK time."],
    isLastDay: true,
    stripePattern: "a",
  },
];

export const OFFER_TERMS: OfferTerm[] = [
  {
    icon: "£",
    title: "Prices",
    description: "Shown in £ and include VAT.",
  },
  {
    icon: "12",
    title: "Offer dates",
    description: "12 December 2026 – 10 January 2027, ending 23:59 UK time.",
  },
  {
    icon: "%",
    title: "Savings",
    description: "Against the real previous selling price, with evidence on file.",
  },
  {
    icon: "✓",
    title: "Eligible products",
    description: "Selected serums and approved bundles and gift sets, while in stock.",
  },
  {
    icon: "→",
    title: "Delivery",
    description: "Charged separately. Christmas cut-off dates confirmed at checkout.",
  },
  {
    icon: "↺",
    title: "Returns",
    description: "Your usual rights apply. See our returns policy.",
  },
  {
    icon: "1",
    title: "One offer",
    description: "Can’t be combined with other codes or offers. No cash alternative.",
  },
  {
    icon: "✦",
    title: "Cosmetics",
    description: "Cosmetic products. No medicinal claims or promised results.",
  },
];

export const HOLIDAY_FAQS: HolidayFaq[] = [
  {
    question: "What if a product sells out?",
    answer:
      "Holiday pricing applies while stock lasts. If an individual serum or gift set sells out during the sale window (12 December 2026 – 10 January 2027), it will be marked unavailable and cannot be substituted with another offer.",
  },
  {
    question: "Are Dermisque serums medicines?",
    answer:
      "No. All Dermisque face, lip, and hair serums are cosmetic skincare and hair care products intended to support appearance and routine care, with no medicinal claims or promised results.",
  },
  {
    question: "Will my order arrive before Christmas?",
    answer:
      "Delivery options and Christmas dispatch cut-off dates are confirmed at checkout based on your delivery address and selected shipping method. Delivery is charged separately.",
  },
];
