import {
  FOOTER_GROUPS,
  LEFT_SPONSORS,
  RIGHT_SPONSORS,
  SponsorItem,
} from "@/data/trustmrr-data";

export interface HomeSectionConfig {
  id: string;
  type: "hero_deals" | "browse_startups" | "stats_mcp" | "testimonials_2" | "top_50" | "custom";
  title: string;
  enabled: boolean;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  startupSlugs?: string[];
  maxItems?: number;
}

export interface SiteConfig {
  brandName: string;
  logoColor: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  visitorsToday: number;
  footerLegal: string;
  contactEmail: string;
  sellStartupEnabled: boolean;
  adminSlug: string;
  homeSections: HomeSectionConfig[];
  footerGroups: { title: string; links: string[] }[];
  leftSponsors: SponsorItem[];
  rightSponsors: SponsorItem[];
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "Buyer" | "Seller" | "Admin";
  verifiedBuyer: boolean;
  joinedAt: string;
}

const globalAdmin = globalThis as unknown as {
  __trustmrrSiteConfig?: SiteConfig;
  __trustmrrUsers?: AdminUser[];
};

export function getSiteConfig(): SiteConfig {
  if (!globalAdmin.__trustmrrSiteConfig) {
    globalAdmin.__trustmrrSiteConfig = {
      brandName: "TrustMRR",
      logoColor: "#3b5bfd",
      logoUrl: "",
      heroTitle: "Buy and sell startups with verified revenue",
      heroSubtitle:
        "2,578 SaaS, AI, and mobile app startups for sale. Revenue, MRR, churn and traffic come from Stripe, Google Analytics and more, never self-reported.",
      visitorsToday: 14558,
      footerLegal:
        "TrustMRR is run by JustShipIt Pte. Ltd., Singapore. Contact us at hi@marclou.com",
      contactEmail: "hi@marclou.com",
      sellStartupEnabled: false,
      adminSlug: "manage-9x7k",
      homeSections: [
        { id: "hero_deals", type: "hero_deals", title: "Hero, Best Deals & Testimonials", enabled: true },
        { id: "browse_startups", type: "browse_startups", title: "Browse Startups Grid", enabled: true },
        { id: "stats_mcp", type: "stats_mcp", title: "Stats, AI Agent (MCP) & Story", enabled: true },
        { id: "testimonials_2", type: "testimonials_2", title: "Acquisition Testimonials Carousel", enabled: true },
        { id: "top_50", type: "top_50", title: "Top 50 Startups Leaderboard", enabled: true },
      ],
      footerGroups: FOOTER_GROUPS.map((g) => ({
        title: g.title,
        links: [...g.links],
      })),
      leftSponsors: [...LEFT_SPONSORS],
      rightSponsors: [...RIGHT_SPONSORS],
    };
  }
  return globalAdmin.__trustmrrSiteConfig;
}

export function updateSiteConfig(partial: Partial<SiteConfig>): SiteConfig {
  const current = getSiteConfig();
  globalAdmin.__trustmrrSiteConfig = {
    ...current,
    ...partial,
  };
  return globalAdmin.__trustmrrSiteConfig;
}

export function getAdminUsers(): AdminUser[] {
  if (!globalAdmin.__trustmrrUsers) {
    globalAdmin.__trustmrrUsers = [
      {
        id: "u-1",
        name: "Vitalii Dodonov",
        email: "vitalii@stan.store",
        role: "Seller",
        verifiedBuyer: true,
        joinedAt: "2026-11-12",
      },
      {
        id: "u-2",
        name: "Yoav Ayalon",
        email: "yoav@polifly.io",
        role: "Seller",
        verifiedBuyer: true,
        joinedAt: "2026-11-19",
      },
      {
        id: "u-3",
        name: "Sarah Chen",
        email: "sarah@microfund.vc",
        role: "Buyer",
        verifiedBuyer: true,
        joinedAt: "2026-12-03",
      },
      {
        id: "u-4",
        name: "Alex Rivera",
        email: "alex@leadbomb.co",
        role: "Buyer",
        verifiedBuyer: false,
        joinedAt: "2026-12-18",
      },
      {
        id: "u-5",
        name: "Faisal (Owner)",
        email: "admin@trustmrr.com",
        role: "Admin",
        verifiedBuyer: true,
        joinedAt: "2026-10-01",
      },
    ];
  }
  return globalAdmin.__trustmrrUsers;
}

export function updateAdminUser(
  id: string,
  patch: Partial<AdminUser>
): AdminUser[] {
  const list = getAdminUsers().map((u) => (u.id === id ? { ...u, ...patch } : u));
  globalAdmin.__trustmrrUsers = list;
  return list;
}

export function deleteAdminUser(id: string): AdminUser[] {
  const list = getAdminUsers().filter((u) => u.id !== id);
  globalAdmin.__trustmrrUsers = list;
  return list;
}

export function addAdminUser(user: Omit<AdminUser, "id" | "joinedAt">): AdminUser[] {
  const next: AdminUser = {
    ...user,
    id: `u-${Date.now()}`,
    joinedAt: new Date().toISOString().slice(0, 10),
  };
  const list = [next, ...getAdminUsers()];
  globalAdmin.__trustmrrUsers = list;
  return list;
}
