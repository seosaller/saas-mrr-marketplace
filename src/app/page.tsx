"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { HeroAndDeals, TestimonialsCarousel } from "@/components/HeroAndDeals";
import { BrowseStartups } from "@/components/BrowseStartups";
import { StatsAndMcpSection } from "@/components/StatsAndMcpSection";
import { Top50Table } from "@/components/Top50Table";
import { Footer } from "@/components/Footer";
import {
  LoginModal,
  NewsletterPopup,
  SearchModal,
  SellStartupModal,
} from "@/components/Modals";
import { useSiteConfig } from "@/components/SiteConfigProvider";
import { toStartupSlug } from "@/data/trustmrr-data";

export default function HomePage() {
  const router = useRouter();
  const { config } = useSiteConfig();
  const [searchOpen, setSearchOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);

  const goToStartup = (name: string) => {
    router.push(`/startup/${toStartupSlug(name)}`);
  };

  return (
    <>
      <Navbar
        onOpenAuth={() => setLoginOpen(true)}
        onOpenSell={() => setSellOpen(true)}
      />

      <main className="container mx-auto px-4 max-w-5xl">
        {config.homeSections
          .filter((sec) => sec.enabled)
          .map((sec) => {
            if (sec.type === "hero_deals") {
              return (
                <HeroAndDeals
                  key={sec.id}
                  onOpenSearch={() => setSearchOpen(true)}
                  onOpenSell={() => setSellOpen(true)}
                  onSelectStartup={(s) => goToStartup(s.name)}
                />
              );
            }
            if (sec.type === "browse_startups") {
              return (
                <BrowseStartups
                  key={sec.id}
                  selectedSlugs={sec.startupSlugs}
                  maxItems={sec.maxItems}
                  onAddStartup={() => setSellOpen(true)}
                  onSelectStartup={(s) => goToStartup(s.name)}
                />
              );
            }
            if (sec.type === "stats_mcp") {
              return (
                <StatsAndMcpSection
                  key={sec.id}
                  onOpenSearch={() => setSearchOpen(true)}
                  onOpenSell={() => setSellOpen(true)}
                  onSelectStartup={(s) => goToStartup(s.name)}
                />
              );
            }
            if (sec.type === "testimonials_2") {
              return (
                <div key={sec.id} className="border-t border-border">
                  <TestimonialsCarousel />
                </div>
              );
            }
            if (sec.type === "top_50") {
              return (
                <Top50Table
                  key={sec.id}
                  onAddStartup={() => setSellOpen(true)}
                  onSelectRow={(row) => goToStartup(row.name)}
                />
              );
            }
            return (
              <section
                key={sec.id}
                className="py-10 border-t border-border text-center"
              >
                <div className="rounded-2xl border border-border bg-card p-8 max-w-3xl mx-auto">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {sec.title}
                  </h2>
                  {sec.subtitle && (
                    <p className="text-sm text-muted-foreground mb-5">
                      {sec.subtitle}
                    </p>
                  )}
                  {sec.ctaText && (
                    <Link
                      href={sec.ctaHref || "/"}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90"
                    >
                      <span>{sec.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </section>
            );
          })}

        <Footer />
      </main>

      <NewsletterPopup />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectStartup={(s) => goToStartup(s.name)}
      />

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />

      <SellStartupModal open={sellOpen} onClose={() => setSellOpen(false)} />
    </>
  );
}
