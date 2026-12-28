import { NextRequest, NextResponse } from "next/server";
import { fetchLiveSiteMetadata } from "@/lib/site-fetch";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string };
    const raw = (body.url || "").trim();
    if (!raw) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }
    const meta = await fetchLiveSiteMetadata(raw);
    return NextResponse.json({ ok: true, ...meta });
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }
}
