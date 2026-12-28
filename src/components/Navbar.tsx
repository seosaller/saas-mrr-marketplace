"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { TrustMRRLogo } from "./ProviderBadge";
import { useSiteConfig } from "./SiteConfigProvider";

interface NavbarProps {
  onOpenAuth: () => void;
  onOpenSell: () => void;
}

export function Navbar({ onOpenAuth, onOpenSell }: NavbarProps) {
  const { config } = useSiteConfig();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<"buyers" | "sellers" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 max-lg:top-14 z-40 border-b transition-[background-color,border-color] duration-200 ${
        scrolled
          ? "bg-muted/95 backdrop-blur-md border-border"
          : "bg-muted border-transparent"
      }`}
    >
      <div className="container mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-4 md:h-16 md:gap-6">
        <div className="flex items-center gap-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground hover:opacity-85 transition-opacity"
          >
            {config.logoUrl ? (
              <img
                src={config.logoUrl}
                alt={config.brandName}
                className="w-6 h-6 rounded object-cover"
              />
            ) : (
              <span style={{ color: config.logoColor }}>
                <TrustMRRLogo className="w-6 h-6" />
              </span>
            )}
            <span>{config.brandName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1 relative">
            {/* Buyers Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("buyers")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "buyers" ? null : "buyers")
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors cursor-pointer"
              >
                <span>Buyers</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openMenu === "buyers" && (
                <div className="absolute left-0 top-full pt-1.5 w-80 z-50">
                  <div className="rounded-xl border border-border bg-card p-2 shadow-lg">
                    <a
                      href="#browse"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg p-2.5 hover:bg-accent transition-colors"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Startups for sale
                      </div>
                      <div className="text-xs text-muted-foreground">
                        2,578 listings with verified revenue
                      </div>
                    </a>
                    <a
                      href="#categories"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg p-2.5 hover:bg-accent transition-colors"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Categories
                      </div>
                      <div className="text-xs text-muted-foreground">
                        SaaS, AI, mobile apps and more
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenAuth();
                      }}
                      className="w-full text-left block rounded-lg p-2.5 hover:bg-accent transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Advanced search
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Filter by revenue, growth and price
                      </div>
                    </button>
                    <a
                      href="#why-trustmrr"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg p-2.5 hover:bg-accent transition-colors"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Fees
                      </div>
                      <div className="text-xs text-muted-foreground">
                        3% at closing, split with the seller
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Sellers Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("sellers")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenu(openMenu === "sellers" ? null : "sellers")
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors cursor-pointer"
              >
                <span>Sellers</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70" />
              </button>

              {openMenu === "sellers" && (
                <div className="absolute left-0 top-full pt-1.5 w-80 z-50">
                  <div className="rounded-xl border border-border bg-card p-2 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenSell();
                      }}
                      className="w-full text-left block rounded-lg p-2.5 hover:bg-accent transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        {config.sellStartupEnabled
                          ? "List your startup for sale"
                          : "Add your startup"}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {config.sellStartupEnabled
                          ? "Connect your payment provider to verify revenue"
                          : "Add a startup to the verified directory"}
                      </div>
                    </button>
                    <a
                      href="#why-trustmrr"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg p-2.5 hover:bg-accent transition-colors"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Why sell on TrustMRR
                      </div>
                      <div className="text-xs text-muted-foreground">
                        228 startups sold in the last 12 months
                      </div>
                    </a>
                    <a
                      href="#why-trustmrr"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg p-2.5 hover:bg-accent transition-colors"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Fees
                      </div>
                      <div className="text-xs text-muted-foreground">
                        3% at closing, split with the buyer
                      </div>
                    </a>
                    <a
                      href="#leaderboard"
                      onClick={() => setOpenMenu(null)}
                      className="block rounded-lg p-2.5 hover:bg-accent transition-colors"
                    >
                      <div className="text-sm font-semibold text-foreground">
                        Founder feed
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Updates from founders
                      </div>
                    </a>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/valuation"
              className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors"
            >
              Valuation
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-foreground/[0.04] transition-colors"
            >
              Admin
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-3.5 py-1.5 rounded-md border border-border bg-card text-sm font-medium text-foreground hover:bg-accent transition-colors cursor-pointer shadow-2xs"
          >
            Log in
          </button>

          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-md border border-border bg-card text-foreground cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-card px-4 py-3 space-y-2">
          <a
            href="#browse"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-sm font-medium text-foreground"
          >
            Startups for sale (2,578)
          </a>
          <a
            href="#categories"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-sm font-medium text-foreground"
          >
            Categories
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenSell();
            }}
            className="block w-full text-left py-1.5 text-sm font-medium text-foreground cursor-pointer"
          >
            {config.sellStartupEnabled ? "List your startup for sale" : "Add startup"}
          </button>
          <a
            href="#leaderboard"
            onClick={() => setMobileOpen(false)}
            className="block py-1.5 text-sm font-medium text-foreground"
          >
            Top 50 startups
          </a>
        </div>
      )}
    </header>
  );
}
