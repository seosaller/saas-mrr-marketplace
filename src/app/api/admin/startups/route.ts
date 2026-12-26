import { NextRequest, NextResponse } from "next/server";
import {
  deleteLiveListing,
  getLiveListings,
  updateLiveListing,
} from "@/lib/marketplace-store";

export async function GET() {
  return NextResponse.json({ startups: getLiveListings() });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      slug: string;
      name?: string;
      category?: "AI" | "SaaS" | "Mobile apps" | "Productivity" | "Marketing" | "Developer tools";
      revenue30d?: number;
      askingPrice?: number;
      momGrowth?: number;
      isPremium?: boolean;
      isAnonymous?: boolean;
      isHidden?: boolean;
      description?: string;
      websiteUrl?: string;
    };

    const formatShort = (n: number) =>
      n >= 1000000
        ? `$${(n / 1000000).toFixed(1)}M`
        : n >= 1000
          ? `$${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`
          : `$${n}`;

    const patch: Record<string, unknown> = { ...body };
    if (typeof body.revenue30d === "number") {
      patch.revenueFormatted = formatShort(body.revenue30d);
    }
    if (typeof body.askingPrice === "number") {
      patch.askingPriceFormatted = formatShort(body.askingPrice);
    }
    if (body.category) {
      patch.categoryLabel = body.category;
    }

    const startups = updateLiveListing(body.slug, patch);
    return NextResponse.json({ ok: true, startups });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug") || "";
    const startups = deleteLiveListing(slug);
    return NextResponse.json({ ok: true, startups });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
