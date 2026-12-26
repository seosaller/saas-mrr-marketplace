export type PaymentProvider = "stripe" | "lemonsqueezy" | "polar" | "paddle" | "revenuecat";

export interface SponsorItem {
  id: string;
  name: string;
  description: string;
  bgLight: string;
  bgDark: string;
  badgeText: string;
  badgeBg: string;
  badgeColor: string;
  url: string;
  isAdvertise?: boolean;
}

export interface StartupListing {
  id: string;
  name: string;
  isAnonymous?: boolean;
  category: "AI" | "SaaS" | "Mobile apps" | "Productivity" | "Marketing" | "Developer tools" | "Marketplace" | "Recruiting & HR";
  categoryLabel: string;
  description: string;
  logoText: string;
  logoBg: string;
  logoColor: string;
  logoUrl?: string;
  revenue30d: number;
  revenueFormatted: string;
  askingPrice: number;
  askingPriceFormatted: string;
  originalPriceFormatted?: string;
  multiple: string;
  momGrowth: number;
  views: string;
  offers: number;
  provider: PaymentProvider;
  featuredBg?: string;
  isPremium?: boolean;
  profitMargin?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  quote: string;
  blurredName?: string;
  domain: string;
  exitAmount: string;
  avatarBg: string;
  initials: string;
}

export interface LeaderboardRow {
  rank: number;
  name: string;
  isAnonymous?: boolean;
  isForSale?: boolean;
  description: string;
  logoText: string;
  logoBg: string;
  logoColor: string;
  founderName: string;
  founderHandle: string;
  founderInitials: string;
  founderBg: string;
  mrr: number;
  mrrFormatted: string;
  momGrowth: number | null;
  staleData?: boolean;
}

