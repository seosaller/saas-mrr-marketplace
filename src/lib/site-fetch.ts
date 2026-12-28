export interface FetchedSiteMeta {
  url: string;
  domain: string;
  name: string;
  description: string;
  logoUrl: string;
}

export async function fetchLiveSiteMetadata(
  rawUrl: string
): Promise<FetchedSiteMeta> {
  const trimmed = rawUrl.trim();
  const normalized = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  const parsed = new URL(normalized);
  const domain = parsed.hostname.replace(/^www\./, "");
  const fallbackName =
    domain.split(".")[0].charAt(0).toUpperCase() +
    domain.split(".")[0].slice(1);
  let logoUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
    domain
  )}&sz=128`;
  let title = fallbackName;
  let description = `${fallbackName} (${domain})`;

  // 1. Try direct HTML fetch first
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(normalized, {
      signal: controller.signal,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
        Accept: "text/html,application/xhtml+xml",
      },
      cache: "no-store",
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
      const rawTitle = (ogTitle || docTitle || "").trim();
      if (
        rawTitle &&
        !/just a moment|cloudflare|attention required/i.test(rawTitle)
      ) {
        title =
          rawTitle.split(/[|\-–—:]/)[0].trim().slice(0, 48) || fallbackName;
      }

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
    // Continue to Microlink fallback
  }

  // 2. If direct HTML didn't yield a real description or was blocked, try Microlink public API
  if (description === `${fallbackName} (${domain})` || title === fallbackName) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 5000);
      const mlRes = await fetch(
        `https://api.microlink.io?url=${encodeURIComponent(normalized)}`,
        { signal: controller.signal, cache: "no-store" }
      );
      clearTimeout(timeout);
      if (mlRes.ok) {
        const ml = (await mlRes.json()) as {
          status?: string;
          data?: {
            title?: string;
            description?: string;
            logo?: { url?: string };
          };
        };
        if (ml.status === "success" && ml.data) {
          if (ml.data.title && title === fallbackName) {
            title =
              ml.data.title.split(/[|\-–—:]/)[0].trim().slice(0, 48) || title;
          }
          if (ml.data.description) {
            description = ml.data.description.trim().slice(0, 180);
          }
          if (ml.data.logo?.url) {
            logoUrl = ml.data.logo.url;
          }
        }
      }
    } catch {
      // Keep fallback metadata + Google favicon
    }
  }

  return {
    url: normalized,
    domain,
    name: title,
    description,
    logoUrl,
  };
}
