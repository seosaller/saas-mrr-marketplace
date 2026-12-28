"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  Code2,
  Coins,
  DollarSign,
  ExternalLink,
  Eye,
  FileText,
  Gauge,
  Heart,
  Info,
  Lightbulb,
  MessageSquare,
  Plus,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  BROWSE_STARTUPS,
  StartupFullDetail,
  toStartupSlug,
} from "@/data/trustmrr-data";
import { ProviderBadge, TrustMRRLogo } from "./ProviderBadge";
import { useSiteConfig } from "./SiteConfigProvider";
import { TestimonialsCarousel } from "./HeroAndDeals";
import { Footer } from "./Footer";
import { SearchModal, SellStartupModal } from "./Modals";
import {
  ShareVerifiedCardModal,
  StartupExtraSections,
} from "./StartupDetailSections";

type PeriodKey = "24h" | "7d" | "30d" | "3m" | "6m" | "12m" | "all";

const PERIOD_LABELS: Record<PeriodKey, string> = {
  "24h": "Last 24 hours",
  "7d": "Last 7 days",
  "30d": "Last 30 days",
  "3m": "Last 3 months",
  "6m": "Last 6 months",
  "12m": "Last 12 months",
  all: "All time",
};

function generateSeries(baseRevenue: number, period: PeriodKey) {
  const counts: Record<PeriodKey, number> = {
    "24h": 12,
    "7d": 7,
    "30d": 18,
    "3m": 15,
    "6m": 12,
    "12m": 12,
    all: 16,
  };
  const n = counts[period];
  const dailyAvg = Math.max(40, Math.round(baseRevenue / 16));
  const pattern = [0.8, 0.95, 0.4, 2.2, 0.0, 0.95, 0.0, 0.0, 0.9, 0.4, 0.9, 0.4, 0.9, 1.1, 0.0, 0.95, 0.98, 0.4];
  const prevPattern = [0.9, 0.6, 0.1, 0.2, 2.4, 0.1, 2.5, 0.1, 0.1, 0.1, 0.1, 0.1, 1.9, 0.5, 0.9, 2.1, 1.7, 0.9];

  const labels30d = [
    "Nov 28", "Nov 30", "Dec 1", "Dec 2", "Dec 4", "Dec 6",
    "Dec 7", "Dec 9", "Dec 10", "Dec 12", "Dec 13", "Dec 15",
    "Dec 16", "Dec 18", "Dec 19", "Dec 22", "Dec 24", "Dec 26",
  ];

  return Array.from({ length: n }, (_, i) => {
    const mult = pattern[i % pattern.length];
    const prevMult = prevPattern[i % prevPattern.length];
    return {
      label: labels30d[i % labels30d.length],
      value: Math.round(dailyAvg * mult * (period === "all" ? 4.2 : 1)),
      prev: Math.round(dailyAvg * prevMult * (period === "all" ? 3.5 : 1)),
    };
  });
}