export const LEFT_SPONSORS: SponsorItem[] = [
  {
    id: "higgsfield-1",
    name: "Higgsfield",
    description: "Create AI videos and images with Higgsfield",
    bgLight: "rgb(230, 255, 240)",
    bgDark: "rgba(22, 101, 52, 0.22)",
    badgeText: "H",
    badgeBg: "#bef264",
    badgeColor: "#14532d",
    url: "#sponsors",
  },
  {
    id: "higgsfield-2",
    name: "Higgsfield",
    description: "Create AI videos and images with Higgsfield",
    bgLight: "rgb(230, 255, 240)",
    bgDark: "rgba(22, 101, 52, 0.22)",
    badgeText: "H",
    badgeBg: "#bef264",
    badgeColor: "#14532d",
    url: "#sponsors",
  },
  {
    id: "higgsfield-3",
    name: "Higgsfield",
    description: "Create AI videos and images with Higgsfield",
    bgLight: "rgb(230, 255, 240)",
    bgDark: "rgba(22, 101, 52, 0.22)",
    badgeText: "H",
    badgeBg: "#bef264",
    badgeColor: "#14532d",
    url: "#sponsors",
  },
  {
    id: "epta",
    name: "EPTA",
    description: "Launch videos and virality for SAAS startups.",
    bgLight: "rgb(229, 236, 254)",
    bgDark: "rgba(30, 58, 138, 0.25)",
    badgeText: "E",
    badgeBg: "#111827",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "eggapi",
    name: "EggAPI",
    description: "Stable, low-cost API for Seedance 2.5, Wan 3.0, MAGI-...",
    bgLight: "rgb(224, 242, 254)",
    bgDark: "rgba(12, 74, 110, 0.25)",
    badgeText: "e",
    badgeBg: "#2563eb",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
];

export const RIGHT_SPONSORS: SponsorItem[] = [
  {
    id: "creem",
    name: "CREEM",
    description: "Sell Software globally, grow your revenue",
    bgLight: "rgb(255, 235, 242)",
    bgDark: "rgba(131, 24, 67, 0.22)",
    badgeText: "C",
    badgeBg: "#18181b",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "virlo",
    name: "Virlo",
    description: "Track, manage, leverage short-form data.",
    bgLight: "rgb(255, 230, 248)",
    bgDark: "rgba(134, 25, 143, 0.22)",
    badgeText: "V",
    badgeBg: "#f43f5e",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "redux",
    name: "Redux",
    description: "Double your trial-to-paid conversion. Stop trial fraud.",
    bgLight: "rgb(230, 255, 240)",
    bgDark: "rgba(22, 101, 52, 0.22)",
    badgeText: "R",
    badgeBg: "#0f172a",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "blotato",
    name: "Blotato",
    description: "Social Media API & MCP for Claude",
    bgLight: "rgb(252, 231, 243)",
    bgDark: "rgba(157, 23, 77, 0.22)",
    badgeText: "B",
    badgeBg: "#8b5cf6",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "advertise",
    name: "Advertise",
    description: "2/20 spots left",
    bgLight: "transparent",
    bgDark: "transparent",
    badgeText: "+",
    badgeBg: "transparent",
    badgeColor: "currentColor",
    url: "#advertise",
    isAdvertise: true,
  },
];

export const SPONSOR_POOL: SponsorItem[] = [
  ...LEFT_SPONSORS,
  ...RIGHT_SPONSORS.filter((s) => !s.isAdvertise),
  {
    id: "gojiberry",
    name: "GojiberryAI",
    description: "Find warm leads and book sales calls automatically",
    bgLight: "rgb(255, 235, 229)",
    bgDark: "rgba(154, 52, 18, 0.24)",
    badgeText: "G",
    badgeBg: "#ea580c",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "outbound",
    name: "Outbound.dev",
    description: "MCP for agentic outbound. Save 90% on legacy tooling.",
    bgLight: "rgb(229, 236, 254)",
    bgDark: "rgba(30, 58, 138, 0.25)",
    badgeText: "O",
    badgeBg: "#1d4ed8",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "postiz",
    name: "Postiz",
    description: "The ultimate agentic social media scheduling tool.",
    bgLight: "rgb(243, 232, 255)",
    bgDark: "rgba(107, 33, 168, 0.24)",
    badgeText: "P",
    badgeBg: "#6d28d9",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "datafast",
    name: "DataFast",
    description: "Discover which marketing channels bring paying customers.",
    bgLight: "rgb(254, 226, 226)",
    bgDark: "rgba(153, 27, 27, 0.24)",
    badgeText: "DF",
    badgeBg: "#dc2626",
    badgeColor: "#ffffff",
    url: "#sponsors",
  },
  {
    id: "shipfast",
    name: "ShipFast",
    description: "The NextJS boilerplate with all you need to build your SaaS.",
    bgLight: "rgb(254, 243, 199)",
    bgDark: "rgba(146, 64, 14, 0.24)",
    badgeText: "⚡",
    badgeBg: "#f59e0b",
    badgeColor: "#111827",
    url: "#sponsors",
  },
];

export function toStartupSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface StartupFullDetail {
  slug: string;
  name: string;
  isAnonymous?: boolean;
  isForSale: boolean;
  tagline: string;
  website: string;
  logoText: string;
  logoBg: string;
  logoColor: string;
  logoUrl?: string;
  categoryLabel: string;
  markets: string[];
  provider: PaymentProvider;
  allTimeRevenue: number;
  allTimeRevenueFormatted: string;
  rank: number;
  mrr: number | null;
  mrrFormatted: string;
  mrrSubtext: string;
  founderName: string;
  founderHandle: string;
  foundedYear: string;
  revenue30d: number;
  revenue30dFormatted: string;
  momGrowth: number;
  askingPrice: number;
  askingPriceFormatted: string;
  originalPriceFormatted?: string;
  multiple: string;
  viewsCount: string;
  buyersInterested: number;
  profitMargin: number;
  domainRating: number;
  valueProposition: string;
  problemSolved: string;
  audience: string;
  pricingText: string;
  techStack: { role: string; name: string }[];
  additionalInfo: string;
  founderMessage: string;
}

export function getStartupDetailBySlug(slug: string): StartupFullDetail {
  const allListings = [...BROWSE_STARTUPS, ...BEST_DEALS];
  const listing = allListings.find(
    (s) => toStartupSlug(s.name) === slug || s.id === slug
  );
  const row = TOP_50_STARTUPS.find((r) => toStartupSlug(r.name) === slug);

  // Special rich match for submitsaas matching trustmrr.com/startup/submitsaas
  if (slug === "submitsaas") {
    return {
      slug: "submitsaas",
      name: "SubmitSaaS",
      isForSale: true,
      tagline: "We Submit Your SaaS to 140+ Directories Effortlessly",
      website: "submitsaas.com",
      logoText: "SS",
      logoBg: "#2563eb",
      logoColor: "#ffffff",
      categoryLabel: "Marketing",
      markets: ["Marketing", "SaaS", "Utilities"],
      provider: "lemonsqueezy",
      allTimeRevenue: 55723,
      allTimeRevenueFormatted: "$55,723",
      rank: 982,
      mrr: null,
      mrrFormatted: "-",
      mrrSubtext: "No active subscriptions",
      founderName: "-",
      founderHandle: "the-founder",
      foundedYear: "-",
      revenue30d: 2138,
      revenue30dFormatted: "$2,138",
      momGrowth: -26,
      askingPrice: 45000,
      askingPriceFormatted: "$45,000",
      originalPriceFormatted: "$50,000",
      multiple: "1.6x",
      viewsCount: "7,482",
      buyersInterested: 9,
      profitMargin: 86,
      domainRating: 45,
      valueProposition:
        "SubmitSaaS handles submissions to 60–140+ curated directories to help SaaS businesses gain backlinks, visibility, and organic traffic, with a detailed report delivered within 48 hours.",
      problemSolved:
        "Manually submitting a SaaS to many directories is time-consuming and tedious, making it harder to build backlinks and online visibility.",
      audience:
        "SaaS founders and businesses seeking directory listings, backlinks, and SEO visibility.",
      pricingText:
        "One-time payment: Basic ($60, 60+ submissions), Standard ($100, 100+ submissions), Premium ($140, 140+ submissions).",
      techStack: [
        { role: "Frontend", name: "Svelte" },
        { role: "Backend", name: "Dodo Payments" },
      ],
      additionalInfo:
        "Done-for-you service uses smart automation with human review. Provides a dedicated email account, listing ownership credentials, and a submission report with screenshots; paid directories are not included.",
      founderMessage:
        "I'm selling because I want to focus in my other SaaS apps.",
    };
  }

  const name = listing?.name ?? row?.name ?? "Startup";
  const rev30d = listing?.revenue30d ?? row?.mrr ?? 4500;
  const ask = listing?.askingPrice ?? rev30d * 18;
  const allTime = rev30d * 14;
  const growth = listing?.momGrowth ?? row?.momGrowth ?? 18;
  const domain = `${toStartupSlug(name)}.com`;

  return {
    slug: toStartupSlug(name),
    name,
    isAnonymous: listing?.isAnonymous ?? row?.isAnonymous,
    isForSale: Boolean(listing || row?.isForSale),
    tagline: listing?.description ?? row?.description ?? "Verified SaaS startup on TrustMRR.",
    website: domain,
    logoText: listing?.logoText ?? row?.logoText ?? name.slice(0, 2).toUpperCase(),
    logoBg: listing?.logoBg ?? row?.logoBg ?? "#2563eb",
    logoColor: listing?.logoColor ?? row?.logoColor ?? "#ffffff",
    categoryLabel: listing?.categoryLabel ?? "SaaS",
    markets: [listing?.categoryLabel ?? "SaaS", "Software"],
    provider: listing?.provider ?? "stripe",
    allTimeRevenue: allTime,
    allTimeRevenueFormatted: `$${allTime.toLocaleString("en-US")}`,
    rank: row?.rank ?? 420,
    mrr: rev30d,
    mrrFormatted: `$${rev30d.toLocaleString("en-US")}`,
    mrrSubtext: "Verified recurring revenue",
    founderName: row?.founderName ?? "Verified Founder",
    founderHandle: row?.founderHandle ?? "founder",
    foundedYear: "2024",
    revenue30d: rev30d,
    revenue30dFormatted: `$${rev30d.toLocaleString("en-US")}`,
    momGrowth: growth,
    askingPrice: ask,
    askingPriceFormatted: `$${ask.toLocaleString("en-US")}`,
    originalPriceFormatted: listing?.originalPriceFormatted,
    multiple: listing?.multiple ?? "1.5x",
    viewsCount: listing?.views ?? "5,120",
    buyersInterested: listing?.offers ?? 12,
    profitMargin: listing?.profitMargin ?? 88,
    domainRating: 38,
    valueProposition: `${name} helps teams automate workflows and save hours every week with a focused, profitable product.`,
    problemSolved:
      "Eliminates manual repetitive work with a clean, self-serve web workflow.",
    audience: "Indie founders, SaaS teams, and B2B operators.",
    pricingText: "Subscription plans starting at $19/mo with annual billing option.",
    techStack: [
      { role: "Frontend", name: "Next.js" },
      { role: "Backend", name: "Stripe" },
    ],
    additionalInfo:
      "Clean codebase, automated onboarding, low support overhead, and documented handover.",
    founderMessage:
      "Looking for a great operator to take this product to its next stage of growth.",
  };
}

export const BEST_DEALS: StartupListing[] = [
  {
    id: "overrank",
    name: "overrank SEO",
    category: "AI",
    categoryLabel: "Artificial Intelligence",
    description: "Automated SEO content & keyword ranking engine.",
    logoText: "O",
    logoBg: "#111827",
    logoColor: "#ffffff",
    revenue30d: 16000,
    revenueFormatted: "$16k",
    askingPrice: 230000,
    askingPriceFormatted: "$230k",
    multiple: "1.2x",
    momGrowth: 32,
    views: "11.2k",
    offers: 24,
    provider: "stripe",
  },
  {
    id: "servyvo",
    name: "Servyvo",
    category: "SaaS",
    categoryLabel: "SaaS",
    description: "Client portal and recurring billing for agencies.",
    logoText: "S",
    logoBg: "#6d28d9",
    logoColor: "#ffffff",
    revenue30d: 323,
    revenueFormatted: "$323",
    askingPrice: 2600,
    askingPriceFormatted: "$2.6k",
    multiple: "0.7x",
    momGrowth: 18,
    views: "3.4k",
    offers: 9,
    provider: "stripe",
  },
  {
    id: "voicy",
    name: "Voicy",
    category: "AI",
    categoryLabel: "Artificial Intelligence",
    description: "AI voice-to-text dictation across every macOS app.",
    logoText: "U",
    logoBg: "#0ea5e9",
    logoColor: "#ffffff",
    revenue30d: 17000,
    revenueFormatted: "$17k",
    askingPrice: 800000,
    askingPriceFormatted: "$800k",
    multiple: "3.9x",
    momGrowth: 44,
    views: "18.1k",
    offers: 31,
    provider: "stripe",
  },
  {
    id: "livelocks",
    name: "LiveLocks",
    category: "Mobile apps",
    categoryLabel: "Mobile apps",
    description: "Custom live lock-screen widgets for iOS 18.",
    logoText: "L",
    logoBg: "#4f46e5",
    logoColor: "#ffffff",
    revenue30d: 185,
    revenueFormatted: "$185",
    askingPrice: 7000,
    askingPriceFormatted: "$7k",
    multiple: "3.2x",
    momGrowth: 12,
    views: "2.1k",
    offers: 5,
    provider: "revenuecat",
  },
  {
    id: "tikonote",
    name: "Tiko Note",
    category: "Productivity",
    categoryLabel: "Productivity",
    description: "Minimalist daily planner & AI meeting notes.",
    logoText: "T",
    logoBg: "#0f172a",
    logoColor: "#ffffff",
    revenue30d: 536,
    revenueFormatted: "$536",
    askingPrice: 15000,
    askingPriceFormatted: "$15k",
    multiple: "2.3x",
    momGrowth: 21,
    views: "4.6k",
    offers: 11,
    provider: "stripe",
  },
  {
    id: "cancelloop",
    name: "CancelLoop",
    category: "SaaS",
    categoryLabel: "SaaS",
    description: "Automated churn-prevention & cancellation flows.",
    logoText: "C",
    logoBg: "#16a34a",
    logoColor: "#ffffff",
    revenue30d: 548,
    revenueFormatted: "$548",
    askingPrice: 6500,
    askingPriceFormatted: "$6.5k",
    multiple: "1.0x",
    momGrowth: 15,
    views: "5.2k",
    offers: 14,
    provider: "lemonsqueezy",
  },
  {
    id: "rankclips",
    name: "RankClips",
    category: "Marketing",
    categoryLabel: "Marketing",
    description: "Turn long podcasts into viral YouTube Shorts.",
    logoText: "R",
    logoBg: "#ea580c",
    logoColor: "#ffffff",
    revenue30d: 429,
    revenueFormatted: "$429",
    askingPrice: 7500,
    askingPriceFormatted: "$7.5k",
    multiple: "1.5x",
    momGrowth: 29,
    views: "3.9k",
    offers: 8,
    provider: "polar",
  },
];

export const BROWSE_STARTUPS: StartupListing[] = [
  {
    id: "hidden-business-1",
    name: "Hidden Business",
    isAnonymous: true,
    category: "AI",
    categoryLabel: "Artificial Intelligence",
    description: "Not an AI wrapper. This is a niche app built for combat-sports athletes with 84% retention.",
    logoText: "H",
    logoBg: "#64748b",
    logoColor: "#ffffff",
    revenue30d: 7000,
    revenueFormatted: "$7k",
    askingPrice: 55000,
    askingPriceFormatted: "$55k",
    multiple: "0.7x",
    momGrowth: 41,
    views: "8.5k",
    offers: 46,
    provider: "stripe",
    featuredBg: "rgb(255, 232, 235)",
    isPremium: true,
    profitMargin: 89,
  },
  {
    id: "pdf-vault",
    name: "PDF Vault",
    category: "Marketplace",
    categoryLabel: "Marketplace",
    description: "PDF Vault is a done-for-you digital business-in-a-box. Members license high-converting templates.",
    logoText: "PDF",
    logoBg: "#111827",
    logoColor: "#ef4444",
    revenue30d: 8000,
    revenueFormatted: "$8k",
    askingPrice: 65000,
    askingPriceFormatted: "$65k",
    multiple: "0.7x",
    momGrowth: -25,
    views: "19.3k",
    offers: 17,
    provider: "stripe",
    featuredBg: "rgb(230, 255, 240)",
    isPremium: true,
    profitMargin: 94,
  },
  {
    id: "directroles",
    name: "DirectRoles",
    category: "Recruiting & HR",
    categoryLabel: "Recruiting & HR",
    description: "Find jobs not on LinkedIn/Indeed. We find jobs posted directly on company career pages.",
    logoText: "Q",
    logoBg: "#10b981",
    logoColor: "#ffffff",
    revenue30d: 25000,
    revenueFormatted: "$25k",
    askingPrice: 115000,
    askingPriceFormatted: "$115k",
    originalPriceFormatted: "$226k",
    multiple: "0.4x",
    momGrowth: 56,
    views: "7.8k",
    offers: 45,
    provider: "lemonsqueezy",
    featuredBg: "rgb(236, 253, 245)",
    isPremium: true,
    profitMargin: 91,
  },
  {
    id: "truesearch",
    name: "TrueSearch",
    category: "AI",
    categoryLabel: "Artificial Intelligence",
    description: "TrueSearch: an iOS people-search subscription app ($3k MRR, verified App Store Connect).",
    logoText: "TS",
    logoBg: "#f8fafc",
    logoColor: "#0f172a",
    revenue30d: 2300,
    revenueFormatted: "$2.3k",
    askingPrice: 79000,
    askingPriceFormatted: "$79k",
    multiple: "2.8x",
    momGrowth: -35,
    views: "5.0k",
    offers: 16,
    provider: "revenuecat",
    profitMargin: 82,
  },
  {
    id: "submitsaas",
    name: "SubmitSaaS",
    category: "Marketing",
    categoryLabel: "Marketing",
    description: "We Submit Your SaaS to 140+ Directories Effortlessly with automated backlink reports.",
    logoText: "SS",
    logoBg: "#2563eb",
    logoColor: "#ffffff",
    revenue30d: 2300,
    revenueFormatted: "$2.3k",
    askingPrice: 45000,
    askingPriceFormatted: "$45k",
    originalPriceFormatted: "$58k",
    multiple: "1.6x",
    momGrowth: -18,
    views: "7.5k",
    offers: 9,
    provider: "lemonsqueezy",
    profitMargin: 78,
  },
  {
    id: "polifly",
    name: "Polifly",
    category: "AI",
    categoryLabel: "Artificial Intelligence",
    description: "AI tool for prediction Markets. Real-time probability scanner & whale alerts.",
    logoText: "P",
    logoBg: "#4f46e5",
    logoColor: "#ffffff",
    revenue30d: 83000,
    revenueFormatted: "$83k",
    askingPrice: 1300000,
    askingPriceFormatted: "$1.3M",
    originalPriceFormatted: "$1.8M",
    multiple: "1.3x",
    momGrowth: 27,
    views: "14.2k",
    offers: 16,
    provider: "stripe",
    profitMargin: 87,
  },
  {
    id: "leadbomb",
    name: "Leadbomb",
    category: "SaaS",
    categoryLabel: "SaaS",
    description: "B2B intent-signal scraper that finds companies hiring for your exact product.",
    logoText: "L",
    logoBg: "#facc15",
    logoColor: "#111827",
    revenue30d: 2700,
    revenueFormatted: "$2.7k",
    askingPrice: 50000,
    askingPriceFormatted: "$50k",
    multiple: "1.5x",
    momGrowth: 24,
    views: "6.4k",
    offers: 19,
    provider: "stripe",
    profitMargin: 92,
  },
  {
    id: "bettrbot",
    name: "BettrBot",
    category: "Developer tools",
    categoryLabel: "Developer tools",
    description: "AI PR reviewer & automated changelog generator for GitHub teams.",
    logoText: "B",
    logoBg: "#10b981",
    logoColor: "#0f172a",
    revenue30d: 5200,
    revenueFormatted: "$5.2k",
    askingPrice: 48000,
    askingPriceFormatted: "$48k",
    multiple: "0.8x",
    momGrowth: 38,
    views: "9.1k",
    offers: 27,
    provider: "polar",
    profitMargin: 95,
  },
  {
    id: "habitpulse",
    name: "HabitPulse",
    category: "Mobile apps",
    categoryLabel: "Mobile apps",
    description: "Minimalist iOS & Android habit tracker with Apple Watch sync and 4.8★ rating.",
    logoText: "HP",
    logoBg: "#ec4899",
    logoColor: "#ffffff",
    revenue30d: 4100,
    revenueFormatted: "$4.1k",
    askingPrice: 82000,
    askingPriceFormatted: "$82k",
    multiple: "1.7x",
    momGrowth: 14,
    views: "5.8k",
    offers: 13,
    provider: "revenuecat",
    profitMargin: 85,
  },
  {
    id: "focusgrid",
    name: "FocusGrid",
    category: "Productivity",
    categoryLabel: "Productivity",
    description: "Time-blocking desktop companion for deep work with Spotify & Linear integration.",
    logoText: "FG",
    logoBg: "#0f172a",
    logoColor: "#38bdf8",
    revenue30d: 3400,
    revenueFormatted: "$3.4k",
    askingPrice: 42000,
    askingPriceFormatted: "$42k",
    multiple: "1.0x",
    momGrowth: 19,
    views: "4.7k",
    offers: 12,
    provider: "paddle",
    profitMargin: 90,
  },
  {
    id: "clipdock",
    name: "ClipDock",
    category: "Developer tools",
    categoryLabel: "Developer tools",
    description: "Cross-device encrypted clipboard & snippet manager for macOS & Linux.",
    logoText: "CD",
    logoBg: "#3b82f6",
    logoColor: "#ffffff",
    revenue30d: 1900,
    revenueFormatted: "$1.9k",
    askingPrice: 28000,
    askingPriceFormatted: "$28k",
    multiple: "1.2x",
    momGrowth: 11,
    views: "3.3k",
    offers: 7,
    provider: "lemonsqueezy",
    profitMargin: 96,
  },
  {
    id: "calmlog",
    name: "CalmLog",
    category: "SaaS",
    categoryLabel: "SaaS",
    description: "Lightweight status pages & uptime alerts with zero-config Slack webhooks.",
    logoText: "CL",
    logoBg: "#14b8a6",
    logoColor: "#ffffff",
    revenue30d: 6100,
    revenueFormatted: "$6.1k",
    askingPrice: 98000,
    askingPriceFormatted: "$98k",
    multiple: "1.3x",
    momGrowth: 22,
    views: "8.9k",
    offers: 21,
    provider: "stripe",
    profitMargin: 91,
  },
];

export const CATEGORY_TABS = [
  { id: "All", label: "All", count: "2,578" },
  { id: "AI", label: "AI", count: "694" },
  { id: "SaaS", label: "SaaS", count: "241" },
  { id: "Mobile apps", label: "Mobile apps", count: "680" },
  { id: "Productivity", label: "Productivity", count: "164" },
  { id: "Marketing", label: "Marketing", count: "145" },
  { id: "Developer tools", label: "Developer tools", count: "113" },
] as const;

export const BROWSE_CATEGORIES = [
  "Artificial Intelligence",
  "SaaS",
  "Developer Tools",
  "Fintech",
  "Productivity",
  "Marketing",
  "E-commerce",
  "Design Tools",
  "No-Code",
  "Analytics",
  "Education",
  "Health & Fitness",
  "Social Media",
  "Content Creation",
  "Sales",
  "Customer Support",
  "Recruiting & HR",
  "Real Estate",
  "Travel",
  "Security",
];

export const ACQUIRE_LINKS = [
  "SaaS",
  "AI",
  "Mobile apps",
  "Micro-SaaS",
  "Profitable",
  "Under $10K",
  "Under $50K",
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "yann",
    name: "Yann",
    quote: "“Hey Marc, we sold ",
    blurredName: "StartupName",
    domain: "Private startup",
    exitAmount: "$1,000,000 exit",
    avatarBg: "#1d4ed8",
    initials: "YN",
  },
  {
    id: "jonathan",
    name: "Jonathan Geiger",
    quote: "“Closed in 11 days with zero tire-kickers. Verified Stripe numbers made due diligence effortless.”",
    domain: "mailcraft.io",
    exitAmount: "$145,000 exit",
    avatarBg: "#0f766e",
    initials: "JG",
  },
  {
    id: "yoav",
    name: "Yoav Ayalon",
    quote: "“Listed on Monday, had 9 serious LOIs by Thursday, and wired funds two weeks later.”",
    domain: "pulseboard.co",
    exitAmount: "$210,000 exit",
    avatarBg: "#6d28d9",
    initials: "YA",
  },
  {
    id: "nathaniel",
    name: "Nathaniel",
    quote: "“Buyers loved seeing real-time churn and MRR straight from Stripe instead of spreadsheets.”",
    domain: "shipkit.dev",
    exitAmount: "$68,000 exit",
    avatarBg: "#be123c",
    initials: "NT",
  },
  {
    id: "yogesh",
    name: "Yogesh",
    quote: "“Sold my side-project SaaS while keeping my day job. Best acquisition experience online.”",
    domain: "rankpilot.ai",
    exitAmount: "$52,000 exit",
    avatarBg: "#0369a1",
    initials: "YG",
  },
  {
    id: "david",
    name: "David",
    quote: "“Just sold my SAAS 🎉 so excited for whats next”",
    domain: "reclip.io",
    exitAmount: "$30,000 exit",
    avatarBg: "#1e293b",
    initials: "DV",
  },
  {
    id: "cameron",
    name: "Cameron",
    quote: "“3% fee instead of 10-15% broker fees saved us tens of thousands at closing.”",
    domain: "formflow.app",
    exitAmount: "$180,000 exit",
    avatarBg: "#4338ca",
    initials: "CM",
  },
  {
    id: "lukas",
    name: "Lukas Eisenberg",
    quote: "“Transparent multiples helped us price fairly and attract the right operator.”",
    domain: "cronwatch.dev",
    exitAmount: "$95,000 exit",
    avatarBg: "#047857",
    initials: "LE",
  },
  {
    id: "serg",
    name: "Serg",
    quote: "“Even an AI agent found my listing via the MCP server and connected me with the buyer!”",
    domain: "vidspark.ai",
    exitAmount: "$120,000 exit",
    avatarBg: "#b45309",
    initials: "SG",
  },
  {
    id: "victor",
    name: "Victor",
    quote: "“Cleanest marketplace for indie SaaS. No fluff, just verified revenue and real buyers.”",
    domain: "inboxzen.com",
    exitAmount: "$44,000 exit",
    avatarBg: "#7c2d12",
    initials: "VC",
  },
];

