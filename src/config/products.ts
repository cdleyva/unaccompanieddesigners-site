export type ProductStatus = "coming-soon" | "live" | "in-development";

/**
 * Every raw hex on this site lives in this file, inside a `palette`.
 * Components read colors from here and never hardcode one.
 *
 * `paletteStatus: "pending"` means the product has no visual identity yet.
 * Those cards render in the studio's own tokens instead of an invented
 * palette — an honestly unfinished card, not filler.
 */
export type ProductPalette = {
  /** Card background = the product's own canvas color. */
  canvas: string;
  /** The mock-UI preview block at the top of the card. */
  preview: {
    bg: string;
    border: string;
    title: string;
    titleColor: string;
    sub: string | null;
    subColor: string;
    pill: string | null;
    pillBg: string;
    pillColor: string;
  };
  nameColor: string;
  descriptorColor: string;
  actionBg: string;
  actionText: string;
};

export type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  /** One line, shown under the name on the card. */
  descriptor: string;
  description: string;
  accentColor: string | null;
  palette: ProductPalette | null;
  paletteStatus: "confirmed" | "pending";
  logo: string;
  screenshots: { src: string; alt: string }[];
  platforms: string[];
  appStoreUrl: string;
  playStoreUrl: string;
  legal: {
    privacy: string;
    terms: string;
    emergencyDisclaimer?: string;
    deleteAccount?: string;
  };
  status: ProductStatus;
  /**
   * Whether the card and footer link through to this app's own page.
   * false = listed but not navigable, for an app that is not launched yet.
   * The route still exists; it is simply not advertised and is noindexed.
   */
  pageEnabled: boolean;
};

