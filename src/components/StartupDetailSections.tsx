"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileCheck,
  GitBranch,
  RefreshCw,
  Shield,
  X,
} from "lucide-react";
import { StartupFullDetail } from "@/data/trustmrr-data";
import { GitHubHealthResult } from "@/lib/marketplace-store";

export function StartupExtraSections({
  detail,
  arpu,
  churnRate,
  ltv,
  topCustomerPct,
  weeklyHours,
  initialHealth,
}: {
  detail: StartupFullDetail;
  arpu: number;
  churnRate: number;
  ltv: number;
  topCustomerPct: number;
  weeklyHours: number;
  initialHealth: number;
}) {
  const [repoInput, setRepoInput] = useState("vercel/next.js");
  const [ghLoading, setGhLoading] = useState(false);
  const [ghResult, setGhResult] = useState<GitHubHealthResult | null>(null);
  const [escrowSteps, setEscrowSteps] = useState<boolean[]>([
    true,
    true,
    false,
    false,
    false,
  ]);

  const verifyGitHub = async () => {
    setGhLoading(true);
    try {
      const res = await fetch("/api/verify/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repo: repoInput }),
      });
      if (res.ok) {
        const data = (await res.json()) as GitHubHealthResult;
        setGhResult(data);
      }
    } finally {
      setGhLoading(false);
    }
  };

  const downloadTemplate = (type: "NDA" | "APA") => {
    const content =
      type === "NDA"
        ? `MUTUAL NON-DISCLOSURE AGREEMENT (NDA)\n\nTarget Business: ${detail.name} (${detail.website})\nAsking Price: ${detail.askingPriceFormatted}\nDate: ${new Date().toISOString().slice(0, 10)}\n\n1. Confidential Information includes source code, customer lists, analytics, and financial records.\n2. Receiving Party agrees not to disclose or use Confidential Information except for evaluating the acquisition.\n`
        : `ASSET PURCHASE AGREEMENT (APA) TEMPLATE\n\nBusiness: ${detail.name} (${detail.website})\nPurchase Price: ${detail.askingPriceFormatted}\nVerified 30d Revenue: ${detail.revenue30dFormatted}\nEscrow: Milestone-based release upon Domain, GitHub, Hosting & Billing transfer.\n`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${detail.slug}-${type.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const stepsLabels = [
    "1. Buyer funds locked in Escrow.com",
    "2. Domain & DNS transferred to buyer",
    "3. GitHub repo & hosting (Vercel/AWS) handed over",
    "4. Payment provider & customer billing migrated",
    "5. 7-day verification complete -> Seller payout",
  ];

  const healthScore = ghResult?.healthScore ?? initialHealth;

  return (
    <div className="space-y-6">
      {/* Unit Economics & GitHub Codebase Health */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">
              Unit Economics &amp; Risk
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-700 dark:text-green-400 font-semibold">
              Low Concentration
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-lg bg-muted/40 border border-border">
              <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                ARPU
              </div>
              <div className="font-mono text-base font-bold text-foreground">
                ${arpu}/mo
              </div>
            </div>
            <div className="p-3 rounded-lg bg-muted/40 border border-border">
              <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                Monthly Churn
              </div>
              <div className="font-mono text-base font-bold text-foreground">
                {churnRate}%
              </div>
            </div>
            <div className="p-3 rounded-lg bg-muted/40 border border-border">
              <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                Est. LTV
              </div>
              <div className="font-mono text-base font-bold text-foreground">
                ${ltv.toLocaleString("en-US")}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-muted/40 border border-border">
              <div className="text-[10px] uppercase text-muted-foreground font-semibold">
                Weekly Hours
              </div>
              <div className="font-mono text-base font-bold text-foreground">
                ~{weeklyHours} hrs/wk
              </div>
            </div>
          </div>

          <div className="text-[11px] text-muted-foreground">
            Top customer concentration:{" "}
            <strong className="text-foreground font-mono">
              {topCustomerPct}%
            </strong>{" "}
            of total revenue.
          </div>
        </div>

        {/* Live GitHub Codebase Health */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
              <GitBranch className="w-4 h-4" />
              <span>Codebase Health</span>
            </h3>
            <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-700 dark:text-blue-400">
              {healthScore}/100
            </span>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={repoInput}
              onChange={(e) => setRepoInput(e.target.value)}
              placeholder="owner/repo (e.g. vercel/next.js)"
              className="flex-1 h-9 px-3 rounded-lg border border-input bg-background font-mono text-xs text-foreground"
            />
            <button
              type="button"
              onClick={verifyGitHub}
              disabled={ghLoading}
              className="h-9 px-3 rounded-lg bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${ghLoading ? "animate-spin" : ""}`}
              />
              <span>Check</span>
            </button>
          </div>

          {ghResult ? (
            <div className="grid grid-cols-3 gap-2 text-xs p-3 rounded-lg bg-muted/40 border border-border">
              <div>
                <div className="text-[10px] text-muted-foreground">Language</div>
                <div className="font-semibold text-foreground">
                  {ghResult.language}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Stars</div>
                <div className="font-mono font-bold text-foreground">
                  {ghResult.stars.toLocaleString("en-US")}
                </div>
              </div>
              <div>
                <div className="text-[10px] text-muted-foreground">Source</div>
                <div className="font-mono text-[11px] text-green-600 dark:text-green-400">
                  {ghResult.source === "github_api" ? "Live GitHub" : "Preview"}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground leading-relaxed">
              Test any public GitHub repository live via{" "}
              <code className="font-mono text-foreground">/api/verify/github</code>{" "}
              to inspect commit recency, language, and maintenance score.
            </p>
          )}
        </div>
      </div>

      {/* Escrow Handover Checklist & Legal Templates */}
      <div className="rounded-xl border border-border bg-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-green-600" />
              <span>Escrow Handover &amp; 1-Click Legal Templates</span>
            </h3>
            <p className="text-xs text-muted-foreground">
              Standardized milestone transfer &amp; pre-filled legal docs for{" "}
              {detail.name}.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => downloadTemplate("NDA")}
              className="h-8 px-3 rounded-lg border border-border bg-background hover:bg-accent text-xs font-semibold text-foreground inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>NDA</span>
            </button>
            <button
              type="button"
              onClick={() => downloadTemplate("APA")}
              className="h-8 px-3 rounded-lg border border-border bg-background hover:bg-accent text-xs font-semibold text-foreground inline-flex items-center gap-1.5 cursor-pointer"
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>APA</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {stepsLabels.map((lbl, i) => (
            <button
              key={lbl}
              type="button"
              onClick={() =>
                setEscrowSteps((prev) =>
                  prev.map((v, idx) => (idx === i ? !v : v))
                )
              }
              className={`p-3 rounded-xl border text-left text-xs transition-colors cursor-pointer flex items-start gap-2 ${
                escrowSteps[i]
                  ? "border-green-500/40 bg-green-500/10 text-foreground"
                  : "border-border bg-muted/20 text-muted-foreground hover:border-primary/30"
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  escrowSteps[i] ? "text-green-600" : "opacity-40"
                }`}
              />
              <span className="leading-snug">{lbl}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ShareVerifiedCardModal({
  open,
  onClose,
  detail,
}: {
  open: boolean;
  onClose: () => void;
  detail: StartupFullDetail;
}) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const copyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadPng = () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 630;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#0a0a0a";
    ctx.fillRect(0, 0, 1200, 630);
    ctx.fillStyle = "#171717";
    ctx.fillRect(48, 48, 1104, 534);
    ctx.strokeStyle = "#333333";
    ctx.lineWidth = 2;
    ctx.strokeRect(48, 48, 1104, 534);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 54px monospace";
    ctx.fillText(detail.name, 96, 150);

    ctx.fillStyle = "#a3a3a3";
    ctx.font = "26px monospace";
    ctx.fillText(detail.tagline.slice(0, 68), 96, 205);

    ctx.fillStyle = "#22c55e";
    ctx.font = "bold 32px monospace";
    ctx.fillText(`✓ Verified via ${detail.provider.toUpperCase()}`, 96, 285);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 64px monospace";
    ctx.fillText(detail.revenue30dFormatted + " / 30d", 96, 395);

    ctx.fillStyle = "#f59e0b";
    ctx.font = "bold 40px monospace";
    ctx.fillText(
      `Asking ${detail.askingPriceFormatted} (${detail.multiple})`,
      96,
      470
    );

    ctx.fillStyle = "#737373";
    ctx.font = "24px monospace";
    ctx.fillText("trustmrr.com", 96, 540);

    const a = document.createElement("a");
    a.download = `${detail.slug}-verified-card.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl relative space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <h3 className="text-base font-bold text-foreground">
          Share Verified Card
        </h3>

        {/* Preview Card */}
        <div className="rounded-xl bg-zinc-950 text-white p-5 border border-zinc-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-bold text-lg">{detail.name}</span>
            <span className="text-[11px] px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 font-semibold">
              ✓ Verified Revenue
            </span>
          </div>
          <p className="text-xs text-zinc-400 line-clamp-2">{detail.tagline}</p>
          <div className="grid grid-cols-3 gap-2 pt-2 border-t border-zinc-800 font-mono">
            <div>
              <div className="text-[10px] text-zinc-500">30D REV</div>
              <div className="text-sm font-bold">
                {detail.revenue30dFormatted}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-500">ASKING</div>
              <div className="text-sm font-bold">
                {detail.askingPriceFormatted}
              </div>
            </div>
            <div>
              <div className="text-[10px] text-zinc-500">MULTIPLE</div>
              <div className="text-sm font-bold">{detail.multiple}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={downloadPng}
            className="h-10 rounded-lg bg-primary text-primary-foreground text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PNG</span>
          </button>

          <button
            type="button"
            onClick={copyLink}
            className="h-10 rounded-lg border border-border bg-background hover:bg-accent text-xs font-semibold text-foreground inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-green-600" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
