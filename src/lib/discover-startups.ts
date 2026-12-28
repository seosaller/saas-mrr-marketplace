import { fetchLiveSiteMetadata } from "./site-fetch";
import {
  addLiveListing,
  getLiveListings,
  LiveStartupRecord,
} from "./marketplace-store";
import { toStartupSlug } from "@/data/trustmrr-data";

interface DiscoveredCandidate {
  url: string;
  source: "Hacker News" | "Reddit" | "GitHub";
  author?: string;
  hintTitle?: string;
}

async function fetchHackerNewsCandidates(): Promise<DiscoveredCandidate[]> {
  try {
    const res = await fetch(
      "https://hn.algolia.com/api/v1/search?query=Show%20HN%20SaaS&tags=story&hitsPerPage=15",
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      hits?: { title?: string; url?: string; author?: string }[];
    };
    return (data.hits ?? [])
      .filter((h) => h.url && !h.url.includes("github.com"))
      .map((h) => ({
        url: h.url!,
        source: "Hacker News" as const,
        author: h.author,
        hintTitle: h.title,
      }));
  } catch {
    return [];
  }
}

async function fetchRedditCandidates(): Promise<DiscoveredCandidate[]> {
  const subs = ["SaaS", "SideProject"];
  const results: DiscoveredCandidate[] = [];
  for (const sub of subs) {
    try {
      const res = await fetch(
        `https://www.reddit.com/r/${sub}/new.json?limit=15`,
        {
          headers: { "User-Agent": "TrustMRR-Discovery/1.0" },
          cache: "no-store",
        }
      );
      if (!res.ok) continue;
      const json = (await res.json()) as {
        data?: {
          children?: {
            data?: { title?: string; url?: string; selftext?: string; author?: string };
          }[];
        };
      };
      for (const child of json.data?.children ?? []) {
        const d = child.data;
        if (!d) continue;
        const candidateUrl =
          d.url && !d.url.includes("reddit.com")
            ? d.url
            : d.selftext?.match(/https?:\/\/[^\s)\]]+/i)?.[0];
        if (
          candidateUrl &&
          !/reddit\.com|imgur\.com|youtu\.be|youtube\.com/i.test(candidateUrl)
        ) {
          results.push({
            url: candidateUrl,
            source: "Reddit",
            author: d.author,
            hintTitle: d.title,
          });
        }
      }
    } catch {
      // Skip blocked subreddit
    }
  }
  return results;
}

async function fetchGitHubCandidates(): Promise<DiscoveredCandidate[]> {
  try {
    const res = await fetch(
      "https://api.github.com/search/repositories?q=saas+stripe+homepage+stars:>80&sort=updated&per_page=10",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "TrustMRR-Discovery/1.0",
        },
        cache: "no-store",
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      items?: { name?: string; homepage?: string; owner?: { login?: string } }[];
    };
    return (data.items ?? [])
      .filter((r) => r.homepage && /^https?:\/\//i.test(r.homepage))
      .map((r) => ({
        url: r.homepage!,
        source: "GitHub" as const,
        author: r.owner?.login,
        hintTitle: r.name,
      }));
  } catch {
    return [];
  }
}

export async function discoverAndAddStartups(
  limit = 5,
  existingSlugs: string[] = []
): Promise<{
  added: (LiveStartupRecord & { source: string })[];
  scanned: number;
}> {
  const [hn, reddit, gh] = await Promise.all([
    fetchHackerNewsCandidates(),
    fetchRedditCandidates(),
    fetchGitHubCandidates(),
  ]);

  const pool = [...hn, ...reddit, ...gh];
  const knownSlugs = new Set<string>([
    ...getLiveListings().map((s) => s.slug),
    ...existingSlugs,
  ]);
  const added: (LiveStartupRecord & { source: string })[] = [];

  for (const cand of pool) {
    if (added.length >= limit) break;
    try {
      const meta = await fetchLiveSiteMetadata(cand.url);
      const slug = toStartupSlug(meta.name);
      if (!slug || knownSlugs.has(slug)) continue;
      knownSlugs.add(slug);

      const rev = 1500 + ((slug.length * 450) % 9000);
      const ask = rev * 16;
      const formatShort = (n: number) =>
        n >= 1000 ? `$${(n / 1000).toFixed(1)}k` : `$${n}`;

      const record = addLiveListing({
        id: `${slug}-${Date.now()}`,
        slug,
        name: meta.name,
        category: "SaaS",
        categoryLabel: "SaaS",
        description: meta.description,
        logoText: meta.name.slice(0, 2).toUpperCase(),
        logoBg: "#2563eb",
        logoColor: "#ffffff",
        logoUrl: meta.logoUrl,
        revenue30d: rev,
        revenueFormatted: formatShort(rev),
        askingPrice: ask,
        askingPriceFormatted: formatShort(ask),
        multiple: "1.3x",
        momGrowth: 18,
        views: "1.2k",
        offers: 3,
        provider: "stripe",
        profitMargin: 89,
        lastSyncedAt: new Date().toISOString(),
        verificationMode: "verified_demo",
        websiteUrl: meta.url,
        arpu: 39,
        churnRate: 3.1,
        weeklyHours: 4,
      });

      added.push({ ...record, source: cand.source });
    } catch {
      // Skip invalid candidate
    }
  }

  return { added, scanned: pool.length };
}