// Adding a new app = add one entry here. Nothing else needs to change.
export const products: Product[] = [
  {
    id: "rooted-and-remedied",
    name: "Rooted & Remedied",
    category: "Health & Wellness",
    tagline: "Natural remedies and herbal wellness, organized.",
    descriptor: "A heritage field guide to traditional remedies.",
    description:
      "Rooted & Remedied helps you build and keep track of natural remedies — save favorites, manage a pantry of made remedies and on-hand ingredients, and organize everything into collections.",
    accentColor: "#4F6F43",
    // Cream & Forest. Flat only — no gradients, no shadows, no textures.
    // #656C53 is the lightest text permitted on this canvas.
    palette: {
      canvas: "#F5F1E8",
      preview: {
        bg: "#FCFAF4",
        border: "#E4DECF",
        title: "Elderberry syrup",
        titleColor: "#283021",
        sub: "Fresh · 18 days left",
        subColor: "#656C53",
        pill: null,
        pillBg: "#FCFAF4",
        pillColor: "#515845",
      },
      nameColor: "#283021",
      descriptorColor: "#515845",
      actionBg: "#4F6F43",
      actionText: "#FFFFFF",
    },
    paletteStatus: "confirmed",
    logo: "/logos/rooted-and-remedied.png", // PLACEHOLDER — replace with real logo
    screenshots: [
      { src: "/screenshots/rr-home.webp", alt: "Rooted & Remedied home screen with search, symptom browsing and featured remedies" },
      { src: "/screenshots/rr-library.webp", alt: "Rooted & Remedied remedy library filtered by herb, symptom or ingredient" },
      { src: "/screenshots/rr-ingredients.webp", alt: "Rooted & Remedied My Ingredients screen showing which remedies can be made from ingredients on hand" },
      { src: "/screenshots/rr-pantry.webp", alt: "Rooted & Remedied pantry tracking freshness and expiry of made remedies" },
      { src: "/screenshots/rr-favorites.webp", alt: "Rooted & Remedied favorites and collections of saved remedies" },
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/rooted-and-remedied/privacy",
      terms: "/products/rooted-and-remedied/terms",
      deleteAccount: "/products/rooted-and-remedied/delete-account",
    },
    status: "coming-soon",
    pageEnabled: true,
  },
  {
    id: "emberwatch",
    name: "EmberWatch",
    category: "Personal Safety",
    tagline: "Personal safety check-ins that reach the people who matter.",
    descriptor: "Personal safety check-ins that reach the people who matter.",
    description:
      "EmberWatch is a personal safety and wellness check-in app. Schedule check-ins, share status with trusted contacts, and trigger emergency alerts. Higher tiers can escalate to emergency services.",
    accentColor: "#B55400",
    // Inverted Fusion: a light card on a dark canvas, deliberately.
    // #E07010 is banned outright; its gold #F5C547 collides with the
    // studio brand gold and must never appear on this site.
    palette: {
      canvas: "#2C2520",
      preview: {
        bg: "#F5F0E8",
        border: "#D8CEBF",
        title: "Check-in due soon",
        titleColor: "#1C1510",
        sub: null,
        subColor: "#1C1510",
        pill: "20 min",
        pillBg: "#F5E6C8",
        pillColor: "#7A4500",
      },
      nameColor: "#F5F0E8",
      descriptorColor: "#C8B89A",
      actionBg: "#B55400",
      actionText: "#FFFFFF",
    },
    paletteStatus: "confirmed",
    logo: "/logos/emberwatch.png", // PLACEHOLDER
    screenshots: [
      { src: "/screenshots/ew-1-home.webp", alt: "Ember Watch home screen showing the day's check-ins" },
      { src: "/screenshots/ew-2-new-check-in.webp", alt: "Ember Watch screen for setting a check-in" },
      { src: "/screenshots/ew-3-reminder.webp", alt: "Ember Watch check-in reminder notification on the phone" },
      { src: "/screenshots/ew-4-calendar.webp", alt: "Ember Watch calendar view of upcoming check-ins" },
      { src: "/screenshots/ew-5-history.webp", alt: "Ember Watch history of past check-ins" },
      { src: "/screenshots/ew-6-export.webp", alt: "Ember Watch export of check-in records as PDF or CSV" },
      { src: "/screenshots/ew-7-medical.webp", alt: "Ember Watch optional medical details behind a safety PIN" },
      { src: "/screenshots/ew-8-large-text.webp", alt: "Ember Watch with large text turned on for easier reading" },
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/emberwatch/privacy",
      terms: "/products/emberwatch/terms",
      emergencyDisclaimer: "/products/emberwatch/emergency-disclaimer",
      deleteAccount: "/products/emberwatch/delete-account",
    },
    status: "coming-soon",
    pageEnabled: false,
  },
  {
    id: "cornerstone",
    name: "Cornerstone",
    category: "Education",
    tagline: "Homeschool management, from curriculum to compliance.",
    descriptor: "Homeschool management, from curriculum to compliance.",
    description:
      "Cornerstone helps homeschooling families plan curriculum, track schedules and attendance, stay on top of state compliance, and connect with tutors and evaluators — all in one place.",
    accentColor: "#127C71",
    // Teal & Coral. No beige or sandy fills. Its purple #534AB7 is
    // reserved for in-app student achievements and never appears here.
    palette: {
      canvas: "#FBFAF8",
      preview: {
        bg: "#DCEFEC",
        border: "#DCEFEC",
        title: "On track",
        titleColor: "#0F6E56",
        sub: "142 of 180 days logged",
        subColor: "#5E6E70",
        pill: null,
        pillBg: "#DCEFEC",
        pillColor: "#0F6E56",
      },
      nameColor: "#1E2A32",
      descriptorColor: "#5E6E70",
      actionBg: "#127C71",
      actionText: "#FFFFFF",
    },
    paletteStatus: "confirmed",
    logo: "/logos/cornerstone.png", // PLACEHOLDER
    screenshots: [], // add real captures here; the page shows "Screenshots coming soon." until then
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/cornerstone/privacy",
      terms: "/products/cornerstone/terms",
    },
    status: "coming-soon",
    pageEnabled: false,
  },
  {
    id: "leap-and-burrow",
    name: "Leap and Burrow",
    category: "Farm",
    tagline: "Everything farm. In development.",
    descriptor: "Everything farm. In development.",
    description:
      "Leap and Burrow is our farm app — animals, breeding records, feed, tasks and the day-to-day of running a smallholding. It is early in development and does not have a visual identity yet.",
    // No palette exists yet. Nothing is invented here: the card renders in
    // the studio's own tokens until a real identity is designed.
    accentColor: null,
    palette: null,
    paletteStatus: "pending",
    logo: "", // PLACEHOLDER
    screenshots: [],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/leap-and-burrow/privacy",
      terms: "/products/leap-and-burrow/terms",
    },
    status: "coming-soon",
    pageEnabled: false,
  },
];

