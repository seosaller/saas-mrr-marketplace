import { NextResponse } from "next/server";
import { discoverAndAddStartups } from "@/lib/discover-startups";

export async function GET() {
  const { added, scanned } = await discoverAndAddStartups(5);
  return NextResponse.json({
    ok: true,
    cron: "daily-discover-5-startups",
    ranAt: new Date().toISOString(),
    scanned,
    addedCount: added.length,
    added: added.map((a) => ({
      name: a.name,
      slug: a.slug,
      url: a.websiteUrl,
      source: a.source,
    })),
  });
}
