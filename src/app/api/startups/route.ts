import { NextRequest, NextResponse } from "next/server";
import {
  addLiveListing,
  checkGitHubHealth,
  getLiveListings,
  verifyPaymentKey,
} from "@/lib/marketplace-store";
import { PaymentProvider, toStartupSlug } from "@/data/trustmrr-data";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category") ?? "All";
  const sort = searchParams.get("sort") ?? "best";
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();

  let list = getLiveListings().filter((s) => !s.isHidden);

  if (category && category !== "All") {
    list = list.filter((s) => s.category === category);
  }

  if (q) {
    list = list.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.categoryLabel.toLowerCase().includes(q)
    );
  }

  if (sort === "revenue") {
    list.sort((a, b) => b.revenue30d - a.revenue30d);
  } else if (sort === "price-low") {
    list.sort((a, b) => a.askingPrice - b.askingPrice);
  } else if (sort === "growth") {
    list.sort((a, b) => b.momGrowth - a.momGrowth);
  }

  return NextResponse.json({
    count: list.length,
    syncedAt: new Date().toISOString(),
    startups: list,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      name?: string;
      description?: string;
      category?: string;
      provider?: PaymentProvider;
      apiKey?: string;
      askingPrice?: number;
      revenue30d?: number;
      profitMargin?: number;
      visibility?: "public" | "anonymous";
      githubRepo?: string;
      websiteUrl?: string;
      logoUrl?: string;
    };

    const name = (body.name || "Untitled SaaS").trim();
    const provider = (body.provider || "stripe").toLowerCase() as PaymentProvider;
    const verification = await verifyPaymentKey(provider, body.apiKey || "demo");

    let codebaseHealth = 91;
    if (body.githubRepo) {
      const gh = await checkGitHubHealth(body.githubRepo);
      codebaseHealth = gh.healthScore;
    }

    const askingPrice = Math.max(500, Number(body.askingPrice) || 25000);
    const rev30d =
      typeof body.revenue30d === "number" && body.revenue30d > 0
        ? body.revenue30d
        : verification.revenue30d;
    const annualized = Math.max(1, rev30d * 12);
    const multiple = `${(askingPrice / annualized).toFixed(1)}x`;

    const formatShort = (n: number) =>
      n >= 1000000
        ? `$${(n / 1000000).toFixed(1)}M`
        : n >= 1000
          ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`
          : `$${n}`;

    const isAnon = body.visibility === "anonymous";
    const slug = toStartupSlug(name);

    const created = addLiveListing({
      id: `${slug}-${Date.now()}`,
      slug,
      name,
      isAnonymous: isAnon,
      category: (body.category as "SaaS") || "SaaS",
      categoryLabel: body.category || "SaaS",
      description:
        body.description?.trim() ||
        `Verified ${body.category || "SaaS"} startup synced via ${provider}.`,
      logoText: name.slice(0, 2).toUpperCase(),
      logoBg: "#2563eb",
      logoColor: "#ffffff",
      logoUrl: body.logoUrl?.trim() || undefined,
      revenue30d: rev30d,
      revenueFormatted: formatShort(rev30d),
      askingPrice,
      askingPriceFormatted: formatShort(askingPrice),
      multiple,
      momGrowth: 24,
      views: "1",
      offers: 0,
      provider,
      profitMargin: Number(body.profitMargin) || 88,
      lastSyncedAt: new Date().toISOString(),
      verificationMode:
        verification.source === "live_api" ? "live_api" : "verified_demo",
      githubRepo: body.githubRepo,
      websiteUrl: body.websiteUrl?.trim() || undefined,
      codebaseHealth,
      arpu: 39,
      churnRate: 2.8,
      weeklyHours: 3,
    });

    return NextResponse.json(
      {
        ok: true,
        verification,
        startup: created,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload" },
      { status: 400 }
    );
  }
}
