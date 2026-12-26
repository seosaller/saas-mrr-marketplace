"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calculator, Plus, Sparkles, TrendingUp } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LoginModal, SellStartupModal } from "@/components/Modals";

export default function ValuationPage() {
  const [mrr, setMrr] = useState(3500);
  const [growth, setGrowth] = useState(15);
  const [churn, setChurn] = useState(3.5);
  const [margin, setMargin] = useState(88);
  const [niche, setNiche] = useState("SaaS");
  const [hours, setHours] = useState(4);
  const [sellOpen, setSellOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const valuation = useMemo(() => {
    const arr = mrr * 12;
    const annualProfit = Math.round(arr * (margin / 100));

    let baseMultiple = 1.8;
    if (niche === "AI") baseMultiple += 0.35;
    if (niche === "Developer Tools") baseMultiple += 0.25;
    if (niche === "Mobile App") baseMultiple -= 0.1;

    // Growth & churn adjustments
    baseMultiple += Math.min(1.4, Math.max(-0.5, growth * 0.03));
    baseMultiple -= Math.min(0.8, Math.max(0, (churn - 3) * 0.08));
    if (hours <= 5) baseMultiple += 0.2;
    if (hours >= 20) baseMultiple -= 0.3;

    const multiple = Number(Math.max(0.8, Math.min(4.8, baseMultiple)).toFixed(2));
    const midPrice = Math.round(arr * multiple);
    const lowPrice = Math.round(midPrice * 0.85);
    const highPrice = Math.round(midPrice * 1.18);

    return { arr, annualProfit, multiple, midPrice, lowPrice, highPrice };
  }, [mrr, growth, churn, margin, niche, hours]);

  return (
    <>
      <Navbar
        onOpenAuth={() => setLoginOpen(true)}
        onOpenSell={() => setSellOpen(true)}
      />

      <main className="container mx-auto px-4 max-w-5xl py-8 space-y-8">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to TrustMRR</span>
          </Link>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-foreground/[0.05] text-[11px] font-semibold text-foreground mb-3 ml-3">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>2026 Micro-SaaS Market Multiples</span>
          </div>

          <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-foreground mb-2">
            Startup Valuation Calculator
          </h1>
          <p className="text-sm text-muted-foreground max-w-2xl">
            Estimate what your SaaS, AI tool, or mobile app could sell for based
            on 228+ verified TrustMRR exits in the last 12 months.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Inputs */}
          <div className="lg:col-span-7 rounded-2xl border border-border bg-card p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Monthly Recurring Revenue (USD)
                </label>
                <input
                  type="number"
                  min={0}
                  value={mrr}
                  onChange={(e) => setMrr(Math.max(0, Number(e.target.value)))}
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background font-mono text-sm font-bold text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Category / Niche
                </label>
                <select
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground"
                >
                  <option value="SaaS">B2B SaaS</option>
                  <option value="AI">AI / Agents</option>
                  <option value="Developer Tools">Developer Tools</option>
                  <option value="Mobile App">Mobile App</option>
                  <option value="Marketplace">Marketplace</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  MoM Growth (%)
                </label>
                <input
                  type="number"
                  value={growth}
                  onChange={(e) => setGrowth(Number(e.target.value))}
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background font-mono text-sm text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Monthly Churn (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min={0}
                  max={100}
                  value={churn}
                  onChange={(e) => setChurn(Math.max(0, Number(e.target.value)))}
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background font-mono text-sm text-foreground"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-foreground mb-1.5">
                  Profit Margin (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={margin}
                  onChange={(e) =>
                    setMargin(Math.min(100, Math.max(0, Number(e.target.value))))
                  }
                  className="w-full h-10 px-3 rounded-lg border border-input bg-background font-mono text-sm text-foreground"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-semibold text-foreground">
                  Founder Time Required (hours / week)
                </span>
                <span className="font-mono font-bold text-foreground">
                  {hours} hrs/wk
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={40}
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
            </div>
          </div>

          {/* Output Valuation Card */}
          <div className="lg:col-span-5 rounded-2xl border border-border bg-card p-6 space-y-5 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              <Calculator className="w-4 h-4" />
              <span>Estimated Asking Price</span>
            </div>

            <div>
              <div className="font-mono text-4xl font-bold text-foreground tabular-nums">
                ${valuation.midPrice.toLocaleString("en-US")}
              </div>
              <div className="text-xs text-muted-foreground mt-1 font-mono">
                Range: ${valuation.lowPrice.toLocaleString("en-US")} – $
                {valuation.highPrice.toLocaleString("en-US")}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-muted/60 border border-border">
              <div>
                <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                  Multiple
                </div>
                <div className="font-mono text-sm font-bold text-foreground flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5 text-green-600" />
                  {valuation.multiple}x ARR
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                  Annual Rev
                </div>
                <div className="font-mono text-sm font-bold text-foreground">
                  ${valuation.arr.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                  Net Profit/yr
                </div>
                <div className="font-mono text-sm font-bold text-foreground">
                  ${valuation.annualProfit.toLocaleString("en-US")}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSellOpen(true)}
              className="w-full h-11 rounded-xl bg-primary text-primary-foreground text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>List startup at ${valuation.midPrice.toLocaleString("en-US")}</span>
            </button>
          </div>
        </div>

        <Footer />
      </main>

      <SellStartupModal open={sellOpen} onClose={() => setSellOpen(false)} />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
