import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { discoverAndAddStartups } from "@/lib/discover-startups";
import { LiveStartupRecord } from "@/lib/marketplace-store";

const STARTUPS_COOKIE = "trustmrr_custom_startups";

export async function POST() {
  let existingCookie: LiveStartupRecord[] = [];
  try {
    const store = await cookies();
    const raw = store.get(STARTUPS_COOKIE)?.value;
    if (raw) {
      const parsed = JSON.parse(raw) as LiveStartupRecord[];
      if (Array.isArray(parsed)) existingCookie = parsed;
    }
  } catch {
    // Ignore
  }

  const { added, scanned } = await discoverAndAddStartups(
    5,
    existingCookie.map((c) => c.slug)
  );

  const nextCookie = [
    ...added,
    ...existingCookie.filter((e) => !added.some((a) => a.slug === e.slug)),
  ].slice(0, 12);

  const res = NextResponse.json({
    ok: true,
    scanned,
    addedCount: added.length,
    added,
  });

  res.cookies.set(STARTUPS_COOKIE, JSON.stringify(nextCookie), {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });

  return res;
}
