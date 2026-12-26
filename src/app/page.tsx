"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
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
import { toStartupSlug } from "@/data/trustmrr-data";

export default function HomePage() {
  const router = useRouter();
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
        <HeroAndDeals
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSell={() => setSellOpen(true)}
          onSelectStartup={(s) => goToStartup(s.name)}
        />

        <BrowseStartups onSelectStartup={(s) => goToStartup(s.name)} />

        <StatsAndMcpSection
          onOpenSearch={() => setSearchOpen(true)}
          onOpenSell={() => setSellOpen(true)}
          onSelectStartup={(s) => goToStartup(s.name)}
        />

        {/* Second Testimonials Carousel above Top 50 */}
        <div className="border-t border-border">
          <TestimonialsCarousel />
        </div>

        <Top50Table onSelectRow={(row) => goToStartup(row.name)} />

        <Footer />
      </main>

      {/* Floating Newsletter Popup */}
      <NewsletterPopup />

      {/* Interactive Modals (no signup/login gate on browsing or search!) */}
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
