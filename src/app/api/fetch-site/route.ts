import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { url?: string };
    const raw = (body.url || "").trim();
    if (!raw) {
      return NextResponse.json({ error: "URL is required" }, { status: 400 });
    }

    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    const parsed = new URL(normalized);
    const domain = parsed.hostname.replace(/^www\./, "");
    const fallbackName =
      domain.split(".")[0].charAt(0).toUpperCase() +
      domain.split(".")[0].slice(1);
    const faviconUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
      domain
    )}&sz=128`;

    let title = fallbackName;
    let description = `${fallbackName} (${domain})`;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const res = await fetch(normalized, {
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; TrustMRRBot/1.0; +https://trustmrr.com)",
        },
      });
      clearTimeout(timeout);

      if (res.ok) {
        const html = await res.text();
        const ogTitle =
          html.match(
            /<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i
          )?.[1] ||
          html.match(
            /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:title["']/i
          )?.[1];
        const docTitle = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1];
        const rawTitle = (ogTitle || docTitle || fallbackName).trim();
        title = rawTitle.split(/[|\-–—:]/)[0].trim().slice(0, 48) || fallbackName;

        const ogDesc =
          html.match(
            /<meta[^>]+property=["']og:description["'][^>]+content=["']([^"']+)["']/i
          )?.[1] ||
          html.match(
            /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
          )?.[1] ||
          html.match(
            /<meta[^>]+content=["']([^"']+)["'][^>]+name=["']description["']/i
          )?.[1];
        if (ogDesc) {
          description = ogDesc.trim().slice(0, 180);
        }
      }
    } catch {
      // Fallback to domain-derived metadata + Google favicon
    }

    return NextResponse.json({
      ok: true,
      url: normalized,
      domain,
      name: title,
      description,
      logoUrl: faviconUrl,
    });
  } catch {
    return NextResponse.json({ error: "Invalid URL" }, { status: 400 });
  }
}
