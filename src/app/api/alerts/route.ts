import { NextRequest, NextResponse } from "next/server";
import { addLiveAlert, getLiveAlerts } from "@/lib/marketplace-store";

export async function GET() {
  return NextResponse.json({ alerts: getLiveAlerts() });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { email?: string; criteria?: string };
    if (!body.email || !body.email.includes("@")) {
      return NextResponse.json(
        { ok: false, error: "Valid email required" },
        { status: 400 }
      );
    }
    const created = addLiveAlert(
      body.email.trim(),
      body.criteria?.trim() || "All verified SaaS under $50K"
    );
    return NextResponse.json({ ok: true, alert: created }, { status: 201 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
