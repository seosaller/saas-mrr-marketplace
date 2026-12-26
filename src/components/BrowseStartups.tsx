"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Eye, HandCoins, Plus, RefreshCw } from "lucide-react";
import {
  ACQUIRE_LINKS,
  BROWSE_CATEGORIES,
  BROWSE_STARTUPS,
  CATEGORY_TABS,
  StartupListing,
  toStartupSlug,
} from "@/data/trustmrr-data";
import { ProviderBadge } from "./ProviderBadge";

type SortOption = "best" | "revenue" | "price-low" | "growth";

export function BrowseStartups({
  onSelectStartup,
  selectedSlugs,
  maxItems = 6,
  onAddStartup,
}: {
  onSelectStartup: (startup: StartupListing) => void;
  selectedSlugs?: string[];
  maxItems?: number;
  onAddStartup?: () => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("best");
  const [liveList, setLiveList] = useState<StartupListing[]>(
    BROWSE_STARTUPS.slice(0, maxItems)
  );
  const [syncing, setSyncing] = useState(false);

  const fetchStartups = async (cat: string, sort: SortOption) => {
    setSyncing(true);
    try {
      const res = await fetch(
        `/api/startups?category=${encodeURIComponent(cat)}&sort=${encodeURIComponent(sort)}`,
        { cache: "no-store" }
      );
      if (res.ok) {
        const data = (await res.json()) as { startups: StartupListing[] };
        const pool =
          selectedSlugs && selectedSlugs.length > 0
            ? data.startups.filter((s) =>
                selectedSlugs.includes(toStartupSlug(s.name))
              )
            : data.startups;
        setLiveList(pool.slice(0, maxItems));
      }
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    fetchStartups(activeCategory, sortBy);
    const id = setInterval(() => fetchStartups(activeCategory, sortBy), 30000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory, sortBy, maxItems, selectedSlugs?.join(",")]);

  const filtered = liveList;

  return (
    <section id="browse" className="py-10 md:py-14">
      {/* Heading */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-2">
            Browse startups with verified revenue
          </h2>
        <p className="text-sm text-muted-foreground leading-relaxed flex flex-wrap items-center gap-x-1.5 gap-y-1">
          <span>Revenue, MRR and growth on every listing come straight from</span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground">
            <ProviderBadge provider="stripe" size={14} /> Stripe,
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground">
            <ProviderBadge provider="lemonsqueezy" size={14} /> LemonSqueezy,
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground">
            <ProviderBadge provider="polar" size={14} /> Polar
          </span>
          <span>and</span>
          <span className="inline-flex items-center gap-1 font-semibold text-foreground">
            <ProviderBadge provider="paddle" size={14} />
            <ProviderBadge provider="revenuecat" size={14} /> 9 more
          </span>
          <span>payment providers. Nothing is typed in by the seller.</span>
        </p>
        </div>
        {onAddStartup && (
          <button
            type="button"
            onClick={onAddStartup}
            className="h-9 px-3.5 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent inline-flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Startup</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-5">
        <div
          role="tablist"
          aria-label="Startup categories"
          className="flex items-center gap-1 overflow-x-auto bg-black/[0.06] dark:bg-white/[0.06] rounded-lg p-[3px] min-h-10"
        >
          {CATEGORY_TABS.map((tab) => {
            const active = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? "bg-card text-foreground shadow-2xs font-semibold"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <span>{tab.label}</span>
                <span className="text-[11px] opacity-60 tabular-nums">
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Sort Dropdown + Live Sync */}
        <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
          <button
            type="button"
            onClick={() => fetchStartups(activeCategory, sortBy)}
            title="Refresh live API data"
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[11px] text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <RefreshCw className={`w-3 h-3 ${syncing ? "animate-spin" : ""}`} />
            <span>Live</span>
          </button>

          <div className="relative">
            <select
              aria-label="Sort startups"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="appearance-none bg-transparent pr-6 pl-2 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer focus:outline-none"
            >
              <option value="best">Sort: Best deals</option>
              <option value="revenue">Sort: Highest revenue</option>
              <option value="price-low">Sort: Lowest price</option>
              <option value="growth">Sort: Fastest growth</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-1 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
          </div>
        </div>
      </div>

      {/* 6-Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectStartup(item)}
            style={
              item.featuredBg
                ? { backgroundColor: item.featuredBg }
                : undefined
            }
            className={`group relative rounded-xl border border-border p-4 text-left transition-all hover:border-primary/35 hover:shadow-sm cursor-pointer flex flex-col justify-between min-h-[210px] ${
              item.isPremium ? "premium-shimmer-bg dark:!bg-card" : "bg-card/85"
            }`}
          >
            {/* Top-right views & offers pill */}
            <div className="absolute top-3 right-3 inline-flex items-center gap-2 text-[11px] text-muted-foreground bg-background/70 dark:bg-muted/70 backdrop-blur-xs px-2 py-0.5 rounded-full border border-border/60 tabular-nums">
              <span className="inline-flex items-center gap-1">
                <Eye className="w-3 h-3" />
                {item.views}
              </span>
              <span className="inline-flex items-center gap-1">
                <HandCoins className="w-3 h-3" />
                {item.offers}
              </span>
            </div>

            <div>
              {/* Logo + Name + Category */}
              <div className="flex items-start gap-3 mb-3 pr-20">
                <div
                  style={{
                    backgroundColor: item.logoBg,
                    color: item.logoColor,
                  }}
                  className={`w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold shrink-0 shadow-2xs overflow-hidden ${
                    item.isAnonymous ? "blur-[2px]" : ""
                  }`}
                >
                  {item.logoUrl ? (
                    <img
                      src={item.logoUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    item.logoText
                  )}
                </div>
                <div className="min-w-0 pt-0.5">
                  <h3
                    className={`text-base font-bold text-foreground truncate leading-tight mb-1 ${
                      item.isAnonymous ? "blur-[4px] select-none" : ""
                    }`}
                  >
                    {item.name}
                  </h3>
                  <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-medium bg-foreground/[0.06] text-muted-foreground">
                    {item.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4">
                {item.description}
              </p>
            </div>

            {/* Bottom 3-Column Metrics */}
            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-border/60">
              <div>
                <div className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground mb-0.5">
                  REVENUE (30D)
                </div>
                <div className="flex items-center gap-1 flex-wrap font-mono text-xs font-bold text-foreground tabular-nums">
                  <span>{item.revenueFormatted}</span>
                  <ProviderBadge provider={item.provider} size={11} />
                  <span
                    className={`text-[10px] font-semibold ${
                      item.momGrowth >= 0
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-500 dark:text-red-400"
                    }`}
                  >
                    {item.momGrowth >= 0
                      ? `↑${item.momGrowth}%`
                      : `↓${Math.abs(item.momGrowth)}%`}
                  </span>
                </div>
              </div>

              <div>
                <div className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground mb-0.5">
                  ASKING PRICE
                </div>
                <div className="font-mono text-xs font-bold text-foreground tabular-nums">
                  {item.originalPriceFormatted && (
                    <span className="line-through text-muted-foreground font-normal mr-1 text-[11px]">
                      {item.originalPriceFormatted}
                    </span>
                  )}
                  <span>{item.askingPriceFormatted}</span>
                </div>
              </div>

              <div>
                <div className="text-[9px] uppercase tracking-wider font-semibold text-muted-foreground mb-0.5">
                  MULTIPLE
                </div>
                <div className="font-mono text-xs font-bold text-foreground tabular-nums">
                  {item.multiple}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Full-pill CTA */}
      <div className="flex justify-center mb-10">
        <a
          href="#leaderboard"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
        >
          <span>See all 2,578 startups for sale</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>

      {/* Category & Acquire Links */}
      <div id="categories" className="space-y-3 text-xs text-muted-foreground border-t border-border pt-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="font-semibold text-foreground">
            Browse by category:
          </span>
          {BROWSE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                const match = CATEGORY_TABS.find(
                  (t) =>
                    t.label.toLowerCase() === cat.toLowerCase() ||
                    (cat === "Artificial Intelligence" && t.id === "AI")
                );
                setActiveCategory(match ? match.id : "All");
              }}
              className="hover:text-foreground underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
          <span className="font-semibold text-foreground">
            Startups for sale:
          </span>
          {ACQUIRE_LINKS.map((link) => (
            <button
              key={link}
              type="button"
              onClick={() => {
                if (link === "Under $10K" || link === "Under $50K") {
                  setSortBy("price-low");
                } else if (link === "AI" || link === "SaaS" || link === "Mobile apps") {
                  setActiveCategory(link);
                }
              }}
              className="hover:text-foreground underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              {link}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
