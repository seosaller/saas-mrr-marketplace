"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  FOOTER_GROUPS,
  LEFT_SPONSORS,
  RIGHT_SPONSORS,
  SponsorItem,
} from "@/data/trustmrr-data";

export interface ClientSiteConfig {
  brandName: string;
  logoColor: string;
  logoUrl: string;
  heroTitle: string;
  heroSubtitle: string;
  visitorsToday: number;
  footerLegal: string;
  contactEmail: string;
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
