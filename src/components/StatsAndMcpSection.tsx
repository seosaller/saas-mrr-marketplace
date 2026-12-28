"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Plus,
  Search,
  ShoppingBag,
  Users,
} from "lucide-react";
import { TrustMRRLogo } from "./ProviderBadge";
import { BROWSE_STARTUPS, StartupListing } from "@/data/trustmrr-data";
import { useSiteConfig } from "./SiteConfigProvider";

function useCountUp(target: number, active: boolean, duration = 1100) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start: number | null = null;
    let rafId = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, duration]);
  return val;
}

export function StatsAndMcpSection({
  onOpenSearch,
  onOpenSell,
  onSelectStartup,
}: {
  onOpenSearch: () => void;
  onOpenSell: () => void;
  onSelectStartup: (startup: StartupListing) => void;
}) {
  const { config } = useSiteConfig();
  const statsRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [copied, setCopied] = useState(false);
  const [toolExpanded, setToolExpanded] = useState(false);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const soldCount = useCountUp(228, inView);
  const buyersCount = useCountUp(9961, inView);
  const daysCount = useCountUp(23, inView);

  const handleCopyMcp = () => {
    navigator.clipboard?.writeText("https://trustmrr.com/api/mcp");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const leadbomb = BROWSE_STARTUPS.find((s) => s.id === "leadbomb")!;
  const bettrbot = BROWSE_STARTUPS.find((s) => s.id === "bettrbot")!;

  return (
    <>
      {/* TrustMRR in numbers */}
      <section
        id="stats"
        ref={statsRef}
        className="py-12 md:py-16 border-t border-border text-center"
      >
        <p className="text-xl md:text-3xl font-bold tracking-tight text-foreground leading-snug max-w-3xl mx-auto mb-8">
          In the last 12 months,{" "}
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-lg md:text-2xl align-middle tabular-nums">
            <ShoppingBag className="w-4 h-4 md:w-5 md:h-5" />
            {soldCount}
          </span>{" "}
          startups were sold on TrustMRR.{" "}
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-lg md:text-2xl align-middle tabular-nums">
            <Users className="w-4 h-4 md:w-5 md:h-5" />
            {buyersCount.toLocaleString("en-US")}
          </span>{" "}
          buyers are looking for the next one, and deals close in{" "}
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md bg-primary text-primary-foreground text-lg md:text-2xl align-middle tabular-nums">
            <Clock className="w-4 h-4 md:w-5 md:h-5" />
            {daysCount}
          </span>{" "}
          days on average.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full sm:w-80 h-10 px-3.5 rounded-md bg-card border border-input shadow-xs flex items-center gap-2.5 text-sm text-muted-foreground hover:border-primary/40 transition-colors cursor-text text-left"
          >
            <Search className="w-4 h-4 shrink-0 opacity-60" />
            <span>Search by name, market or MRR</span>
          </button>

          <button
            type="button"
            onClick={onOpenSell}
            className="w-full sm:w-auto h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>{config.sellStartupEnabled ? "Sell startup" : "Add startup"}</span>
          </button>
        </div>
      </section>

      {/* AI Agent / MCP Section */}
      <section className="py-12 md:py-16 border-t border-border">
        <div className="text-center max-w-2xl mx-auto mb-10">
          {/* 5 App Icons */}
          <div className="flex items-center justify-center gap-3 mb-5">
            {[
              { label: "ChatGPT", bg: "#10a37f", txt: "G" },
              { label: "Claude", bg: "#d97757", txt: "✳" },
              { label: "Cursor", bg: "#18181b", txt: "⌘" },
              { label: "Codex", bg: "#2563eb", txt: "</>" },
              { label: "Grok", bg: "#0f172a", txt: "X" },
            ].map((app) => (
              <div
                key={app.label}
                title={app.label}
                style={{ backgroundColor: app.bg }}
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-bold shadow-xs"
              >
                {app.txt}
              </div>
            ))}
          </div>

          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-2">
            Your AI agent can buy and sell startups too
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Connect Claude, ChatGPT or Cursor to TrustMRR. Your agent reads the
            same verified numbers you see here, to shortlist startups to buy or
            to price the one you&apos;re selling.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Left: Mock Chat Window */}
          <div className="rounded-2xl border border-border bg-card shadow-sm overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-muted/40">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-400/80" />
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                New chat
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-background border border-border text-[10px] font-semibold text-foreground">
                <TrustMRRLogo className="w-3 h-3" />
                TrustMRR connected
              </span>
            </div>

            <div className="p-4 space-y-4">
              <div className="flex justify-end">
                <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-muted px-3.5 py-2.5 text-xs text-foreground">
                  Find me a SaaS for sale under $50K that makes at least $2K a
                  month.
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="w-6 h-6 rounded-md bg-orange-500/15 text-orange-600 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  ✳
                </div>
                <div className="space-y-2.5 flex-1 min-w-0">
                  <button
                    type="button"
                    onClick={() => setToolExpanded((v) => !v)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-muted/60 text-[11px] text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <span>Used TrustMRR</span>
                    <code className="font-mono font-semibold text-foreground">
                      list_startups
                    </code>
                    <ChevronRight
                      className={`w-3 h-3 transition-transform ${
                        toolExpanded ? "rotate-90" : ""
                      }`}
                    />
                  </button>

                  {toolExpanded && (
                    <pre className="rounded-lg bg-zinc-950 text-zinc-200 p-2.5 text-[10px] font-mono overflow-x-auto">
                      {`{ "category": "SaaS", "max_price": 50000, "min_mrr": 2000 }`}
                    </pre>
                  )}

                  <p className="text-xs text-foreground leading-relaxed">
                    I found 2 SaaS startups for sale under $50K, each with
                    verified revenue above $2K a month:
                  </p>

                  <div className="space-y-2">
                    {[leadbomb, bettrbot].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => onSelectStartup(st)}
                        className="w-full flex items-center justify-between p-2.5 rounded-xl border border-border bg-background hover:border-primary/40 transition-colors cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            style={{
                              backgroundColor: st.logoBg,
                              color: st.logoColor,
                            }}
                            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0"
                          >
                            {st.logoText}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-foreground truncate">
                              {st.name}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              Asking {st.askingPriceFormatted}
                            </div>
                          </div>
                        </div>
                        <div className="font-mono text-xs font-bold text-foreground tabular-nums shrink-0">
                          {st.revenueFormatted}/mo
                        </div>
                      </button>
                    ))}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    Want me to pull the full details of one of them?
                  </p>
                </div>
              </div>
            </div>

            <div className="px-4 pb-3">
              <div className="flex items-center justify-between rounded-full border border-border bg-muted/40 px-3.5 py-2 text-xs text-muted-foreground">
                <span>Reply...</span>
                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  <ArrowUp className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>

          {/* Right: 3-Step Setup */}
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full border border-border bg-card flex items-center justify-center text-xs font-bold shrink-0">
                1
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-bold text-foreground mb-1">
                  Add TrustMRR to your AI app
                </h3>
                <p className="text-xs text-muted-foreground mb-2.5">
                  Paste this server URL in the MCP or connector settings.
                </p>
                <div className="rounded-xl bg-zinc-950 text-zinc-100 p-3.5 border border-zinc-800">
                  <div className="flex items-center justify-between text-[11px] text-zinc-400 mb-2">
                    <span>MCP server</span>
                    <button
                      type="button"
                      onClick={handleCopyMcp}
                      className="inline-flex items-center gap-1 hover:text-white transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-green-400" />
                          <span className="text-green-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <code className="font-mono text-xs text-white break-all">
                    https://trustmrr.com/api/mcp
                  </code>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full border border-border bg-card flex items-center justify-center text-xs font-bold shrink-0">
                2
              </span>
              <div>
                <h3 className="text-sm font-bold text-foreground mb-1">
                  Connect your account
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Browsing works without one. To filter by price, revenue or
                  category, ChatGPT signs in to TrustMRR, and Claude or Cursor
                  use an{" "}
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="underline underline-offset-4 text-foreground hover:opacity-80 cursor-pointer"
                  >
                    API key
                  </button>
                  .
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full border border-border bg-card flex items-center justify-center text-xs font-bold shrink-0">
                3
              </span>
              <div>
                <h3 className="text-sm font-bold text-foreground mb-1">
                  Ask in plain words
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                  &ldquo;Show AI startups for sale under $20K that grew last
                  month&rdquo; or &ldquo;What do SaaS startups with $5K MRR ask
                  for?&rdquo;
                </p>
                <div className="flex items-center gap-4 text-xs font-medium text-foreground">
                  <a
                    href="#mcp-docs"
                    className="underline underline-offset-4 hover:opacity-75"
                  >
                    MCP docs
                  </a>
                  <a
                    href="#api-docs"
                    className="underline underline-offset-4 hover:opacity-75"
                  >
                    API docs
                  </a>
                  <a
                    href="#llms-txt"
                    className="underline underline-offset-4 hover:opacity-75"
                  >
                    llms.txt
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why I built TrustMRR */}
      <section id="why-trustmrr" className="py-12 md:py-16 border-t border-border">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground mb-6">
            Why I built TrustMRR
          </h2>

          <div className="space-y-4 text-sm md:text-base text-muted-foreground leading-relaxed">
            <p>
              Hey, I&apos;m{" "}
              <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
                <span className="w-5 h-5 rounded-full bg-amber-500 text-white inline-flex items-center justify-center text-[10px] font-bold">
                  ML
                </span>
                Marc
              </span>
              . After building{" "}
              <span className="font-semibold text-foreground">ShipFast</span>{" "}
              ($1.3M revenue) and a dozen other profitable micro-startups, I got
              tired of seeing fake revenue screenshots everywhere on X and
              startup marketplaces.
            </p>
            <p>
              Traditional marketplaces like Flippa and Acquire.com charge
              steep broker fees (10–15%), bury listings behind NDAs, and still
              rely on sellers typing numbers into spreadsheets.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-4">
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="text-sm font-bold text-foreground mb-1">
                  1. Open.
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Every MRR, churn, and revenue figure is pulled straight from
                  Stripe, LemonSqueezy, Polar, and 9 more providers.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="text-sm font-bold text-foreground mb-1">
                  2. Fast.
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Just 3% at closing split between buyer and seller. Deals close
                  in 23 days on average without middlemen.
                </p>
              </div>
              <div className="rounded-xl border border-border bg-card p-4">
                <div className="text-sm font-bold text-foreground mb-1">
                  3. AI agent first.
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Built with native MCP &amp; REST APIs so Claude, ChatGPT, and
                  Cursor can discover and evaluate startups for you.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={onOpenSearch}
              className="w-full sm:w-80 h-10 px-3.5 rounded-md bg-card border border-input shadow-xs flex items-center gap-2.5 text-sm text-muted-foreground hover:border-primary/40 transition-colors cursor-text text-left"
            >
              <Search className="w-4 h-4 shrink-0 opacity-60" />
              <span>Search by name, market or MRR</span>
            </button>

            <button
              type="button"
              onClick={onOpenSell}
              className="w-full sm:w-auto h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>{config.sellStartupEnabled ? "Sell startup" : "Add startup"}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