const BASE_TOP_STARTUPS: Omit<LeaderboardRow, "rank">[] = [
  {
    name: "Stan",
    description: "Stan enables people to make living and working online effortless.",
    logoText: "S",
    logoBg: "#2563eb",
    logoColor: "#ffffff",
    founderName: "Vitalii Dodonov",
    founderHandle: "vitaliidodonov",
    founderInitials: "VD",
    founderBg: "#e2e8f0",
    mrr: 3569654,
    mrrFormatted: "$3,569,654",
    momGrowth: 14,
  },
  {
    name: "Postiz",
    description: "Postiz is the ultimate agentic social media scheduling tool.",
    logoText: "P",
    logoBg: "#6d28d9",
    logoColor: "#ffffff",
    founderName: "Nevo David",
    founderHandle: "nevodavid",
    founderInitials: "ND",
    founderBg: "#ede9fe",
    mrr: 574210,
    mrrFormatted: "$574,210",
    momGrowth: 29,
  },
  {
    name: "GojiberryAI",
    description: "GojiberryAI is an AI-powered GTM platform for warm outbound.",
    logoText: "G",
    logoBg: "#ea580c",
    logoColor: "#ffffff",
    founderName: "romàn czerny",
    founderHandle: "romanczerny",
    founderInitials: "RC",
    founderBg: "#ffedd5",
    mrr: 428900,
    mrrFormatted: "$428,900",
    momGrowth: 41,
  },
  {
    name: "Polifly",
    isForSale: true,
    description: "AI tool for prediction Markets",
    logoText: "P",
    logoBg: "#4f46e5",
    logoColor: "#ffffff",
    founderName: "Yoav Ayalon",
    founderHandle: "yoavayalon",
    founderInitials: "YA",
    founderBg: "#dbeafe",
    mrr: 413500,
    mrrFormatted: "$413,500",
    momGrowth: 27,
  },
  {
    name: "DataFast",
    description: "Discover which marketing channels bring paying customers.",
    logoText: "DF",
    logoBg: "#dc2626",
    logoColor: "#ffffff",
    founderName: "Marc Lou",
    founderHandle: "marclou",
    founderInitials: "ML",
    founderBg: "#fee2e2",
    mrr: 312400,
    mrrFormatted: "$312,400",
    momGrowth: 19,
  },
  {
    name: "ShipFast",
    description: "The NextJS boilerplate with all you need to build your SaaS.",
    logoText: "⚡",
    logoBg: "#f59e0b",
    logoColor: "#111827",
    founderName: "Marc Lou",
    founderHandle: "marclou",
    founderInitials: "ML",
    founderBg: "#fef3c7",
    mrr: 289000,
    mrrFormatted: "$289,000",
    momGrowth: -4,
  },
  {
    name: "Hidden Startup",
    isAnonymous: true,
    isForSale: true,
    description: "Confidential B2B compliance workflow SaaS with 98% net retention.",
    logoText: "?",
    logoBg: "#64748b",
    logoColor: "#ffffff",
    founderName: "Anonymous",
    founderHandle: "anonymous",
    founderInitials: "AN",
    founderBg: "#f1f5f9",
    mrr: 264100,
    mrrFormatted: "$264,100",
    momGrowth: 11,
  },
  {
    name: "Blotato",
    description: "Social Media API & MCP for Claude and autonomous agents.",
    logoText: "B",
    logoBg: "#8b5cf6",
    logoColor: "#ffffff",
    founderName: "Sabrina Ramonov",
    founderHandle: "sabrinaramonov",
    founderInitials: "SR",
    founderBg: "#f3e8ff",
    mrr: 241800,
    mrrFormatted: "$241,800",
    momGrowth: 64,
  },
  {
    name: "Higgsfield",
    description: "Create cinematic AI videos and images with Higgsfield.",
    logoText: "H",
    logoBg: "#84cc16",
    logoColor: "#14532d",
    founderName: "Alex Mashrabov",
    founderHandle: "alexmashrabov",
    founderInitials: "AM",
    founderBg: "#ecfccb",
    mrr: 218500,
    mrrFormatted: "$218,500",
    momGrowth: 38,
  },
  {
    name: "Creem",
    description: "Merchant of Record to sell software globally and grow revenue.",
    logoText: "C",
    logoBg: "#18181b",
    logoColor: "#ffffff",
    founderName: "Alec & Team",
    founderHandle: "creem_io",
    founderInitials: "CR",
    founderBg: "#e4e4e7",
    mrr: 194320,
    mrrFormatted: "$194,320",
    momGrowth: 22,
  },
  {
    name: "DirectRoles",
    isForSale: true,
    description: "Find jobs not on LinkedIn/Indeed. Direct career page indexing.",
    logoText: "Q",
    logoBg: "#10b981",
    logoColor: "#ffffff",
    founderName: "Samir Patel",
    founderHandle: "samirpatel",
    founderInitials: "SP",
    founderBg: "#d1fae5",
    mrr: 175200,
    mrrFormatted: "$175,200",
    momGrowth: 56,
  },
  {
    name: "Virlo",
    description: "Track, manage, and leverage short-form viral video data.",
    logoText: "V",
    logoBg: "#f43f5e",
    logoColor: "#ffffff",
    founderName: "Jordan Lee",
    founderHandle: "jordanlee",
    founderInitials: "JL",
    founderBg: "#ffe4e6",
    mrr: 158400,
    mrrFormatted: "$158,400",
    momGrowth: 15,
  },
  {
    name: "Outbound.dev",
    description: "MCP for agentic outbound. Save 90% on legacy sales tooling.",
    logoText: "O",
    logoBg: "#1d4ed8",
    logoColor: "#ffffff",
    founderName: "Kiran Rao",
    founderHandle: "kiranrao",
    founderInitials: "KR",
    founderBg: "#dbeafe",
    mrr: 142900,
    mrrFormatted: "$142,900",
    momGrowth: 47,
  },
  {
    name: "Voicy",
    isForSale: true,
    description: "Fastest AI voice-to-text dictation across every macOS app.",
    logoText: "U",
    logoBg: "#0ea5e9",
    logoColor: "#ffffff",
    founderName: "Felix Weber",
    founderHandle: "felixweber",
    founderInitials: "FW",
    founderBg: "#e0f2fe",
    mrr: 129600,
    mrrFormatted: "$129,600",
    momGrowth: 44,
  },
  {
    name: "Redux",
    description: "Double your trial-to-paid conversion and stop trial fraud.",
    logoText: "R",
    logoBg: "#0f172a",
    logoColor: "#ffffff",
    founderName: "Elena Vance",
    founderHandle: "elenavance",
    founderInitials: "EV",
    founderBg: "#e2e8f0",
    mrr: 118400,
    mrrFormatted: "$118,400",
    momGrowth: null,
    staleData: true,
  },
];

