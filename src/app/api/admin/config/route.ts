import { NextRequest, NextResponse } from "next/server";
import { getSiteConfig, updateSiteConfig } from "@/lib/admin-store";

export async function GET() {
  return NextResponse.json({ config: getSiteConfig() });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = updateSiteConfig(body);
    return NextResponse.json({ ok: true, config: updated });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid config" }, { status: 400 });
  }
}