export function StartupDetailPage({ detail }: { detail: StartupFullDetail }) {
  const router = useRouter();
  const { config } = useSiteConfig();
  const [period, setPeriod] = useState<PeriodKey>("30d");
  const [metric, setMetric] = useState<"revenue" | "mrr" | "churn">("revenue");
  const [comparePrev, setComparePrev] = useState(true);
  const [trendView, setTrendView] = useState(false);
  const [chartStyle, setChartStyle] = useState<"classic" | "dither">("classic");
  const [saved, setSaved] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [showMargin, setShowMargin] = useState(false);
  const [dealSheetOpen, setDealSheetOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [liveSyncedAt, setLiveSyncedAt] = useState<string>("");
  const [syncing, setSyncing] = useState(false);

  const syncFromApi = async () => {
    setSyncing(true);
    try {
      const res = await fetch(`/api/startups/${detail.slug}`, {
        cache: "no-store",
      });
      if (res.ok) {
        const data = (await res.json()) as { syncedAt: string };
        setLiveSyncedAt(new Date(data.syncedAt).toLocaleTimeString());
      }
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    syncFromApi();
    const id = setInterval(syncFromApi, 30000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detail.slug]);

  const series = useMemo(
    () => generateSeries(detail.revenue30d, period),
    [detail.revenue30d, period]
  );

  const maxVal = useMemo(() => {
    const m = Math.max(
      ...series.map((d) => Math.max(d.value, comparePrev ? d.prev : 0)),
      100
    );
    return Math.ceil(m / 150) * 150;
  }, [series, comparePrev]);

  const width = 760;
  const height = 240;
  const padL = 44;
  const padR = 16;
  const padT = 16;
  const padB = 28;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const toX = (i: number) =>
    padL + (i / Math.max(1, series.length - 1)) * plotW;
  const toY = (v: number) => padT + plotH - (v / maxVal) * plotH;

  const primaryLine = series
    .map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(d.value).toFixed(1)}`)
    .join(" ");

  const primaryArea = `${primaryLine} L ${toX(series.length - 1).toFixed(1)} ${(
    padT + plotH
  ).toFixed(1)} L ${toX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const prevLine = series
    .map((d, i) => `${i === 0 ? "M" : "L"} ${toX(i).toFixed(1)} ${toY(d.prev).toFixed(1)}`)
    .join(" ");

  const prevArea = `${prevLine} L ${toX(series.length - 1).toFixed(1)} ${(
    padT + plotH
  ).toFixed(1)} L ${toX(0).toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;

  const affiliateReward = Math.round(detail.askingPrice * 0.015);
  const moreStartups = BROWSE_STARTUPS.filter(
    (s) => toStartupSlug(s.name) !== detail.slug
  ).slice(0, 6);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  return (
    <>
      <main className="container mx-auto px-4 max-w-5xl py-4 md:py-6 space-y-6">
          {/* 1. Sticky Top For-Sale Banner (only when sellStartupEnabled is ON) */}
          {config.sellStartupEnabled && detail.isForSale && (
            <div className="sticky top-3 max-lg:top-16 z-40 rounded-xl border border-amber-200 dark:border-amber-800/50 bg-amber-50/95 dark:bg-amber-950/60 backdrop-blur-md px-4 py-3 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-amber-950 dark:text-amber-100">
                  <button
                    type="button"
                    onClick={handleBack}
                    aria-label="Back to previous page"
                    className="p-1 -ml-1 rounded-md hover:bg-amber-200/50 dark:hover:bg-amber-800/40 transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <span>
                    This startup is for sale. Asking price:{" "}
                    {detail.originalPriceFormatted && (
                      <span className="line-through opacity-55 mr-1.5 font-mono">
                        {detail.originalPriceFormatted}
                      </span>
                    )}
                    <strong className="font-mono font-bold">
                      {detail.askingPriceFormatted}
                    </strong>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 pl-6">
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-200/60 dark:bg-amber-900/60 text-[11px] font-medium text-amber-900 dark:text-amber-200">
                    <TrendingUp className="w-3 h-3" />
                    {detail.multiple} revenue
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-200/60 dark:bg-amber-900/60 text-[11px] font-medium text-amber-900 dark:text-amber-200">
                    <Eye className="w-3 h-3" />
                    {detail.viewsCount} people saw this
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-200/60 dark:bg-amber-900/60 text-[11px] font-medium text-amber-900 dark:text-amber-200">
                    <Users className="w-3 h-3" />
                    {detail.buyersInterested} buyers interested
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 pl-6 md:pl-0">
                <a
                  href="#affiliate"
                  className="h-8 px-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-white/80 dark:bg-background/50 text-xs font-semibold text-amber-950 dark:text-amber-100 inline-flex items-center gap-1.5 hover:bg-white transition-colors"
                >
                  <Coins className="w-3.5 h-3.5" />
                  <span>Earn</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSaved((v) => !v)}
                  className="h-8 px-3 rounded-lg border border-amber-300 dark:border-amber-700 bg-white/80 dark:bg-background/50 text-xs font-semibold text-amber-950 dark:text-amber-100 inline-flex items-center gap-1.5 hover:bg-white transition-colors cursor-pointer"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      saved ? "fill-red-500 text-red-500" : ""
                    }`}
                  />
                  <span>{saved ? "Saved" : "Save"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="h-8 px-3.5 rounded-lg bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Contact Seller</span>
                </button>
              </div>
            </div>
          )}

          {/* 2. Breadcrumb & Always-Visible Back Button */}
          <nav
            aria-label="breadcrumb"
            className="flex items-center justify-between gap-2 text-xs text-muted-foreground pt-1"
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md border border-border bg-card text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer mr-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:opacity-80"
              >
                <TrustMRRLogo className="w-4 h-4" />
                <span>TrustMRR</span>
              </Link>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span>Startup</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-60" />
              <span className="font-semibold text-foreground">{detail.name}</span>
            </div>
          </nav>

          {/* 3. Startup Hero Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                style={{
                  backgroundColor: detail.logoBg,
                  color: detail.logoColor,
                }}
                className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold shrink-0 shadow-xs overflow-hidden ${
                  detail.isAnonymous ? "blur-[3px]" : ""
                }`}
              >
                {detail.logoUrl ? (
                  <img
                    src={detail.logoUrl}
                    alt={detail.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  detail.logoText
                )}
              </div>
              <div>
                <h1
                  className={`text-2xl md:text-3xl font-bold tracking-tight text-foreground ${
                    detail.isAnonymous ? "blur-[5px] select-none" : ""
                  }`}
                >
                  {detail.name}
                </h1>
                <p className="text-sm text-muted-foreground mt-0.5">
                  {detail.tagline}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setShareOpen(true)}
                className="h-9 px-3.5 rounded-lg border border-border bg-card text-xs font-semibold text-foreground inline-flex items-center gap-1.5 hover:bg-accent transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <a
                href={`https://${detail.website}`}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-4 rounded-lg bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <span>Visit</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* 4. 4-Column KPI Summary Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted-foreground mb-2">
                All-time revenue
              </div>
              <div className="font-mono text-2xl font-bold text-foreground tabular-nums">
                {detail.allTimeRevenueFormatted}
              </div>
              <div className="text-[11px] text-muted-foreground mt-1">
                Ranked #{detail.rank} on TrustMRR
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted-foreground mb-2 flex items-center gap-1">
                <span>MRR</span>
                <Info className="w-3 h-3 opacity-60" />
              </div>
              <div className="font-mono text-2xl font-bold text-foreground tabular-nums">
                {detail.mrrFormatted}
              </div>
              <div className="text-[11px] text-muted-foreground mt-1">
                {detail.mrrSubtext}
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted-foreground mb-2">Founder</div>
              <div className="text-lg font-bold text-foreground truncate">
                {detail.founderName}
              </div>
              {detail.founderName !== "-" && (
                <div className="text-[11px] text-muted-foreground mt-1">
                  @{detail.founderHandle}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs text-muted-foreground mb-2">Founded</div>
              <div className="font-mono text-lg font-bold text-foreground">
                {detail.foundedYear}
              </div>
            </div>
          </div>

          {/* 5. Main Revenue Chart Card */}
          <div className="rounded-xl border border-border bg-card p-5 space-y-4">
            {/* Chart Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-2xl font-bold text-foreground tabular-nums">
                  {period === "all"
                    ? detail.allTimeRevenueFormatted
                    : detail.revenue30dFormatted}
                </span>

                {period !== "all" && (
                  <span className="text-xs font-medium flex items-center gap-1">
                    <span
                      className={`font-mono font-bold ${
                        detail.momGrowth >= 0
                          ? "text-green-600 dark:text-green-400"
                          : "text-red-500 dark:text-red-400"
                      }`}
                    >
                      {detail.momGrowth >= 0
                        ? `↑ ${detail.momGrowth}%`
                        : `↓ ${Math.abs(detail.momGrowth)}%`}
                    </span>
                    <span className="text-muted-foreground underline decoration-dotted underline-offset-4">
                      vs. prev period
                    </span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setShowMargin((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted border border-border text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <span className={showMargin ? "font-mono font-bold text-foreground" : "blur-[3px] select-none"}>
                    {detail.profitMargin}%
                  </span>
                  <span>profit margin</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Select revenue metric"
                  value={metric}
                  onChange={(e) =>
                    setMetric(e.target.value as "revenue" | "mrr" | "churn")
                  }
                  className="h-8 px-2.5 rounded-md border border-border bg-background text-xs font-medium text-foreground cursor-pointer"
                >
                  <option value="revenue">● Revenue</option>
                  <option value="mrr">● MRR</option>
                  <option value="churn">● Churn</option>
                </select>

                <select
                  aria-label="Select time period"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as PeriodKey)}
                  className="h-8 px-2.5 rounded-md border border-border bg-background text-xs font-medium text-foreground cursor-pointer"
                >
                  {Object.entries(PERIOD_LABELS).map(([k, lbl]) => (
                    <option key={k} value={k}>
                      {lbl}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Interactive SVG Area Chart */}
            <div className="relative w-full overflow-hidden">
              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-auto overflow-visible"
                onMouseLeave={() => setHoverIdx(null)}
              >
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
                  </linearGradient>
                  <linearGradient id="prevGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines & Y Ticks */}
                {[0, 0.25, 0.5, 0.75, 1].map((t) => {
                  const y = padT + plotH - t * plotH;
                  const val = Math.round(t * maxVal);
                  return (
                    <g key={t}>
                      <line
                        x1={padL}
                        x2={width - padR}
                        y1={y}
                        y2={y}
                        stroke="currentColor"
                        strokeOpacity={0.08}
                        strokeDasharray="3 3"
                      />
                      <text
                        x={padL - 8}
                        y={y + 3}
                        textAnchor="end"
                        className="fill-muted-foreground text-[10px] font-mono"
                      >
                        ${val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val}
                      </text>
                    </g>
                  );
                })}

                {/* Previous Period Comparison */}
                {comparePrev && !trendView && (
                  <>
                    <path d={prevArea} fill="url(#prevGrad)" />
                    <path
                      d={prevLine}
                      fill="none"
                      stroke="#94a3b8"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                  </>
                )}

                {/* Primary Revenue Series */}
                <path d={primaryArea} fill="url(#revGrad)" />
                <path
                  d={primaryLine}
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth={trendView ? "2.5" : "2"}
                />

                {/* X Axis Labels (every 3rd point) */}
                {series.map((d, i) =>
                  i % 3 === 0 || i === series.length - 1 ? (
                    <text
                      key={`${d.label}-${i}`}
                      x={toX(i)}
                      y={height - 6}
                      textAnchor="middle"
                      className="fill-muted-foreground text-[10px] font-mono"
                    >
                      {d.label}
                    </text>
                  ) : null
                )}

                {/* Hover Targets */}
                {series.map((d, i) => (
                  <g key={`pt-${i}`}>
                    <rect
                      x={toX(i) - plotW / series.length / 2}
                      y={padT}
                      width={plotW / series.length}
                      height={plotH}
                      fill="transparent"
                      onMouseEnter={() => setHoverIdx(i)}
                    />
                    {hoverIdx === i && (
                      <>
                        <line
                          x1={toX(i)}
                          x2={toX(i)}
                          y1={padT}
                          y2={padT + plotH}
                          stroke="#3b82f6"
                          strokeOpacity={0.4}
                        />
                        <circle
                          cx={toX(i)}
                          cy={toY(d.value)}
                          r={4}
                          fill="#3b82f6"
                          stroke="#ffffff"
                          strokeWidth={2}
                        />
                      </>
                    )}
                  </g>
                ))}
              </svg>

              {hoverIdx !== null && series[hoverIdx] && (
                <div className="mt-1 text-center font-mono text-xs text-muted-foreground">
                  <strong className="text-foreground">
                    {series[hoverIdx].label}
                  </strong>
                  : ${series[hoverIdx].value.toLocaleString("en-US")}
                  {comparePrev &&
                    ` (prev: $${series[hoverIdx].prev.toLocaleString("en-US")})`}
                </div>
              )}
            </div>

            {/* Chart Footer Controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border text-xs">
              <div className="flex items-center gap-5">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={comparePrev}
                    onChange={(e) => setComparePrev(e.target.checked)}
                    className="accent-primary"
                  />
                  <span className="text-muted-foreground">
                    Compare previous period
                  </span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={trendView}
                    onChange={(e) => setTrendView(e.target.checked)}
                    className="accent-primary"
                  />
                  <span className="text-muted-foreground">Trend view</span>
                </label>
              </div>

              <select
                aria-label="Select chart style"
                value={chartStyle}
                onChange={(e) =>
                  setChartStyle(e.target.value as "classic" | "dither")
                }
                className="h-7 px-2 rounded border border-border bg-background text-xs text-muted-foreground cursor-pointer"
              >
                <option value="classic">〰 Classic</option>
                <option value="dither">▒ Dither</option>
              </select>
            </div>
          </div>

          {/* Verification Line */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-muted-foreground">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Revenue is verified with</span>
            <ProviderBadge provider={detail.provider} size={13} />
            <span>
              API key.{liveSyncedAt ? ` Live API synced at ${liveSyncedAt}` : ""}
            </span>
            <button
              type="button"
              onClick={syncFromApi}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-border bg-card text-[11px] font-medium text-foreground hover:bg-accent cursor-pointer"
            >
              <RefreshCw className={`w-3 h-3 ${syncing ? "animate-spin" : ""}`} />
              <span>Sync</span>
            </button>
          </div>

          {/* 6. Startup Insights Bento Grid */}
          <section className="rounded-xl border border-border bg-card p-5 space-y-4">
            <h2 className="text-lg font-bold text-foreground">
              Startup insights
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-border p-4 bg-muted/20">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                  <Lightbulb className="w-3.5 h-3.5" />
                  <span>VALUE PROPOSITION</span>
                </div>
                <p className="text-xs md:text-sm text-foreground leading-relaxed">
                  {detail.valueProposition}
                </p>
              </div>

              <div className="rounded-xl border border-border p-4 bg-muted/20">
                <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                  <Target className="w-3.5 h-3.5" />
                  <span>PROBLEM SOLVED</span>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                  {detail.problemSolved}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-xl border border-border p-4 bg-muted/20">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                    AUDIENCE
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-2.5">
                    {detail.audience}
                  </p>
                  <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-medium bg-foreground/[0.06] text-foreground">
                    B2B
                  </span>
                </div>

                <div className="rounded-xl border border-border p-4 bg-muted/20">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>PRICING</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {detail.pricingText}
                  </p>
                </div>

                <div className="rounded-xl border border-border p-4 bg-muted/20">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                    <Gauge className="w-3.5 h-3.5" />
                    <span>DOMAIN RATING</span>
                  </div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-mono font-bold text-foreground">
                      {detail.domainRating}/100
                    </span>
                    <span className="text-muted-foreground">
                      {detail.website}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                    <div
                      style={{ width: `${detail.domainRating}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-green-500 to-amber-500"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl border border-border p-4 bg-muted/20">
                  <div className="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                    MARKET
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detail.markets.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-1 rounded-full text-xs font-medium bg-foreground/[0.06] text-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-border p-4 bg-muted/20">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                    <Code2 className="w-3.5 h-3.5" />
                    <span>TECH STACK</span>
                  </div>
                  <div className="space-y-2 text-xs">
                    {detail.techStack.map((t) => (
                      <div
                        key={t.role}
                        className="flex items-center justify-between"
                      >
                        <span className="text-muted-foreground">{t.role}</span>
                        <span className="px-2 py-0.5 rounded bg-foreground/[0.06] font-medium text-foreground">
                          {t.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-border p-4 bg-muted/20">
                  <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider font-semibold text-muted-foreground mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>ADDITIONAL INFO</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {detail.additionalInfo}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Unit Economics, GitHub Health & Escrow Handover */}
          <StartupExtraSections
            detail={detail}
            arpu={49}
            churnRate={3.1}
            ltv={1580}
            topCustomerPct={4.5}
            weeklyHours={3}
            initialHealth={92}
          />

          {/* 7. Message from the founder & Deal Sheet */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
              <div>
                <div className="text-xs font-semibold text-muted-foreground mb-3">
                  Message from the founder
                </div>
                <p className="text-sm font-medium text-foreground leading-relaxed mb-4">
                  &ldquo;{detail.founderMessage}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                  {detail.founderName === "-" ? "T" : detail.founderName[0]}
                </div>
                <div>
                  <div className="text-xs font-bold text-foreground">
                    {detail.founderName === "-"
                      ? "The founder"
                      : detail.founderName}
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Founder of {detail.name}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold text-foreground mb-1">
                  Deal sheet
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  The founder answered 7 of the 8 questions buyers ask most.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() => setDealSheetOpen((v) => !v)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-border bg-background hover:bg-accent text-xs font-semibold text-foreground cursor-pointer transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>
                    {dealSheetOpen ? "Hide deal sheet" : "Read the deal sheet"}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {dealSheetOpen && (
            <div className="rounded-xl border border-border bg-card p-5 space-y-3 text-xs">
              <div className="font-bold text-sm text-foreground">
                Founder Deal Sheet Q&amp;A
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  ["Why are you selling?", detail.founderMessage],
                  [
                    "How much time does it take per week?",
                    "Under 2 hours/week for customer support & monitoring.",
                  ],
                  [
                    "What are the main growth channels?",
                    "Organic Google search, X/Twitter build-in-public, and word-of-mouth.",
                  ],
                  [
                    "What is included in the sale?",
                    "Domain, full source code, customer list, Stripe/payment account handover, and 30 days of transition support.",
                  ],
                ].map(([q, a]) => (
                  <div
                    key={q}
                    className="rounded-lg border border-border p-3 bg-muted/20"
                  >
                    <div className="font-semibold text-foreground mb-1">
                      {q}
                    </div>
                    <div className="text-muted-foreground">{a}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 8. Affiliate Callout */}
          <div
            id="affiliate"
            className="rounded-xl border border-border bg-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="text-xs text-foreground">
              Know a buyer for <strong>{detail.name}</strong>? You could earn{" "}
              <strong className="font-mono">
                ${affiliateReward.toLocaleString("en-US")}
              </strong>
              .
            </div>
            <button
              type="button"
              onClick={() => setContactOpen(true)}
              className="h-8 px-3.5 rounded-lg border border-border bg-background hover:bg-accent text-xs font-semibold text-foreground cursor-pointer shrink-0"
            >
              Become a TrustMRR affiliate
            </button>
          </div>

          {/* 9. More startups for sale */}
          <section className="pt-4 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">
                More startups for sale
              </h2>
              <Link
                href="/#browse"
                className="inline-flex items-center gap-1 text-xs font-semibold text-foreground hover:opacity-75"
              >
                <span>View marketplace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {moreStartups.map((item) => (
                <Link
                  key={item.id}
                  href={`/startup/${toStartupSlug(item.name)}`}
                  className="rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all flex flex-col justify-between min-h-[180px] relative"
                >
                  {config.sellStartupEnabled && (
                    <span className="absolute top-3 right-3 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-800 dark:text-amber-300 border border-amber-400/30">
                      FOR SALE
                    </span>
                  )}

                  <div>
                    <div className="flex items-center gap-2.5 mb-2.5 pr-16">
                      <div
                        style={{
                          backgroundColor: item.logoBg,
                          color: item.logoColor,
                        }}
                        className="w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                      >
                        {item.logoText}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-foreground truncate">
                          {item.name}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {item.categoryLabel}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2.5 border-t border-border/60 font-mono text-xs">
                    <div>
                      <div className="text-[9px] text-muted-foreground font-sans font-semibold">
                        REVENUE (30D)
                      </div>
                      <div className="font-bold text-foreground">
                        {item.revenueFormatted}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] text-muted-foreground font-sans font-semibold">
                        ASKING PRICE
                      </div>
                      <div className="font-bold text-foreground">
                        {item.askingPriceFormatted}
                      </div>
                    </div>
                    <div>
                      <div className="text-[9px] text-muted-foreground font-sans font-semibold">
                        MULTIPLE
                      </div>
                      <div className="font-bold text-foreground">
                        {item.multiple}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* 10. Bottom Marketplace CTA & Testimonials */}
          <section className="pt-10 border-t border-border text-center">
            <div className="flex justify-center mb-3">
              <TrustMRRLogo className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-5">
              Buy and sell startups with verified revenue
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-4">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="w-full sm:w-80 h-10 px-3.5 rounded-md bg-card border border-input shadow-xs flex items-center gap-2.5 text-sm text-muted-foreground hover:border-primary/40 transition-colors cursor-text text-left"
              >
                <Search className="w-4 h-4 shrink-0 opacity-60" />
                <span>Search by name, market or MRR</span>
              </button>
              <button
                type="button"
                onClick={() => setSellOpen(true)}
                className="w-full sm:w-auto h-10 px-5 rounded-md bg-primary text-primary-foreground text-sm font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{config.sellStartupEnabled ? "Sell startup" : "Add startup"}</span>
              </button>
            </div>
            <Link
              href="/#browse"
              className="text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
            >
              <span>Browse 2,000+ verified startups for sale</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            <TestimonialsCarousel />
          </section>

          <Footer />
        </main>

      {/* Contact Seller Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => {
            setContactSent(false);
            setContactOpen(false);
          }}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => {
                setContactSent(false);
                setContactOpen(false);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="text-lg font-bold text-foreground mb-1">
              Contact seller · {detail.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Send an inquiry or offer directly to the founder (Asking{" "}
              {detail.askingPriceFormatted}).
            </p>
            {contactSent ? (
              <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-xs text-green-700 dark:text-green-300 flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Your message has been sent to the founder!</span>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                className="space-y-3 text-xs"
              >
                <input
                  type="email"
                  required
                  placeholder="Your email (e.g. buyer@company.com)"
                  className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
                />
                <textarea
                  required
                  rows={3}
                  placeholder={`Hi! I'm interested in acquiring ${detail.name}...`}
                  className="w-full p-3 rounded-lg border border-input bg-background text-foreground"
                />
                <button
                  type="submit"
                  className="w-full h-10 rounded-lg bg-orange-500 hover:bg-orange-600 text-white font-bold cursor-pointer"
                >
                  Send message to seller
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <SellStartupModal open={sellOpen} onClose={() => setSellOpen(false)} />
      <ShareVerifiedCardModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        detail={detail}
      />
    </>
  );
}
