"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Database,
  Eye,
  EyeOff,
  GripVertical,
  Layers,
  LayoutGrid,
  Palette,
  Plus,
  Save,
  Settings,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";
import { useSiteConfig } from "@/components/SiteConfigProvider";
import { LiveStartupRecord } from "@/lib/marketplace-store";
import { AdminUser } from "@/lib/admin-store";
import { TrustMRRLogo } from "@/components/ProviderBadge";

type TabId = "brand" | "sections" | "startups" | "users" | "sponsors" | "footer";

export default function AdminDashboard() {
  const router = useRouter();
  const { config, setConfig, refreshConfig } = useSiteConfig();
  const [tab, setTab] = useState<TabId>("brand");
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [newSecTitle, setNewSecTitle] = useState("");
  const [newSecSub, setNewSecSub] = useState("");
  const [newSecCta, setNewSecCta] = useState("");
  const [newSecHref, setNewSecHref] = useState("/valuation");
  const [newStName, setNewStName] = useState("");
  const [newStCat, setNewStCat] = useState("SaaS");
  const [newStRev, setNewStRev] = useState("3500");
  const [newStAsk, setNewStAsk] = useState("55000");
  const [newStDesc, setNewStDesc] = useState("");
  const [newStUrl, setNewStUrl] = useState("");
  const [newStLogoUrl, setNewStLogoUrl] = useState("");
  const [fetchingSite, setFetchingSite] = useState(false);
  const [discovering, setDiscovering] = useState(false);
  const [sectionAddTargetIdx, setSectionAddTargetIdx] = useState<number | null>(
    null
  );

  const autoFetchFromUrl = async (rawUrl: string) => {
    const trimmed = rawUrl.trim();
    if (!trimmed) return;
    setFetchingSite(true);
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
        setNewStUrl(data.url);
        setNewStName(data.name);
        setNewStDesc(data.description);
        setNewStLogoUrl(data.logoUrl);
        flashToast(`Fetched logo & info for ${data.name}!`);
      }
    } finally {
      setFetchingSite(false);
    }
  };
  const [startups, setStartups] = useState<LiveStartupRecord[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [savedToast, setSavedToast] = useState<string | null>(null);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserRole, setNewUserRole] = useState<"Buyer" | "Seller" | "Admin">("Buyer");

  const flashToast = (msg: string) => {
    setSavedToast(msg);
    setTimeout(() => setSavedToast(null), 2600);
  };

  const loadAll = async () => {
    const [sRes, uRes] = await Promise.all([
      fetch("/api/admin/startups", { cache: "no-store" }),
      fetch("/api/admin/users", { cache: "no-store" }),
    ]);
    if (sRes.ok) {
      const sData = (await sRes.json()) as { startups: LiveStartupRecord[] };
      setStartups(sData.startups);
    }
    if (uRes.ok) {
      const uData = (await uRes.json()) as { users: AdminUser[] };
      setUsers(uData.users);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const saveConfig = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const res = await fetch("/api/admin/config", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(config),
    });
    if (res.ok) {
      await refreshConfig();
      flashToast("Site configuration saved live!");
      if (config.adminSlug) {
        const cleanSlug = config.adminSlug
          .toLowerCase()
          .replace(/[^a-z0-9-_]/g, "")
          .trim();
        if (cleanSlug && typeof window !== "undefined" && !window.location.pathname.endsWith(`/${cleanSlug}`)) {
          router.replace(`/portal/${cleanSlug}`);
        }
      }
    }
  };

  const updateStartup = async (
    slug: string,
    patch: Partial<LiveStartupRecord>
  ) => {
    const res = await fetch("/api/admin/startups", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug, ...patch }),
    });
    if (res.ok) {
      const data = (await res.json()) as { startups: LiveStartupRecord[] };
      setStartups(data.startups);
      flashToast(`Updated ${slug}`);
    }
  };

  const deleteStartup = async (slug: string) => {
    const res = await fetch(
      `/api/admin/startups?slug=${encodeURIComponent(slug)}`,
      { method: "DELETE" }
    );
    if (res.ok) {
      const data = (await res.json()) as { startups: LiveStartupRecord[] };
      setStartups(data.startups);
      flashToast(`Removed ${slug}`);
    }
  };

  const addUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.includes("@")) return;
    const res = await fetch("/api/admin/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newUserName,
        email: newUserEmail,
        role: newUserRole,
        verifiedBuyer: true,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { users: AdminUser[] };
      setUsers(data.users);
      setNewUserName("");
      setNewUserEmail("");
      flashToast("User added!");
    }
  };

  const toggleUserVerified = async (u: AdminUser) => {
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: u.id, verifiedBuyer: !u.verifiedBuyer }),
    });
    if (res.ok) {
      const data = (await res.json()) as { users: AdminUser[] };
      setUsers(data.users);
      flashToast(`Updated ${u.name}`);
    }
  };

  const removeUser = async (id: string) => {
    const res = await fetch(`/api/admin/users?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = (await res.json()) as { users: AdminUser[] };
      setUsers(data.users);
      flashToast("User removed");
    }
  };

  return (
    <main className="container mx-auto px-4 max-w-5xl py-8 space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
            title="Back to site"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="flex items-center gap-2.5">
            <TrustMRRLogo className="w-7 h-7" />
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground leading-tight">
                {config.brandName} Admin Panel
              </h1>
              <p className="text-xs text-muted-foreground">
                Manage branding, logo, startups, users, sponsors, and footer
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {savedToast && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/15 text-green-700 dark:text-green-300 text-xs font-semibold">
              <Check className="w-3.5 h-3.5" />
              {savedToast}
            </span>
          )}
          <Link
            href="/"
            className="h-9 px-3.5 rounded-lg border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent inline-flex items-center"
          >
            View Live Site
          </Link>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-[11px] uppercase text-muted-foreground font-semibold">
            Active Brand
          </div>
          <div className="text-lg font-bold text-foreground mt-1">
            {config.brandName}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-[11px] uppercase text-muted-foreground font-semibold">
            Startups Listed
          </div>
          <div className="font-mono text-lg font-bold text-foreground mt-1">
            {startups.length}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-[11px] uppercase text-muted-foreground font-semibold">
            Registered Users
          </div>
          <div className="font-mono text-lg font-bold text-foreground mt-1">
            {users.length}
          </div>
        </div>
        <div className="rounded-xl border border-border bg-card p-4">
          <div className="text-[11px] uppercase text-muted-foreground font-semibold">
            Visitors Today
          </div>
          <div className="font-mono text-lg font-bold text-foreground mt-1">
            {config.visitorsToday.toLocaleString("en-US")}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-1 overflow-x-auto bg-black/[0.06] dark:bg-white/[0.06] rounded-lg p-1">
        {[
          { id: "brand" as const, label: "Brand & Logo", icon: Palette },
          { id: "sections" as const, label: "Home Sections", icon: Layers },
          { id: "startups" as const, label: "Homepage & Startups", icon: Database },
          { id: "users" as const, label: "Users", icon: Users },
          { id: "sponsors" as const, label: "Sidebars", icon: LayoutGrid },
          { id: "footer" as const, label: "Footer", icon: Settings },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-3 py-2 rounded-md text-xs font-semibold whitespace-nowrap inline-flex items-center gap-1.5 cursor-pointer transition-all ${
                active
                  ? "bg-card text-foreground shadow-2xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Brand & Logo */}
      {tab === "brand" && (
        <form
          onSubmit={saveConfig}
          className="rounded-xl border border-border bg-card p-6 space-y-4 text-xs"
        >
          {/* Sell Startup Feature Toggle */}
          <div className="flex items-center justify-between p-4 rounded-xl border border-border bg-muted/30">
            <div>
              <div className="text-sm font-bold text-foreground">
                &ldquo;Sell startup&rdquo; Feature (Site-Wide)
              </div>
              <div className="text-xs text-muted-foreground">
                When OFF, the site only shows &ldquo;+ Add startup&rdquo;. Turn ON to enable &ldquo;+ Sell startup&rdquo; live.
              </div>
            </div>
            <button
              type="button"
              onClick={async () => {
                const nextCfg = {
                  ...config,
                  sellStartupEnabled: !config.sellStartupEnabled,
                };
                setConfig(nextCfg);
                const res = await fetch("/api/admin/config", {
                  method: "PUT",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(nextCfg),
                });
                if (res.ok) {
                  await refreshConfig();
                  flashToast(
                    nextCfg.sellStartupEnabled
                      ? "Sell startup is now LIVE on site!"
                      : "Sell startup is now OFF (Add startup only)."
                  );
                }
              }}
              className={`px-4 py-2 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                config.sellStartupEnabled
                  ? "bg-green-600 text-white"
                  : "bg-muted text-muted-foreground border border-border"
              }`}
            >
              {config.sellStartupEnabled ? "ON (Live)" : "OFF (Hidden)"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-foreground mb-1">
                Brand Name
              </label>
              <input
                type="text"
                value={config.brandName}
                onChange={(e) =>
                  setConfig({ ...config, brandName: e.target.value })
                }
                className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block font-semibold text-foreground mb-1">
                Logo Icon Color (hex)
              </label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.logoColor}
                  onChange={(e) =>
                    setConfig({ ...config, logoColor: e.target.value })
                  }
                  className="h-9 w-12 rounded border border-input bg-background cursor-pointer"
                />
                <input
                  type="text"
                  value={config.logoColor}
                  onChange={(e) =>
                    setConfig({ ...config, logoColor: e.target.value })
                  }
                  className="flex-1 h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-foreground mb-1">
                Custom Logo Image URL (optional, overrides star SVG)
              </label>
              <input
                type="text"
                value={config.logoUrl}
                onChange={(e) =>
                  setConfig({ ...config, logoUrl: e.target.value })
                }
                placeholder="https://example.com/logo.png"
                className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
            </div>

            <div>
              <label className="block font-semibold text-foreground mb-1">
                Visitors Today Counter
              </label>
              <input
                type="number"
                value={config.visitorsToday}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    visitorsToday: Number(e.target.value) || 0,
                  })
                }
                className="w-full h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-foreground mb-1">
              Hero Headline
            </label>
            <input
              type="text"
              value={config.heroTitle}
              onChange={(e) =>
                setConfig({ ...config, heroTitle: e.target.value })
              }
              className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />
          </div>

          <div>
            <label className="block font-semibold text-foreground mb-1">
              Hero Subtitle
            </label>
            <textarea
              rows={2}
              value={config.heroSubtitle}
              onChange={(e) =>
                setConfig({ ...config, heroSubtitle: e.target.value })
              }
              className="w-full p-3 rounded-lg border border-input bg-background text-foreground"
            />
          </div>

          <div>
            <label className="block font-semibold text-foreground mb-1">
              Secret Admin URL Slug (your panel: /portal/{config.adminSlug})
            </label>
            <input
              type="text"
              value={config.adminSlug}
              onChange={(e) =>
                setConfig({
                  ...config,
                  adminSlug: e.target.value
                    .toLowerCase()
                    .replace(/[^a-z0-9-_]/g, ""),
                })
              }
              placeholder="manage-9x7k"
              className="w-full h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
            />
          </div>

          <button
            type="submit"
            className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 cursor-pointer hover:opacity-90"
          >
            <Save className="w-4 h-4" />
            <span>Save Brand &amp; Hero Settings</span>
          </button>
        </form>
      )}

      {/* TAB 1B: Home Sections (Drag & Drop + Add + Toggle) */}
      {tab === "sections" && (
        <div className="space-y-4 text-xs">
          <div className="rounded-xl border border-border bg-card p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-bold text-foreground">
                  Drag &amp; Drop Home Page Sections
                </h2>
                <p className="text-muted-foreground">
                  Drag rows by the grip handle to reorder, toggle visibility, or add custom sections.
                </p>
              </div>
              <button
                type="button"
                onClick={() => saveConfig()}
                className="h-9 px-4 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Section Order</span>
              </button>
            </div>

            <div className="space-y-2">
              {config.homeSections.map((sec, idx) => {
                const isEditing = editingSectionId === sec.id;
                const selectedSlugs = sec.startupSlugs ?? [];
                return (
                  <div
                    key={sec.id}
                    draggable
                    onDragStart={() => setDragIdx(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragIdx === null || dragIdx === idx) return;
                      const next = [...config.homeSections];
                      const [moved] = next.splice(dragIdx, 1);
                      next.splice(idx, 0, moved);
                      setConfig({ ...config, homeSections: next });
                      setDragIdx(null);
                    }}
                    className={`rounded-xl border transition-all ${
                      dragIdx === idx
                        ? "border-primary bg-primary/5 opacity-70"
                        : "border-border bg-muted/20 hover:border-primary/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3 p-3 cursor-grab active:cursor-grabbing">
                      <div className="flex items-center gap-3 min-w-0 flex-1">
                        <GripVertical className="w-4 h-4 text-muted-foreground shrink-0" />
                        <span className="font-mono text-[11px] text-muted-foreground w-5">
                          {idx + 1}.
                        </span>
                        <input
                          type="text"
                          value={sec.title}
                          onChange={(e) => {
                            const next = [...config.homeSections];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setConfig({ ...config, homeSections: next });
                          }}
                          className="flex-1 h-8 px-2.5 rounded border border-input bg-background font-semibold text-foreground"
                        />
                        <span className="px-2 py-0.5 rounded bg-muted text-[10px] font-mono text-muted-foreground hidden sm:inline-block">
                          {sec.type}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            setEditingSectionId(isEditing ? null : sec.id)
                          }
                          className="px-2.5 py-1 rounded-md border border-border bg-background text-[11px] font-semibold text-foreground hover:bg-accent cursor-pointer"
                        >
                          {isEditing ? "Done" : "Edit"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const next = [...config.homeSections];
                            next[idx] = {
                              ...next[idx],
                              enabled: !next[idx].enabled,
                            };
                            setConfig({ ...config, homeSections: next });
                          }}
                          className={`px-2.5 py-1 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer ${
                            sec.enabled
                              ? "bg-green-500/15 text-green-700 dark:text-green-400"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {sec.enabled ? (
                            <>
                              <Eye className="w-3 h-3" /> Visible
                            </>
                          ) : (
                            <>
                              <EyeOff className="w-3 h-3" /> Hidden
                            </>
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const next = config.homeSections.filter(
                              (x) => x.id !== sec.id
                            );
                            setConfig({ ...config, homeSections: next });
                          }}
                          className="p-1.5 rounded text-red-500 hover:bg-red-500/10 cursor-pointer"
                          title="Delete section"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="border-t border-border p-3.5 bg-card/60 space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                              Subtitle / Description
                            </label>
                            <input
                              type="text"
                              value={sec.subtitle ?? ""}
                              onChange={(e) => {
                                const next = [...config.homeSections];
                                next[idx] = {
                                  ...next[idx],
                                  subtitle: e.target.value,
                                };
                                setConfig({ ...config, homeSections: next });
                              }}
                              placeholder="Optional section subtitle..."
                              className="w-full h-8 px-2.5 rounded border border-input bg-background text-foreground"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                              Max Startups to Show
                            </label>
                            <input
                              type="number"
                              min={1}
                              max={50}
                              value={sec.maxItems ?? 6}
                              onChange={(e) => {
                                const next = [...config.homeSections];
                                next[idx] = {
                                  ...next[idx],
                                  maxItems: Number(e.target.value) || 6,
                                };
                                setConfig({ ...config, homeSections: next });
                              }}
                              className="w-full h-8 px-2.5 rounded border border-input bg-background font-mono text-foreground"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                              Section Link / CTA Text (optional)
                            </label>
                            <input
                              type="text"
                              value={sec.ctaText ?? ""}
                              onChange={(e) => {
                                const next = [...config.homeSections];
                                next[idx] = {
                                  ...next[idx],
                                  ctaText: e.target.value,
                                };
                                setConfig({ ...config, homeSections: next });
                              }}
                              placeholder="e.g. View all deals"
                              className="w-full h-8 px-2.5 rounded border border-input bg-background text-foreground"
                            />
                          </div>
                          <div>
                            <label className="block text-[11px] font-semibold text-muted-foreground mb-1">
                              Section Link / CTA URL (optional)
                            </label>
                            <input
                              type="text"
                              value={sec.ctaHref ?? ""}
                              onChange={(e) => {
                                const next = [...config.homeSections];
                                next[idx] = {
                                  ...next[idx],
                                  ctaHref: e.target.value,
                                };
                                setConfig({ ...config, homeSections: next });
                              }}
                              placeholder="https://... or /valuation"
                              className="w-full h-8 px-2.5 rounded border border-input bg-background font-mono text-foreground"
                            />
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <span className="text-[11px] font-semibold text-muted-foreground">
                              Select Startups for this Section (
                              {selectedSlugs.length === 0
                                ? "All active"
                                : `${selectedSlugs.length} selected`}
                              )
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setSectionAddTargetIdx(idx)}
                                className="px-2 py-0.5 rounded bg-primary text-primary-foreground text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                              >
                                <Plus className="w-3 h-3" /> Add Startup
                              </button>
                              {selectedSlugs.length > 0 && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    const next = [...config.homeSections];
                                    next[idx] = {
                                      ...next[idx],
                                      startupSlugs: [],
                                    };
                                    setConfig({ ...config, homeSections: next });
                                  }}
                                  className="text-[11px] underline text-muted-foreground hover:text-foreground cursor-pointer"
                                >
                                  Reset to all
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1">
                            {startups.map((st) => {
                              const picked = selectedSlugs.includes(st.slug);
                              return (
                                <button
                                  key={st.slug}
                                  type="button"
                                  onClick={() => {
                                    const nextSlugs = picked
                                      ? selectedSlugs.filter((s) => s !== st.slug)
                                      : [...selectedSlugs, st.slug];
                                    const next = [...config.homeSections];
                                    next[idx] = {
                                      ...next[idx],
                                      startupSlugs: nextSlugs,
                                    };
                                    setConfig({ ...config, homeSections: next });
                                  }}
                                  className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors cursor-pointer ${
                                    picked
                                      ? "bg-primary text-primary-foreground border-primary"
                                      : "bg-background text-muted-foreground border-border hover:text-foreground"
                                  }`}
                                >
                                  {st.name}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Add Custom Section */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!newSecTitle.trim()) return;
              const next = [
                ...config.homeSections,
                {
                  id: `custom-${Date.now()}`,
                  type: "custom" as const,
                  title: newSecTitle.trim(),
                  subtitle: newSecSub.trim() || undefined,
                  ctaText: newSecCta.trim() || undefined,
                  ctaHref: newSecHref.trim() || "/",
                  enabled: true,
                },
              ];
              setConfig({ ...config, homeSections: next });
              setNewSecTitle("");
              setNewSecSub("");
              setNewSecCta("");
              flashToast("Added section! Click Save Section Order to publish.");
            }}
            className="rounded-xl border border-border bg-card p-5 space-y-3"
          >
            <h3 className="text-sm font-bold text-foreground">
              + Add Custom Home Page Section
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={newSecTitle}
                onChange={(e) => setNewSecTitle(e.target.value)}
                placeholder="Section title (e.g. Verified Exits Spotlight)"
                className="h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
              <input
                type="text"
                value={newSecSub}
                onChange={(e) => setNewSecSub(e.target.value)}
                placeholder="Subtitle / description (optional)"
                className="h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
              <input
                type="text"
                value={newSecCta}
                onChange={(e) => setNewSecCta(e.target.value)}
                placeholder="CTA button label (e.g. Calculate Valuation)"
                className="h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
              <input
                type="text"
                value={newSecHref}
                onChange={(e) => setNewSecHref(e.target.value)}
                placeholder="CTA link (e.g. /valuation)"
                className="h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
              />
            </div>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Section</span>
            </button>
          </form>
        </div>
      )}

      {/* TAB 2: Startups & Homepage List */}
      {tab === "startups" && (
        <div className="space-y-4">
          {/* Quick + Add Startup Form */}
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newStName.trim()) return;
              const res = await fetch("/api/startups", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: newStName,
                  category: newStCat,
                  revenue30d: Number(newStRev) || 3500,
                  askingPrice: Number(newStAsk) || 50000,
                  description: newStDesc,
                  websiteUrl: newStUrl,
                  logoUrl: newStLogoUrl,
                  apiKey: "admin_verified_key",
                }),
              });
              if (res.ok) {
                const data = (await res.json()) as { startup: LiveStartupRecord };
                setStartups((prev) => [
                  data.startup,
                  ...prev.filter((x) => x.slug !== data.startup.slug),
                ]);
                setNewStName("");
                setNewStDesc("");
                setNewStUrl("");
                setNewStLogoUrl("");
                flashToast(`Added ${data.startup.name} to live marketplace!`);
              }
            }}
            className="rounded-xl border border-border bg-card p-4 space-y-3 text-xs"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="font-bold text-sm text-foreground">
                + Add Startup to Homepage &amp; Marketplace
              </div>
              <button
                type="button"
                disabled={discovering}
                onClick={async () => {
                  setDiscovering(true);
                  try {
                    const res = await fetch("/api/discover", { method: "POST" });
                    if (res.ok) {
                      const data = (await res.json()) as {
                        addedCount: number;
                        added: LiveStartupRecord[];
                      };
                      setStartups((prev) => [
                        ...data.added,
                        ...prev.filter(
                          (x) => !data.added.some((a) => a.slug === x.slug)
                        ),
                      ]);
                      flashToast(
                        `Auto-discovered & added ${data.addedCount} real startups!`
                      );
                    }
                  } finally {
                    setDiscovering(false);
                  }
                }}
                className="h-8 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-50 shrink-0"
              >
                {discovering
                  ? "Scraping HN, Reddit & GitHub..."
                  : "⚡ Auto-Discover 5 Startups (HN, Reddit, GitHub)"}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <input
                type="text"
                required
                value={newStName}
                onChange={(e) => setNewStName(e.target.value)}
                placeholder="Startup name"
                className="h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
              <select
                value={newStCat}
                onChange={(e) => setNewStCat(e.target.value)}
                className="h-9 px-3 rounded-lg border border-input bg-background text-foreground"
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
                value={newStRev}
                onChange={(e) => setNewStRev(e.target.value)}
                placeholder="30d Revenue ($)"
                className="h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
              />
              <input
                type="number"
                value={newStAsk}
                onChange={(e) => setNewStAsk(e.target.value)}
                placeholder="Asking Price ($)"
                className="h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
              />
              <button
                type="submit"
                className="h-9 px-4 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Startup</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="flex gap-2">
                {newStLogoUrl && (
                  <img
                    src={newStLogoUrl}
                    alt="Logo"
                    className="w-9 h-9 rounded-lg border border-border object-cover shrink-0"
                  />
                )}
                <input
                  type="text"
                  value={newStUrl}
                  onChange={(e) => setNewStUrl(e.target.value)}
                  onBlur={() => autoFetchFromUrl(newStUrl)}
                  placeholder="Website URL (e.g. https://linear.app)"
                  className="flex-1 h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
                />
                <button
                  type="button"
                  onClick={() => autoFetchFromUrl(newStUrl)}
                  disabled={fetchingSite}
                  className="h-9 px-3 rounded-lg border border-border bg-background hover:bg-accent font-semibold cursor-pointer shrink-0"
                >
                  {fetchingSite ? "..." : "Fetch"}
                </button>
              </div>
              <input
                type="text"
                value={newStDesc}
                onChange={(e) => setNewStDesc(e.target.value)}
                placeholder="Short pitch / description (auto-filled on Fetch)"
                className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
              />
            </div>
          </form>

          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-[11px] uppercase text-muted-foreground font-semibold">
                    <th className="py-3 px-4">Startup</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">30d Revenue ($)</th>
                    <th className="py-3 px-3">Asking ($)</th>
                    <th className="py-3 px-3">Link / URL</th>
                    <th className="py-3 px-3">Featured</th>
                    <th className="py-3 px-3">Status</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {startups.map((st) => (
                    <tr key={st.slug} className="hover:bg-accent/40">
                      <td className="py-2.5 px-4 font-bold text-foreground">
                        <Link
                          href={`/startup/${st.slug}`}
                          className="hover:underline"
                        >
                          {st.name}
                        </Link>
                      </td>
                      <td className="py-2.5 px-3 text-muted-foreground">
                        {st.categoryLabel}
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        <input
                          type="number"
                          defaultValue={st.revenue30d}
                          onBlur={(e) =>
                            updateStartup(st.slug, {
                              revenue30d: Number(e.target.value),
                            })
                          }
                          className="w-24 h-7 px-2 rounded border border-input bg-background font-mono"
                        />
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        <input
                          type="number"
                          defaultValue={st.askingPrice}
                          onBlur={(e) =>
                            updateStartup(st.slug, {
                              askingPrice: Number(e.target.value),
                            })
                          }
                          className="w-28 h-7 px-2 rounded border border-input bg-background font-mono"
                        />
                      </td>
                      <td className="py-2.5 px-3 font-mono">
                        <input
                          type="text"
                          defaultValue={st.websiteUrl ?? ""}
                          placeholder={`https://${st.slug}.com`}
                          onBlur={(e) =>
                            updateStartup(st.slug, {
                              websiteUrl: e.target.value,
                            })
                          }
                          className="w-40 h-7 px-2 rounded border border-input bg-background font-mono text-[11px]"
                        />
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateStartup(st.slug, { isPremium: !st.isPremium })
                          }
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                            st.isPremium
                              ? "bg-amber-400/20 text-amber-800 dark:text-amber-300"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {st.isPremium ? "Featured" : "Standard"}
                        </button>
                      </td>
                      <td className="py-2.5 px-3">
                        <button
                          type="button"
                          onClick={() =>
                            updateStartup(st.slug, { isHidden: !st.isHidden })
                          }
                          className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                            !st.isHidden
                              ? "bg-green-500/15 text-green-700 dark:text-green-400"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {st.isHidden ? "Hidden" : "Visible"}
                        </button>
                      </td>
                      <td className="py-2.5 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => deleteStartup(st.slug)}
                          className="p-1.5 rounded text-red-500 hover:bg-red-500/10 cursor-pointer"
                          title="Delete startup"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Users */}
      {tab === "users" && (
        <div className="space-y-4">
          <form
            onSubmit={addUser}
            className="rounded-xl border border-border bg-card p-4 flex flex-col sm:flex-row gap-2.5 text-xs"
          >
            <input
              type="text"
              required
              value={newUserName}
              onChange={(e) => setNewUserName(e.target.value)}
              placeholder="Full name"
              className="flex-1 h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />
            <input
              type="email"
              required
              value={newUserEmail}
              onChange={(e) => setNewUserEmail(e.target.value)}
              placeholder="email@example.com"
              className="flex-1 h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />
            <select
              value={newUserRole}
              onChange={(e) =>
                setNewUserRole(e.target.value as "Buyer" | "Seller" | "Admin")
              }
              className="h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            >
              <option value="Buyer">Buyer</option>
              <option value="Seller">Seller</option>
              <option value="Admin">Admin</option>
            </select>
            <button
              type="submit"
              className="h-9 px-4 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add User</span>
            </button>
          </form>

          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-border bg-muted/40 text-[11px] uppercase text-muted-foreground font-semibold">
                  <th className="py-3 px-4">Name</th>
                  <th className="py-3 px-3">Email</th>
                  <th className="py-3 px-3">Role</th>
                  <th className="py-3 px-3">Verified</th>
                  <th className="py-3 px-3">Joined</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => (
                  <tr key={u.id} className="hover:bg-accent/40">
                    <td className="py-2.5 px-4 font-bold text-foreground">
                      {u.name}
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground">
                      {u.email}
                    </td>
                    <td className="py-2.5 px-3">{u.role}</td>
                    <td className="py-2.5 px-3">
                      <button
                        type="button"
                        onClick={() => toggleUserVerified(u)}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold cursor-pointer ${
                          u.verifiedBuyer
                            ? "bg-green-500/15 text-green-700 dark:text-green-400"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <ShieldCheck className="w-3 h-3" />
                        {u.verifiedBuyer ? "Verified" : "Unverified"}
                      </button>
                    </td>
                    <td className="py-2.5 px-3 font-mono text-muted-foreground">
                      {u.joinedAt}
                    </td>
                    <td className="py-2.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => removeUser(u.id)}
                        className="p-1.5 rounded text-red-500 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: Sidebars / Sponsors */}
      {tab === "sponsors" && (
        <form
          onSubmit={saveConfig}
          className="rounded-xl border border-border bg-card p-6 space-y-5 text-xs"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">
                  Left Sidebar Sponsors
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setConfig({
                      ...config,
                      leftSponsors: [
                        ...config.leftSponsors,
                        {
                          id: `left-${Date.now()}`,
                          name: "New Sponsor",
                          description: "Short sponsor description",
                          bgLight: "rgb(229, 236, 254)",
                          bgDark: "rgba(30, 58, 138, 0.25)",
                          badgeText: "N",
                          badgeBg: "#2563eb",
                          badgeColor: "#ffffff",
                          url: "https://example.com",
                        },
                      ],
                    })
                  }
                  className="px-2.5 py-1 rounded border border-border bg-background hover:bg-accent text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Card
                </button>
              </div>
              {config.leftSponsors.map((sp, i) => (
                <div
                  key={sp.id}
                  className="p-3 rounded-lg border border-border bg-muted/20 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={sp.name}
                      onChange={(e) => {
                        const next = [...config.leftSponsors];
                        next[i] = { ...next[i], name: e.target.value };
                        setConfig({ ...config, leftSponsors: next });
                      }}
                      placeholder="Sponsor Name"
                      className="flex-1 h-8 px-2.5 rounded border border-input bg-background font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          leftSponsors: config.leftSponsors.filter(
                            (_, idx) => idx !== i
                          ),
                        })
                      }
                      className="p-1.5 rounded text-red-500 hover:bg-red-500/10 cursor-pointer"
                      title="Delete sponsor"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={sp.description}
                    onChange={(e) => {
                      const next = [...config.leftSponsors];
                      next[i] = { ...next[i], description: e.target.value };
                      setConfig({ ...config, leftSponsors: next });
                    }}
                    placeholder="Description"
                    className="w-full h-8 px-2.5 rounded border border-input bg-background text-muted-foreground"
                  />
                  <input
                    type="text"
                    value={sp.url}
                    onChange={(e) => {
                      const next = [...config.leftSponsors];
                      next[i] = { ...next[i], url: e.target.value };
                      setConfig({ ...config, leftSponsors: next });
                    }}
                    placeholder="Link URL (e.g. https://site.com or /startup/stan)"
                    className="w-full h-8 px-2.5 rounded border border-input bg-background font-mono text-[11px] text-foreground"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-sm text-foreground">
                  Right Sidebar Sponsors
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    setConfig({
                      ...config,
                      rightSponsors: [
                        ...config.rightSponsors,
                        {
                          id: `right-${Date.now()}`,
                          name: "New Sponsor",
                          description: "Short sponsor description",
                          bgLight: "rgb(230, 255, 240)",
                          bgDark: "rgba(22, 101, 52, 0.22)",
                          badgeText: "S",
                          badgeBg: "#16a34a",
                          badgeColor: "#ffffff",
                          url: "https://example.com",
                        },
                      ],
                    })
                  }
                  className="px-2.5 py-1 rounded border border-border bg-background hover:bg-accent text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" /> Add Card
                </button>
              </div>
              {config.rightSponsors.map((sp, i) => (
                <div
                  key={sp.id}
                  className="p-3 rounded-lg border border-border bg-muted/20 space-y-2"
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={sp.name}
                      onChange={(e) => {
                        const next = [...config.rightSponsors];
                        next[i] = { ...next[i], name: e.target.value };
                        setConfig({ ...config, rightSponsors: next });
                      }}
                      placeholder="Sponsor Name"
                      className="flex-1 h-8 px-2.5 rounded border border-input bg-background font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setConfig({
                          ...config,
                          rightSponsors: config.rightSponsors.filter(
                            (_, idx) => idx !== i
                          ),
                        })
                      }
                      className="p-1.5 rounded text-red-500 hover:bg-red-500/10 cursor-pointer"
                      title="Delete sponsor"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={sp.description}
                    onChange={(e) => {
                      const next = [...config.rightSponsors];
                      next[i] = { ...next[i], description: e.target.value };
                      setConfig({ ...config, rightSponsors: next });
                    }}
                    placeholder="Description"
                    className="w-full h-8 px-2.5 rounded border border-input bg-background text-muted-foreground"
                  />
                  <input
                    type="text"
                    value={sp.url}
                    onChange={(e) => {
                      const next = [...config.rightSponsors];
                      next[i] = { ...next[i], url: e.target.value };
                      setConfig({ ...config, rightSponsors: next });
                    }}
                    placeholder="Link URL (e.g. https://site.com or /startup/stan)"
                    className="w-full h-8 px-2.5 rounded border border-input bg-background font-mono text-[11px] text-foreground"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Sidebars</span>
          </button>
        </form>
      )}

      {/* TAB 5: Footer */}
      {tab === "footer" && (
        <form
          onSubmit={saveConfig}
          className="rounded-xl border border-border bg-card p-6 space-y-4 text-xs"
        >
          <div>
            <label className="block font-semibold text-foreground mb-1">
              Footer Legal Text
            </label>
            <input
              type="text"
              value={config.footerLegal}
              onChange={(e) =>
                setConfig({ ...config, footerLegal: e.target.value })
              }
              className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {config.footerGroups.map((grp, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg border border-border bg-muted/20 space-y-2"
              >
                <input
                  type="text"
                  value={grp.title}
                  onChange={(e) => {
                    const next = [...config.footerGroups];
                    next[idx] = { ...next[idx], title: e.target.value };
                    setConfig({ ...config, footerGroups: next });
                  }}
                  className="w-full h-8 px-2.5 rounded border border-input bg-background font-bold"
                />
                <textarea
                  rows={5}
                  value={grp.links.join("\n")}
                  onChange={(e) => {
                    const next = [...config.footerGroups];
                    next[idx] = {
                      ...next[idx],
                      links: e.target.value.split("\n").filter(Boolean),
                    };
                    setConfig({ ...config, footerGroups: next });
                  }}
                  className="w-full p-2 rounded border border-input bg-background text-[11px]"
                />
              </div>
            ))}
          </div>

          <button
            type="submit"
            className="h-10 px-5 rounded-lg bg-primary text-primary-foreground font-semibold inline-flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save Footer</span>
          </button>
        </form>
      )}

      {/* Popup Modal: + Add Startup directly into a Section */}
      {sectionAddTargetIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSectionAddTargetIdx(null)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={async (e) => {
              e.preventDefault();
              if (!newStName.trim()) return;
              const res = await fetch("/api/startups", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: newStName,
                  category: newStCat,
                  revenue30d: Number(newStRev) || 3500,
                  askingPrice: Number(newStAsk) || 50000,
                  description: newStDesc,
                  websiteUrl: newStUrl,
                  logoUrl: newStLogoUrl,
                  apiKey: "admin_verified_key",
                }),
              });
              if (res.ok) {
                const data = (await res.json()) as {
                  startup: LiveStartupRecord;
                };
                setStartups((prev) => [
                  data.startup,
                  ...prev.filter((x) => x.slug !== data.startup.slug),
                ]);
                const targetIdx = sectionAddTargetIdx;
                const next = [...config.homeSections];
                const prevSlugs = next[targetIdx]?.startupSlugs ?? [];
                next[targetIdx] = {
                  ...next[targetIdx],
                  startupSlugs: prevSlugs.includes(data.startup.slug)
                    ? prevSlugs
                    : [...prevSlugs, data.startup.slug],
                };
                setConfig({ ...config, homeSections: next });
                setNewStName("");
                setNewStDesc("");
                setNewStUrl("");
                setNewStLogoUrl("");
                setSectionAddTargetIdx(null);
                flashToast(`Added & selected ${data.startup.name}!`);
              }
            }}
            className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl space-y-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-foreground">
                Add Startup to Section
              </h3>
              <button
                type="button"
                onClick={() => setSectionAddTargetIdx(null)}
                className="text-muted-foreground hover:text-foreground cursor-pointer font-bold px-2 py-1"
              >
                ✕
              </button>
            </div>

            <div className="flex items-center gap-2">
              {newStLogoUrl && (
                <img
                  src={newStLogoUrl}
                  alt="Logo"
                  className="w-9 h-9 rounded-lg border border-border object-cover shrink-0"
                />
              )}
              <input
                type="text"
                autoFocus
                value={newStUrl}
                onChange={(e) => setNewStUrl(e.target.value)}
                onBlur={() => autoFetchFromUrl(newStUrl)}
                placeholder="Paste Website URL (auto-fetches logo & info)"
                className="flex-1 h-9 px-3 rounded-lg border border-input bg-background font-mono text-foreground"
              />
              <button
                type="button"
                onClick={() => autoFetchFromUrl(newStUrl)}
                disabled={fetchingSite}
                className="h-9 px-3 rounded-lg border border-border bg-background hover:bg-accent font-semibold cursor-pointer shrink-0"
              >
                {fetchingSite ? "..." : "Fetch"}
              </button>
            </div>

            <input
              type="text"
              required
              value={newStName}
              onChange={(e) => setNewStName(e.target.value)}
              placeholder="Startup name *"
              className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />
            <div className="grid grid-cols-3 gap-2">
              <select
                value={newStCat}
                onChange={(e) => setNewStCat(e.target.value)}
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
                value={newStRev}
                onChange={(e) => setNewStRev(e.target.value)}
                placeholder="30d Rev ($)"
                className="h-9 px-2.5 rounded-lg border border-input bg-background font-mono text-foreground"
              />
              <input
                type="number"
                value={newStAsk}
                onChange={(e) => setNewStAsk(e.target.value)}
                placeholder="Asking ($)"
                className="h-9 px-2.5 rounded-lg border border-input bg-background font-mono text-foreground"
              />
            </div>
            <input
              type="text"
              value={newStDesc}
              onChange={(e) => setNewStDesc(e.target.value)}
              placeholder="Short pitch / description"
              className="w-full h-9 px-3 rounded-lg border border-input bg-background text-foreground"
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSectionAddTargetIdx(null)}
                className="h-9 px-4 rounded-lg border border-border bg-background text-foreground font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-9 px-4 rounded-lg bg-primary text-primary-foreground font-semibold cursor-pointer"
              >
                Add &amp; Select
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