const EXTRA_NAMES = [
  ["overrank SEO", "Automated SEO content & keyword ranking engine.", "O", "#111827", "Liam Chen", "liamchen", true],
  ["ZenVoice", "Self-serve Stripe invoice generator for customers.", "Z", "#7c3aed", "Marc Lou", "marclou", false],
  ["ByeDispute", "Automated Stripe chargeback prevention & alerts.", "BD", "#ef4444", "Marc Lou", "marclou", false],
  ["EggAPI", "Stable, low-cost API for Seedance 2.5 & video models.", "e", "#2563eb", "Noah Kim", "noahkim", false],
  ["EPTA", "Launch videos and virality for SaaS startups.", "E", "#18181b", "Tomás Silva", "tomassilva", false],
  ["PDF Vault", "Done-for-you digital business-in-a-box templates.", "PV", "#dc2626", "Jake Miller", "jakemiller", true],
  ["CalmLog", "Lightweight status pages & uptime alerts.", "CL", "#14b8a6", "Sora Tanaka", "soratanaka", true],
  ["BettrBot", "AI PR reviewer & automated changelog generator.", "B", "#10b981", "Chris Park", "chrispark", true],
  ["HabitPulse", "Minimalist iOS & Android habit tracker.", "HP", "#ec4899", "Mia Gomez", "miagomez", true],
  ["FocusGrid", "Time-blocking desktop companion for deep work.", "FG", "#0f172a", "Ben Taylor", "bentaylor", true],
  ["Leadbomb", "B2B intent-signal scraper for hiring teams.", "L", "#facc15", "Alex Rivera", "alexrivera", true],
  ["SubmitSaaS", "Submit your SaaS to 140+ directories effortlessly.", "SS", "#2563eb", "Dan Cooper", "dancooper", true],
  ["TrueSearch", "iOS people-search subscription app.", "TS", "#334155", "Owen Brooks", "owenbrooks", true],
  ["IndiePage", "Link-in-bio portfolio for solo founders.", "IP", "#f97316", "Marc Lou", "marclou", false],
  ["MailCheap", "Transactional email relay at 1/10th the cost.", "MC", "#0284c7", "Marc Lou", "marclou", false],
  ["ClipDock", "Cross-device encrypted clipboard manager.", "CD", "#3b82f6", "Nina Novak", "ninanovak", true],
  ["CancelLoop", "Automated churn-prevention & cancellation flows.", "CL", "#16a34a", "Paul Martin", "paulmartin", true],
  ["RankClips", "Turn long podcasts into viral YouTube Shorts.", "RC", "#ea580c", "Zack Reed", "zackreed", true],
  ["Servyvo", "Client portal and recurring billing for agencies.", "S", "#6d28d9", "Omar Ali", "omarali", true],
  ["Tiko Note", "Minimalist daily planner & AI meeting notes.", "T", "#0f172a", "Hana Sato", "hanasato", true],
  ["PromptDock", "Version-controlled prompt registry for teams.", "PD", "#6366f1", "Evan Cole", "evancole", false],
  ["SnapSchema", "Visual Postgres & Supabase schema designer.", "SS", "#059669", "Lucas Meyer", "lucasmeyer", false],
  ["PingWatch", "Global synthetic API monitoring from 28 regions.", "PW", "#0891b2", "Priya Nair", "priyanair", false],
  ["CopyForge", "AI landing page copywriter trained on high-converting SaaS.", "CF", "#db2777", "Theo Walsh", "theowalsh", false],
  ["SheetSync", "Two-way sync between Stripe and Google Sheets.", "SH", "#15803d", "Maya Lin", "mayalin", false],
  ["DocuMint", "Automated API docs from OpenAPI & TypeScript.", "DM", "#4338ca", "Leo Rossi", "leorossi", false],
  ["VoiceNote", "Instant voice memos transcribed to Notion.", "VN", "#be185d", "Chloe Adams", "chloeadams", false],
  ["AdSpyder", "Track competitor Meta & TikTok ads in real time.", "AS", "#b91c1c", "Max Hoffman", "maxhoffman", false],
  ["CohortIQ", "Subscription cohort retention analytics for Stripe.", "CI", "#1e40af", "Rohan Mehta", "rohanmehta", false],
  ["DraftFlow", "Ghostwriting & LinkedIn scheduling for founders.", "DF", "#0369a1", "Ava Knight", "avaknight", false],
  ["IconCraft", "SVG icon & favicon generator for indie apps.", "IC", "#7e22ce", "Jules Blanc", "julesblanc", false],
  ["WaitlistPro", "Viral referral waitlists with fraud detection.", "WP", "#c2410c", "Tariq Hassan", "tariqhassan", false],
  ["PixelDiff", "Automated visual regression testing in CI.", "PX", "#0f766e", "Grace Kim", "gracekim", false],
  ["MetricPulse", "Live Mac menubar widget for Stripe MRR.", "MP", "#374151", "Hugo Lind", "hugolind", false],
  ["LiveLocks", "Custom live lock-screen widgets for iOS 18.", "LL", "#4f46e5", "Finn O'Connor", "finnoconnor", true],
] as const;

