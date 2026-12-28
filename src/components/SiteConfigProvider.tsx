"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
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

export interface ClientSiteConfig {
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

const DEFAULT_CONFIG: ClientSiteConfig = {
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
  footerGroups: FOOTER_GROUPS,
  leftSponsors: LEFT_SPONSORS,
  rightSponsors: RIGHT_SPONSORS,
};

interface SiteConfigContextValue {
  config: ClientSiteConfig;
  setConfig: React.Dispatch<React.SetStateAction<ClientSiteConfig>>;
  refreshConfig: () => Promise<void>;
}

const SiteConfigContext = createContext<SiteConfigContextValue>({
  config: DEFAULT_CONFIG,
  setConfig: () => {},
  refreshConfig: async () => {},
});

export function useSiteConfig() {
  return useContext(SiteConfigContext);
}

export function SiteConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<ClientSiteConfig>(DEFAULT_CONFIG);

  const refreshConfig = async () => {
    try {
      const res = await fetch("/api/admin/config", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as { config: ClientSiteConfig };
        if (data.config) setConfig(data.config);
      }
    } catch {
      // Keep default on network error
    }
  };

  useEffect(() => {
    refreshConfig();
  }, []);

  return (
    <SiteConfigContext.Provider value={{ config, setConfig, refreshConfig }}>
      {children}
    </SiteConfigContext.Provider>
  );
}
