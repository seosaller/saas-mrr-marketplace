import { NextResponse } from "next/server";
import { getLiveListings } from "@/lib/marketplace-store";

export async function GET() {
  const listings = getLiveListings().slice(0, 12);
  const lines = [
    "# TrustMRR",
    "> Buy and sell startups with verified revenue (Stripe, LemonSqueezy, Polar, Paddle, RevenueCat).",
    "",
    "## API & MCP Endpoints",
    "- GET /api/startups - List live verified startups",
    "- POST /api/startups - Verify payment key & list startup",
    "- GET /api/startups/{slug} - Full startup metrics, unit economics & codebase health",
    "- POST /api/verify/github - Live GitHub repository health check",
    "- GET / POST /api/mcp - MCP server for AI agents",
    "- GET /valuation - Free AI Startup Valuation Calculator",
    "",
    "## Featured Verified Startups",
    ...listings.map(
      (s) =>
        `- ${s.name} (${s.categoryLabel}): ${s.revenueFormatted}/mo, Asking ${s.askingPriceFormatted} (${s.multiple}) -> /startup/${s.slug}`
    ),
  ];

  return new NextResponse(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