export const getProduct = (id?: string) => products.find((p) => p.id === id);

export const isPlaceholderUrl = (url: string) => url.endsWith("_PLACEHOLDER");

/* ------------------------------------------------------------------ *
 * Centralized admin console — product registry
 *
 * Adding a fifth product, or replacing a placeholder palette, is a
 * single-object edit here. No console component ever hardcodes a color.
 *
 * Identifier colors may only be rendered as: the 3px tile top bar, the
 * palette strip, and the tile hover border. Never a fill, status, or text.
 * ------------------------------------------------------------------ */

export type ConsoleProduct = {
  id: string;
  name: string;
  descriptor: string;
  identifierColor: string;
  paletteName: string | null;
  paletteSwatches: string[];
  paletteStatus: "confirmed" | "placeholder";
  consoleUrl: string;
  metrics: { label: string; value: string }[];
  status: { label: string; tone: "success" | "warning" | "danger" | "info" };
};

export const consoleProducts: ConsoleProduct[] = [
  {
    id: "emberwatch",
    name: "EmberWatch",
    descriptor: "Personal safety check-ins",
    identifierColor: "#B55400", // real --color-brand-cta
    paletteName: "Inverted Fusion",
    // #F5C547 (its gold) is deliberately excluded — it collides with the parent brand gold.
    paletteSwatches: ["#2C2520", "#F5F0E8", "#B55400", "#A84E00", "#1A5C35"],
    paletteStatus: "confirmed",
    consoleUrl: "https://console.emberwatch.app",
    metrics: [
      { label: "Active users", value: "1,284" },
      { label: "Check-ins today", value: "312" },
      { label: "Open alerts", value: "2" },
    ],
    status: { label: "Operational", tone: "success" },
  },
  {
    id: "cornerstone",
    name: "Cornerstone",
    descriptor: "Homeschool management",
    identifierColor: "#1D9E75", // real "teal light" role token
    paletteName: "Teal & Coral",
    // #534AB7 is deliberately excluded — it is reserved for in-app student
    // achievements and must never surface outside the product.
    paletteSwatches: ["#127C71", "#E86A4F", "#E8A020", "#0F6E56", "#FBFAF8"],
    paletteStatus: "confirmed",
    consoleUrl: "https://console.cornerstone.app",
    metrics: [
      { label: "Families", value: "486" },
      { label: "Plans this week", value: "1,905" },
      { label: "Open alerts", value: "0" },
    ],
    status: { label: "Operational", tone: "success" },
  },
  {
    id: "rooted-and-remedied",
    name: "Rooted & Remedied",
    descriptor: "Heritage herbal remedies",
    // Console derivative, NOT a brand token. The real brand green #4F6F43 read as the
    // same family as Cornerstone's #1D9E75 when the two tiles sat side by side, so the
    // identifier was lightened toward olive to separate them. #4F6F43 remains in the strip.
    identifierColor: "#7A9B65",
    paletteName: "Cream & Forest",
    paletteSwatches: ["#F5F1E8", "#FCFAF4", "#4F6F43", "#283021", "#A12C2C"],
    paletteStatus: "confirmed",
    consoleUrl: "https://console.rootedandremedied.app",
    metrics: [
      { label: "Remedies saved", value: "7,410" },
      { label: "Pantry items", value: "2,168" },
      { label: "Open alerts", value: "1" },
    ],
    status: { label: "Degraded", tone: "warning" },
  },
  {
    id: "leap-and-burrow",
    name: "Leap and Burrow",
    descriptor: "Farm operations",
    // Plum: the last hue that collides with neither the other identifiers nor the semantic ramp.
    identifierColor: "#A6455F",
    paletteName: null,
    paletteSwatches: [],
    paletteStatus: "placeholder",
    consoleUrl: "#",
    metrics: [
      { label: "Animals tracked", value: "—" },
      { label: "Tasks open", value: "—" },
    ],
    status: { label: "Not launched", tone: "info" },
  },
];