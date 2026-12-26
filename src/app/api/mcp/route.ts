import { NextRequest, NextResponse } from "next/server";
import {
  getEnrichedStartupDetail,
  getLiveListings,
} from "@/lib/marketplace-store";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const maxPrice = Number(searchParams.get("max_price")) || Infinity;
  const minMrr = Number(searchParams.get("min_mrr")) || 0;
  const category = searchParams.get("category");

  const startups = getLiveListings()
    .filter((s) => s.askingPrice <= maxPrice && s.revenue30d >= minMrr)
    .filter((s) => !category || s.category.toLowerCase() === category.toLowerCase())
    .map((s) => ({
      slug: s.slug,
      name: s.isAnonymous ? "Hidden Business" : s.name,
      category: s.categoryLabel,
      revenue_30d_usd: s.revenue30d,
      asking_price_usd: s.askingPrice,
      multiple: s.multiple,
      mom_growth_pct: s.momGrowth,
      verified_provider: s.provider,
      url: `/startup/${s.slug}`,
    }));

  return NextResponse.json({
    protocol: "mcp",
    server: "TrustMRR",
    tools: ["list_startups", "get_startup"],
    syncedAt: new Date().toISOString(),
    count: startups.length,
    startups,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      tool?: string;
      arguments?: { slug?: string; max_price?: number; min_mrr?: number; category?: string };
    };

    if (body.tool === "get_startup" && body.arguments?.slug) {
      return NextResponse.json({
        tool: "get_startup",
        result: getEnrichedStartupDetail(body.arguments.slug),
      });
    }

    const maxPrice = Number(body.arguments?.max_price) || Infinity;
    const minMrr = Number(body.arguments?.min_mrr) || 0;
    const category = body.arguments?.category;

    const results = getLiveListings().filter(
      (s) =>
        s.askingPrice <= maxPrice &&
        s.revenue30d >= minMrr &&
        (!category || s.category.toLowerCase() === category.toLowerCase())
    );

    return NextResponse.json({
      tool: "list_startups",
      count: results.length,
      result: results,
    });
  } catch {
    return NextResponse.json({ error: "Invalid MCP payload" }, { status: 400 });
  }
}
