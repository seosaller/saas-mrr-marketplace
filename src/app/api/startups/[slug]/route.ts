import { NextRequest, NextResponse } from "next/server";
import { getEnrichedStartupDetail } from "@/lib/marketplace-store";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const detail = getEnrichedStartupDetail(slug);
  return NextResponse.json({
    syncedAt: new Date().toISOString(),
    startup: detail,
  });
}
