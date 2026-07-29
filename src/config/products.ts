export type ProductStatus = "coming-soon" | "live";

export type Product = {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  accentColor: string;
  logo: string;
  screenshots: string[];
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
};

// Adding a new app = add one entry here. Nothing else needs to change.
export const products: Product[] = [
  {
    id: "rooted-and-remedied",
    name: "Rooted & Remedied",
    category: "Health & Wellness",
    tagline: "Natural remedies and herbal wellness, organized.",
    description:
      "Rooted & Remedied helps you build and keep track of natural remedies — save favorites, manage a pantry of made remedies and on-hand ingredients, and organize everything into collections.",
    accentColor: "#6B7F5A", // sage green — small accent only
    logo: "/logos/rooted-and-remedied.png", // PLACEHOLDER — replace with real logo
    screenshots: [
      "/screenshots/rr-1.png", // PLACEHOLDER
      "/screenshots/rr-2.png", // PLACEHOLDER
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/rooted-and-remedied/privacy",
      terms: "/products/rooted-and-remedied/terms",
    },
    status: "coming-soon",
  },
  {
    id: "emberwatch",
    name: "EmberWatch",
    category: "Personal Safety",
    tagline: "Personal safety check-ins that reach the people who matter.",
    description:
      "EmberWatch is a personal safety and wellness check-in app. Schedule check-ins, share status with trusted contacts, and trigger emergency alerts. Higher tiers can escalate to emergency services.",
    accentColor: "#B55400", // ember orange — small accent only
    logo: "/logos/emberwatch.png", // PLACEHOLDER
    screenshots: [
      "/screenshots/ew-1.png", // PLACEHOLDER
      "/screenshots/ew-2.png", // PLACEHOLDER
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
  },
  {
    id: "cornerstone",
    name: "Cornerstone",
    category: "Education",
    tagline: "Homeschool management, from curriculum to compliance.",
    description:
      "Cornerstone helps homeschooling families plan curriculum, track schedules and attendance, stay on top of state compliance, and connect with tutors and evaluators — all in one place.",
    accentColor: "#2455A4", // indigo — small accent only
    logo: "/logos/cornerstone.png", // PLACEHOLDER
    screenshots: [
      "/screenshots/cs-1.png", // PLACEHOLDER
      "/screenshots/cs-2.png", // PLACEHOLDER
    ],
    platforms: ["ios", "android"],
    appStoreUrl: "APP_STORE_URL_PLACEHOLDER",
    playStoreUrl: "PLAY_STORE_URL_PLACEHOLDER",
    legal: {
      privacy: "/products/cornerstone/privacy",
      terms: "/products/cornerstone/terms",
    },
    status: "coming-soon",
  },
];

export const getProduct = (id?: string) => products.find((p) => p.id === id);

export const isPlaceholderUrl = (url: string) => url.endsWith("_PLACEHOLDER");