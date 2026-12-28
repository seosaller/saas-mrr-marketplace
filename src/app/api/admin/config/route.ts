import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { getSiteConfig, SiteConfig, updateSiteConfig } from "@/lib/admin-store";

const CONFIG_COOKIE = "trustmrr_site_config";

export async function GET() {
  let cfg = getSiteConfig();
  try {
    const store = await cookies();
    const raw = store.get(CONFIG_COOKIE)?.value;
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteConfig>;
      cfg = { ...cfg, ...parsed };
    }
  } catch {
    // Use default/in-memory
  }
  return NextResponse.json({ config: cfg });
}

export async function PUT(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<SiteConfig>;
    const updated = updateSiteConfig(body);
    const res = NextResponse.json({ ok: true, config: updated });
    res.cookies.set(CONFIG_COOKIE, JSON.stringify(updated), {
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
      sameSite: "lax",
    });
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid config" }, { status: 400 });
  }
}
