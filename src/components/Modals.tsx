"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  ExternalLink,
  Lock,
  Mail,
  Search,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  X,
} from "lucide-react";
import {
  BEST_DEALS,
  BROWSE_STARTUPS,
  LeaderboardRow,
  StartupListing,
  TOP_50_STARTUPS,
  toStartupSlug,
} from "@/data/trustmrr-data";
import { ProviderBadge } from "./ProviderBadge";
import { useSiteConfig } from "./SiteConfigProvider";

/* -------------------------------------------------------------------------- */
/* 1. Pure Startup Search Modal (No signup/login gate)                        */
/* -------------------------------------------------------------------------- */
export function SearchModal({
  open,
  onClose,
  onSelectStartup,
}: {
  open: boolean;
  onClose: () => void;
  onSelectStartup?: (s: StartupListing) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState<string>("All");
  const [liveStartups, setLiveStartups] = useState<
    (StartupListing & { websiteUrl?: string })[]
  >([]);

  useEffect(() => {
    if (!open) return;
    fetch("/api/startups", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { startups?: (StartupListing & { websiteUrl?: string })[] } | null) => {
        if (data?.startups) setLiveStartups(data.startups);
      })
      .catch(() => {});
  }, [open]);

  const allStartups = useMemo(() => {
    const map = new Map<string, StartupListing & { websiteUrl?: string }>();
    [...liveStartups, ...BEST_DEALS, ...BROWSE_STARTUPS].forEach((s) => {
      if (!map.has(s.id)) map.set(s.id, s);
    });
    return Array.from(map.values());
  }, [liveStartups]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    const qNoSpace = q.replace(/\s+/g, "").replace(/^https?:\/\/(www\.)?/, "");
    const qHost = qNoSpace.split("/")[0];
    return allStartups.filter((s) => {
      const matchesCat = catFilter === "All" || s.category === catFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const nameNoSpace = s.name.toLowerCase().replace(/\s+/g, "");
      const domainGuess = `${nameNoSpace}.com`;
      return (
        s.name.toLowerCase().includes(q) ||
        nameNoSpace.includes(qHost) ||
        domainGuess.includes(qHost) ||
        (s.websiteUrl?.toLowerCase().includes(qHost) ?? false) ||
        (s.logoUrl?.toLowerCase().includes(qHost) ?? false) ||
        s.categoryLabel.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.revenueFormatted.toLowerCase().includes(q) ||
        s.askingPriceFormatted.toLowerCase().includes(q)
      );
    });
  }, [query, catFilter, allStartups]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-start justify-center pt-16 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-border bg-card p-5 shadow-2xl relative max-h-[82vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Search verified startups ({matches.length})
          </span>
          <button
            type="button"
            aria-label="Close search"
            onClick={onClose}
            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative mb-3">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, market or MRR..."
            className="w-full h-10 pl-9 pr-3 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-2">
          {["All", "AI", "SaaS", "Mobile apps", "Productivity", "Marketing", "Developer tools"].map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCatFilter(cat)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium whitespace-nowrap cursor-pointer transition-colors ${
                  catFilter === cat
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        <div className="overflow-y-auto space-y-2 pr-1">
          {matches.length === 0 ? (
            <div className="py-8 text-center text-xs text-muted-foreground">
              No startups matched &ldquo;{query}&rdquo;. Try another keyword or
              category.
            </div>
          ) : (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  if (onSelectStartup) {
                    onSelectStartup(item);
                  } else {
                    router.push(`/startup/${toStartupSlug(item.name)}`);
                  }
                }}
                className="w-full flex items-center justify-between p-2.5 rounded-xl border border-border/80 hover:border-primary/40 hover:bg-accent/50 transition-colors text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    style={{
                      backgroundColor: item.logoBg,
                      color: item.logoColor,
                    }}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 overflow-hidden ${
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
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-sm font-bold text-foreground truncate ${
                          item.isAnonymous ? "blur-[4px]" : ""
                        }`}
                      >
                        {item.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
                        {item.categoryLabel}
                      </span>
                    </div>
                    <div className="text-[11px] text-muted-foreground truncate max-w-[300px]">
                      {item.description}
                    </div>
                  </div>
                </div>
                <div className="text-right font-mono text-xs tabular-nums shrink-0 pl-3">
                  <div className="flex items-center justify-end gap-1 font-bold text-foreground">
                    <span>{item.revenueFormatted}/mo</span>
                    <ProviderBadge provider={item.provider} size={11} />
                  </div>
                  <div className="text-[11px] text-muted-foreground">
                    Ask {item.askingPriceFormatted} · {item.multiple}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Optional Login Modal (only when clicking "Log in" in Navbar)            */
/* -------------------------------------------------------------------------- */
export function LoginModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [email, setEmail] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="text-lg font-bold text-foreground mb-1">
          Log in to TrustMRR
        </h3>
        <p className="text-xs text-muted-foreground mb-4">
          Manage your startup listings, saved searches, and buyer offers.
        </p>

        <button
          type="button"
          onClick={() => setOtpSent(true)}
          className="w-full h-10 rounded-lg border border-border bg-background hover:bg-accent text-sm font-semibold text-foreground flex items-center justify-center gap-2 mb-3 cursor-pointer transition-colors"
        >
          <span className="font-bold text-blue-600">G</span>
          <span>Continue with Google</span>
        </button>

        <div className="relative flex items-center justify-center my-3">
          <span className="border-t border-border w-full" />
          <span className="bg-card px-2 text-[11px] text-muted-foreground uppercase">
            or
          </span>
          <span className="border-t border-border w-full" />
        </div>

        {otpSent ? (
          <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-3 text-xs text-green-700 dark:text-green-300 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>
              We sent a 6-digit login code to{" "}
              <strong>{email || "your email"}</strong>.
            </span>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setOtpSent(true);
            }}
            className="space-y-2.5"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full h-10 px-3 rounded-lg border border-input bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <button
              type="submit"
              className="w-full h-10 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Continue with email
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Sell Your Startup Modal                                                 */
/* -------------------------------------------------------------------------- */
export function AddStartupModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState("SaaS");
  const [rev30d, setRev30d] = useState("2500");
  const [askingPrice, setAskingPrice] = useState("45000");
  const [desc, setDesc] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [fetching, setFetching] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);

  if (!open) return null;

  const fetchSite = async (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;
    setFetching(true);
    try {
      const res = await fetch("/api/fetch-site", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          url: string;
          name: string;
          description: string;
          logoUrl: string;
        };
        setUrl(data.url);
        setName(data.name);
        setDesc(data.description);
        setLogoUrl(data.logoUrl);
      }
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/startups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          category,
          revenue30d: Number(rev30d) || 2500,
          askingPrice: Number(askingPrice) || 45000,
          description: desc,
          websiteUrl: url,
          logoUrl,
          apiKey: "verified_directory",
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { startup: { slug: string } };
        setCreatedSlug(data.startup.slug);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="text-lg font-bold text-foreground mb-1">Add startup</h3>
        <p className="text-xs text-muted-foreground mb-4">
          Paste a startup URL to auto-fetch its logo, name, and description.
        </p>

        {createdSlug ? (
          <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-center space-y-3">
            <ShieldCheck className="w-7 h-7 text-green-600 mx-auto" />
            <div className="text-sm font-bold text-foreground">
              Startup added!
            </div>
            <div className="flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const s = createdSlug;
                  setCreatedSlug(null);
                  onClose();
                  router.push(`/startup/${s}`);
                }}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-semibold cursor-pointer"
              >
                Open Startup Page
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreatedSlug(null);
                  onClose();
                }}
                className="px-4 py-2 rounded-lg border border-border bg-background text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3 text-xs">
            <div className="flex items-center gap-2">
              {logoUrl && (
                <img
                  src={logoUrl}
                  alt="Logo"
                  className="w-9 h-9 rounded-lg border border-border object-cover shrink-0"
                />
              )}
              <input
                type="text"
                autoFocus
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onBlur={() => fetchSite(url)}
                placeholder="Website URL (e.g. https://linear.app)"
                className="flex-1 h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
              />
              <button
                type="button"
                onClick={() => fetchSite(url)}
                disabled={fetching}
                className="h-9 px-3 rounded-lg border border-border bg-background hover:bg-accent font-semibold cursor-pointer shrink-0"
              >
                {fetching ? "..." : "Fetch"}
              </button>
            </div>

            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Startup name *"
              className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />

            <div className="grid grid-cols-3 gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-9 px-2 rounded-lg border border-input bg-background text-foreground"
              >
                <option value="SaaS">SaaS</option>
                <option value="AI">AI</option>
                <option value="Mobile apps">Mobile apps</option>
                <option value="Productivity">Productivity</option>
                <option value="Marketing">Marketing</option>
                <option value="Developer tools">Developer tools</option>
              </select>
              <input
                type="number"
                value={rev30d}
                onChange={(e) => setRev30d(e.target.value)}
                placeholder="30d Rev ($)"
                className="h-9 px-2.5 rounded-lg border border-input bg-background font-mono text-foreground"
              />
              <input
                type="number"
                value={askingPrice}
                onChange={(e) => setAskingPrice(e.target.value)}
                placeholder="Asking ($)"
                className="h-9 px-2.5 rounded-lg border border-input bg-background font-mono text-foreground"
              />
            </div>

            <input
              type="text"
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Short pitch / description"
              className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />

            <button
              type="submit"
              disabled={submitting || !name.trim()}
              className="w-full h-10 rounded-lg bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-40 hover:opacity-90 cursor-pointer"
            >
              {submitting ? "Adding..." : "Add startup"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function SellStartupModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { config } = useSiteConfig();
  const router = useRouter();
  const [startupName, setStartupName] = useState("");
  const [category, setCategory] = useState("SaaS");
  const [provider, setProvider] = useState("Stripe");
  const [apiKey, setApiKey] = useState("");
  const [email, setEmail] = useState("");
  const [askingPrice, setAskingPrice] = useState("");
  const [margin, setMargin] = useState("");
  const [githubRepo, setGithubRepo] = useState("");
  const [visibility, setVisibility] = useState<"public" | "anonymous">("public");
  const [plan, setPlan] = useState<"29" | "199" | "499">("199");
  const [listForSale, setListForSale] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [createdSlug, setCreatedSlug] = useState<string | null>(null);
  const [verifyMsg, setVerifyMsg] = useState<string>("");

  if (!open) return null;

  if (!config.sellStartupEnabled) {
    return <AddStartupModal open={open} onClose={onClose} />;
  }

  const canSubmit =
    startupName.trim().length > 1 &&
    apiKey.trim().length > 4 &&
    email.trim().includes("@") &&
    askingPrice.trim().length > 0 &&
    margin.trim().length > 0;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/startups", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: startupName,
          category,
          provider: provider.toLowerCase(),
          apiKey,
          askingPrice: Number(askingPrice),
          profitMargin: Number(margin),
          visibility,
          githubRepo: githubRepo.trim() || undefined,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          startup: { slug: string };
          verification: { message: string };
        };
        setCreatedSlug(data.startup.slug);
        setVerifyMsg(data.verification.message);
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-foreground/[0.05] text-[11px] font-medium text-muted-foreground">
            <span className="w-2 h-2 rounded-full bg-green-500" />
            14,659 visitors today
          </span>
        </div>

        <h3 className="text-xl font-bold text-foreground mb-1">
          Sell your startup
        </h3>
        <p className="text-xs text-muted-foreground mb-5">
          254 founders got acquired on TrustMRR in 2026. Connect your payment
          provider to verify revenue automatically.
        </p>

        {createdSlug ? (
          <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-5 text-center space-y-2.5">
            <ShieldCheck className="w-8 h-8 text-green-600 mx-auto" />
            <div className="text-sm font-bold text-foreground">
              Startup verified &amp; published live!
            </div>
            <p className="text-xs text-muted-foreground">{verifyMsg}</p>
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  const slug = createdSlug;
                  setCreatedSlug(null);
                  onClose();
                  router.push(`/startup/${slug}`);
                }}
                className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-xs font-semibold cursor-pointer"
              >
                View Live Listing
              </button>
              <button
                type="button"
                onClick={() => {
                  setCreatedSlug(null);
                  onClose();
                }}
                className="px-4 py-2 rounded-md border border-border bg-background text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  Startup Name *
                </label>
                <input
                  type="text"
                  required
                  value={startupName}
                  onChange={(e) => setStartupName(e.target.value)}
                  placeholder="AcmeSaaS"
                  className="w-full h-9 px-3 rounded-md border border-input bg-background text-foreground"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full h-9 px-3 rounded-md border border-input bg-background text-foreground"
                >
                  <option value="SaaS">SaaS</option>
                  <option value="AI">AI</option>
                  <option value="Mobile apps">Mobile apps</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Marketing">Marketing</option>
                  <option value="Developer tools">Developer tools</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-foreground mb-1">
                Choose your payment provider
              </label>
              <select
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
                className="w-full h-9 px-3 rounded-md border border-input bg-background text-foreground"
              >
                <option value="Stripe">Stripe</option>
                <option value="LemonSqueezy">LemonSqueezy</option>
                <option value="Polar">Polar</option>
                <option value="Paddle">Paddle</option>
                <option value="RevenueCat">RevenueCat</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  1. {provider} API key (read-only) *
                </label>
                <input
                  type="text"
                  required
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="rk_live_..."
                  className="w-full h-9 px-3 rounded-md border border-input bg-background font-mono text-foreground"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">
                  GitHub repo (optional health check)
                </label>
                <input
                  type="text"
                  value={githubRepo}
                  onChange={(e) => setGithubRepo(e.target.value)}
                  placeholder="owner/repo"
                  className="w-full h-9 px-3 rounded-md border border-input bg-background font-mono text-foreground"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  2. Founder email *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@example.com"
                  className="w-full h-9 px-3 rounded-md border border-input bg-background text-foreground"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">
                  3. Asking price in USD *
                </label>
                <input
                  type="number"
                  required
                  value={askingPrice}
                  onChange={(e) => setAskingPrice(e.target.value)}
                  placeholder="50000"
                  className="w-full h-9 px-3 rounded-md border border-input bg-background font-mono text-foreground"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-foreground mb-1">
                  4. Profit margin last 30 days (%) *
                </label>
                <input
                  type="number"
                  required
                  min={0}
                  max={100}
                  value={margin}
                  onChange={(e) => setMargin(e.target.value)}
                  placeholder="90"
                  className="w-full h-9 px-3 rounded-md border border-input bg-background font-mono text-foreground"
                />
              </div>

              <div>
                <label className="block font-semibold text-foreground mb-1">
                  5. Visibility
                </label>
                <div className="grid grid-cols-2 gap-2 h-9">
                  {(["public", "anonymous"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVisibility(v)}
                      className={`rounded-md border text-xs font-medium capitalize cursor-pointer ${
                        visibility === v
                          ? "border-primary bg-primary/10 text-foreground font-semibold"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-foreground mb-2">
                Choose a listing plan
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: "29" as const, price: "$29", desc: "Standard one-time listing" },
                  {
                    id: "199" as const,
                    price: "$199",
                    desc: "Custom color, Newsletter, 5x views",
                    popular: true,
                  },
                  {
                    id: "499" as const,
                    price: "$499",
                    desc: "20x views, Pinned 30d, Matching",
                  },
                ].map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlan(p.id)}
                    className={`rounded-xl border p-3 text-left transition-all cursor-pointer relative ${
                      plan === p.id
                        ? "border-primary bg-primary/5 ring-1 ring-primary"
                        : "border-border hover:border-primary/40"
                    }`}
                  >
                    {p.popular && (
                      <span className="absolute -top-2 right-2 px-1.5 py-0.5 rounded bg-primary text-primary-foreground text-[9px] font-bold uppercase">
                        Popular
                      </span>
                    )}
                    <div className="font-mono text-base font-bold text-foreground mb-1">
                      {p.price}
                    </div>
                    <div className="text-[11px] text-muted-foreground leading-snug">
                      {p.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={listForSale}
                  onChange={(e) => setListForSale(e.target.checked)}
                  className="rounded border-border"
                />
                <span className="font-medium text-foreground">List for sale</span>
              </label>

              <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                <Lock className="w-3 h-3" /> Read-only key encrypted
              </span>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="w-full h-10 rounded-lg bg-primary text-primary-foreground font-semibold text-sm disabled:opacity-40 hover:opacity-90 transition-opacity cursor-pointer"
            >
              Verify &amp; List Startup (${plan})
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Public Startup Detail Modal (Zero login/signup required!)               */
/* -------------------------------------------------------------------------- */
export function StartupDetailModal({
  startup,
  row,
  onClose,
}: {
  startup: StartupListing | null;
  row: LeaderboardRow | null;
  onClose: () => void;
}) {
  const [offerSent, setOfferSent] = useState(false);

  if (!startup && !row) return null;

  const title = startup ? startup.name : row!.name;
  const desc = startup ? startup.description : row!.description;
  const logoText = startup ? startup.logoText : row!.logoText;
  const logoBg = startup ? startup.logoBg : row!.logoBg;
  const logoColor = startup ? startup.logoColor : row!.logoColor;
  const isAnon = startup ? startup.isAnonymous : row!.isAnonymous;

  const matchedLeaderboard = TOP_50_STARTUPS.find(
    (r) => r.name.toLowerCase() === title.toLowerCase()
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={() => {
        setOfferSent(false);
        onClose();
      }}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close detail"
          onClick={() => {
            setOfferSent(false);
            onClose();
          }}
          className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3.5 mb-4 pr-8">
          <div
            style={{ backgroundColor: logoBg, color: logoColor }}
            className={`w-12 h-12 rounded-xl flex items-center justify-center text-base font-bold shrink-0 ${
              isAnon ? "blur-[2px]" : ""
            }`}
          >
            {logoText}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3
                className={`text-lg font-bold text-foreground ${
                  isAnon ? "blur-[4px] select-none" : ""
                }`}
              >
                {title}
              </h3>
              {(row?.isForSale || startup) && (
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-800 dark:text-amber-300 border border-amber-400/30">
                  FOR SALE
                </span>
              )}
            </div>
            <span className="text-xs text-muted-foreground">
              {startup
                ? `${startup.categoryLabel} · Verified Revenue`
                : `Rank #${row!.rank} · Founder: ${row!.founderName}`}
            </span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mb-5">
          {desc}
        </p>

        {startup ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-3.5 rounded-xl bg-muted/60 border border-border mb-5">
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                Revenue (30d)
              </div>
              <div className="flex items-center gap-1 font-mono text-sm font-bold text-foreground">
                {startup.revenueFormatted}
                <ProviderBadge provider={startup.provider} size={12} />
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                Asking Price
              </div>
              <div className="font-mono text-sm font-bold text-foreground">
                {startup.askingPriceFormatted}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                Multiple
              </div>
              <div className="font-mono text-sm font-bold text-foreground">
                {startup.multiple}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                MoM Growth
              </div>
              <div
                className={`font-mono text-sm font-bold flex items-center gap-1 ${
                  startup.momGrowth >= 0
                    ? "text-green-600 dark:text-green-400"
                    : "text-red-500 dark:text-red-400"
                }`}
              >
                {startup.momGrowth >= 0 ? (
                  <TrendingUp className="w-3.5 h-3.5" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5" />
                )}
                {startup.momGrowth >= 0
                  ? `+${startup.momGrowth}%`
                  : `${startup.momGrowth}%`}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-muted/60 border border-border mb-5">
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                Verified MRR
              </div>
              <div className="font-mono text-sm font-bold text-foreground">
                {row!.mrrFormatted}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                MoM Growth
              </div>
              <div className="font-mono text-sm font-bold text-foreground">
                {row!.momGrowth === null ? "—" : `${row!.momGrowth}%`}
              </div>
            </div>
            <div>
              <div className="text-[10px] uppercase text-muted-foreground font-semibold mb-0.5">
                Founder
              </div>
              <div className="text-xs font-semibold text-foreground truncate">
                @{row!.founderHandle}
              </div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-[11px] text-muted-foreground mb-5 px-1">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
            Read-only payment API verified · No self-reported numbers
          </span>
          {startup?.profitMargin && (
            <span className="font-mono font-semibold text-foreground">
              {startup.profitMargin}% margin
            </span>
          )}
          {!startup && matchedLeaderboard && (
            <span className="font-mono font-semibold text-foreground">
              Rank #{matchedLeaderboard.rank}
            </span>
          )}
        </div>

        {offerSent ? (
          <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-3 text-xs text-green-700 dark:text-green-300 flex items-center gap-2">
            <Check className="w-4 h-4 shrink-0" />
            <span>
              Interest noted! The founder has been notified about your inquiry.
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setOfferSent(true)}
              className="flex-1 h-10 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
            >
              Make an offer / Contact founder
            </button>
            <button
              type="button"
              onClick={onClose}
              className="h-10 px-4 rounded-lg border border-border bg-background hover:bg-accent text-xs font-semibold text-foreground inline-flex items-center gap-1.5 cursor-pointer"
            >
              <span>Close</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Floating Newsletter Popup                                               */
/* -------------------------------------------------------------------------- */
export function NewsletterPopup() {
  const [dismissed, setDismissed] = useState(false);
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="fixed bottom-4 max-lg:bottom-16 right-4 z-[45] max-w-sm w-[calc(100vw-2rem)]">
      <div className="bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-500 p-[2px] rounded-2xl shadow-2xl">
        <div className="bg-card rounded-[14px] p-4 relative">
          <button
            type="button"
            aria-label="Dismiss newsletter popup"
            onClick={() => setDismissed(true)}
            className="absolute top-3 right-3 p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-start gap-2.5 mb-3 pr-5">
            <span className="text-2xl leading-none select-none">🦄</span>
            <div>
              <h4 className="text-sm font-bold text-foreground leading-tight mb-1">
                Spot the Next Big Thing
              </h4>
              <p className="text-[11px] text-muted-foreground leading-snug">
                Get the weekly data report: Top 5 fastest growing startups, best
                3 startups for sale, and 1 underdog spotlight.
              </p>
            </div>
          </div>

          {subscribed ? (
            <div className="rounded-lg bg-green-500/10 border border-green-500/30 p-2.5 text-xs font-medium text-green-700 dark:text-green-300 flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" />
              <span>You&apos;re in! First report arrives Monday.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.includes("@")) setSubscribed(true);
              }}
              className="space-y-2"
            >
              <div className="relative">
                <Mail className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="enter@your.email"
                  className="w-full h-9 pl-8 pr-3 rounded-lg border border-input bg-background text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-pink-400"
                />
              </div>
              <button
                type="submit"
                className="w-full h-9 rounded-lg bg-gradient-to-r from-pink-500 to-fuchsia-600 text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:opacity-95 transition-opacity cursor-pointer shadow-sm"
              >
                <span>Send me the data</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <p className="text-[10px] text-center text-muted-foreground">
                5,000+ entrepreneurs are already subscribed. Just saying 😜
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
