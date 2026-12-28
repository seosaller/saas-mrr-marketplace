"use client";

import React, { useState } from "react";
import { ArrowRight, Plus, Search } from "lucide-react";
import {
  BEST_DEALS,
  StartupListing,
  TESTIMONIALS,
} from "@/data/trustmrr-data";
import { ProviderBadge } from "./ProviderBadge";
import { useSiteConfig } from "./SiteConfigProvider";

export function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <div className="py-10 md:py-12 flex flex-col items-center text-center max-w-xl mx-auto">
      <p className="text-base md:text-lg font-medium text-foreground leading-relaxed mb-5">
        {current.quote}
        {current.blurredName && (
          <>
            <span className="inline-block blur-[4px] select-none bg-foreground/10 px-1.5 rounded mx-0.5">
              {current.blurredName}
            </span>
            <span> thanks to TrustMRR 🥳”</span>
          </>
        )}
      </p>

      <div className="flex items-center justify-center gap-3 mb-5">
        <div
          style={{ backgroundColor: current.avatarBg }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-xs"
        >
          {current.initials}
        </div>
        <div className="text-left">
          <div className="text-sm font-bold text-foreground leading-tight">
            {current.name}
          </div>
          <div className="text-xs text-muted-foreground leading-tight">
            {current.domain}
          </div>
        </div>
        <span className="ml-1 inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-400/15 text-amber-800 dark:text-amber-300 border border-amber-400/25 tabular-nums">
          {current.exitAmount}
        </span>
      </div>

      <div
        className="flex items-center justify-center gap-1.5"
        role="tablist"
        aria-label="Choose testimonial"
      >
        {TESTIMONIALS.map((t, idx) => (
          <button
            key={t.id}
            type="button"
            aria-label={`View testimonial from ${t.name}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? "w-4 bg-foreground"
                : "w-1.5 bg-foreground/20 hover:bg-foreground/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

interface HeroAndDealsProps {
  onOpenSearch: () => void;
  onOpenSell: () => void;
  onSelectStartup: (startup: StartupListing) => void;
}

export function HeroAndDeals({
  onOpenSearch,
  onOpenSell,
  onSelectStartup,
}: HeroAndDealsProps) {
  const { config } = useSiteConfig();
  return (
    <section id="top" className="pt-8 md:pt-12 pb-4">
      {/* Live visitor pill */}
      <div className="flex justify-center mb-5">
        <a
          href="#stats"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-foreground/[0.05] hover:bg-foreground/[0.09] transition-colors text-xs font-medium text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400/50 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="tabular-nums">
            <strong className="text-foreground font-semibold">
              {config.visitorsToday.toLocaleString("en-US")}
            </strong>{" "}
            visitors today
          </span>
        </a>
      </div>

      {/* Hero Heading */}
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-[1.12] mb-4">
          {config.heroTitle}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-7 max-w-xl mx-auto">
          {config.heroSubtitle}
        </p>

        {/* Search + Sell CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full sm:w-80 md:w-96 h-10 px-3.5 rounded-md bg-card border border-input shadow-xs flex items-center gap-2.5 text-sm text-muted-foreground hover:border-primary/40 transition-colors cursor-text text-left"
          >
            <Search className="w-4 h-4 shrink-0 opacity-60" />
            <span className="truncate">Search by name, market or MRR</span>
          </button>

          <button
            type="button"
            onClick={onOpenSell}
            className="w-full sm:w-auto h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer shadow-xs shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{config.sellStartupEnabled ? "Sell startup" : "Add startup"}</span>
          </button>
        </div>
      </div>

      {/* Best deals this week */}
      <div className="mt-2">
        <div className="flex items-center justify-between gap-4 mb-3">
          <h2 className="text-sm font-semibold text-muted-foreground">
            Best deals this week
          </h2>
          <a
            href="#browse"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent transition-colors shadow-2xs"
          >
            <span>View all 2,578 startups</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Marquee Carousel */}
        <div className="relative overflow-hidden -mx-4 px-4 py-1">
          <div className="animate-scroll-deals gap-3">
            {[...BEST_DEALS, ...BEST_DEALS].map((deal, idx) => (
              <button
                key={`${deal.id}-${idx}`}
                type="button"
                onClick={() => onSelectStartup(deal)}
                className="w-[220px] shrink-0 border border-border rounded-lg p-3 bg-background/80 hover:border-primary/35 hover:bg-background transition-all text-left cursor-pointer mr-3"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <div
                    style={{
                      backgroundColor: deal.logoBg,
                      color: deal.logoColor,
                    }}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
                  >
                    {deal.logoText}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-foreground truncate leading-tight">
                      {deal.name}
                    </div>
                    <div className="text-[10px] text-muted-foreground truncate">
                      {deal.categoryLabel}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <div>
                    <div className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground mb-0.5">
                      REVENUE
                    </div>
                    <div className="flex items-center gap-1 font-mono text-xs font-bold text-foreground tabular-nums">
                      <span>{deal.revenueFormatted}</span>
                      <ProviderBadge provider={deal.provider} size={11} />
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground mb-0.5">
                      PRICE
                    </div>
                    <div className="font-mono text-xs font-bold text-foreground tabular-nums">
                      {deal.askingPriceFormatted}
                    </div>
                  </div>
                  <div>
                    <div className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground mb-0.5">
                      MULTIPLE
                    </div>
                    <div className="font-mono text-xs font-bold text-foreground tabular-nums">
                      {deal.multiple}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* First Testimonials Carousel */}
      <TestimonialsCarousel />
    </section>
  );
}