export const TOP_50_STARTUPS: LeaderboardRow[] = [
  ...BASE_TOP_STARTUPS.map((item, idx) => ({ ...item, rank: idx + 1 })),
  ...EXTRA_NAMES.map((entry, idx) => {
    const rank = BASE_TOP_STARTUPS.length + idx + 1;
    const mrr = Math.round(112000 * Math.pow(0.93, idx));
    const growthValues = [18, -7, 25, 9, 34, -12, 14, 41, 6, -3, 21, 12];
    const growth = growthValues[idx % growthValues.length];
    return {
      rank,
      name: entry[0],
      description: entry[1],
      logoText: entry[2],
      logoBg: entry[3],
      logoColor: "#ffffff",
      founderName: entry[4],
      founderHandle: entry[5],
      founderInitials: entry[4]
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      founderBg: "#e5e7eb",
      isForSale: entry[6],
      mrr,
      mrrFormatted: `$${mrr.toLocaleString("en-US")}`,
      momGrowth: idx % 9 === 8 ? null : growth,
      staleData: idx % 11 === 10,
    };
  }),
];

export const FOOTER_GROUPS = [
  {
    title: "Buy & sell",
    links: [
      "Startups for sale",
      "SaaS for sale",
      "Apps for sale",
      "AI businesses for sale",
      "Startups under $10K",
      "Sell your startup",
      "APA, LOI, NDA templates",
      "Compare marketplaces",
      "Telegram alerts",
      "Newsletter",
      "Affiliate program",
      "FAQ",
    ],
  },
  {
    title: "Browse startups",
    links: [
      "Artificial Intelligence",
      "SaaS",
      "Developer Tools",
      "Fintech",
      "Marketing",
      "E-commerce",
      "Productivity",
      "Design Tools",
      "No-Code",
      "Analytics",
      "Advertising platforms",
      "OpenClaw",
      "Micro SaaS examples",
      "Micro SaaS ideas",
      "All categories",
    ],
  },
  {
    title: "Explore",
    links: [
      "Stats and leaderboard",
      "Recently added",
      "All startups",
      "Search",
      "Compare startups",
      "Tech stack",
      "Marketing channels",
      "Revenue per LOC",
      "Domain rating",
      "Feed",
      "Founder chats",
      "Olympics",
      "$1 vs $1,000,000 Startup",
    ],
  },
  {
    title: "API & AI agents",
    links: [
      "Documentation",
      "List startups",
      "Get startup",
      "llms.txt",
      "MCP server",
      "Get API key",
    ],
  },
  {
    title: "Company",
    links: [
      "About us",
      "Dashboard",
      "Support",
      "Terms of service",
      "Privacy policy",
    ],
  },
  {
    title: "From the maker of TrustMRR",
    links: [
      "Newsletter for entrepreneurs",
      "CodeFast",
      "ShipFast",
      "DataFast",
      "Stalkr",
      "ByeDispute",
      "IndiePage",
      "ZenVoice",
      "GamifyList",
      "Unicorne",
      "WorkbookPDF",
      "HabitsGarden",
      "MailCheap",
    ],
  },
];
