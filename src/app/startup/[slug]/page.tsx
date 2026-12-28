import React, { Suspense } from "react";
import { cookies } from "next/headers";
import { getEnrichedStartupDetail, LiveStartupRecord } from "@/lib/marketplace-store";
import { StartupDetailPage } from "@/components/StartupDetailPage";

async function StartupDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let customRecord: LiveStartupRecord | undefined;

  try {
    const store = await cookies();
    const raw = store.get("trustmrr_custom_startups")?.value;
    if (raw) {
      const parsed = JSON.parse(raw) as LiveStartupRecord[];
      customRecord = parsed.find((x) => x.slug === slug);
    }
  } catch {
    // Ignore malformed cookie
  }

  const detail = getEnrichedStartupDetail(slug, customRecord);
  return <StartupDetailPage detail={detail} />;
}

export default function StartupSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-muted flex items-center justify-center text-xs text-muted-foreground">
          Loading startup...
        </div>
      }
    >
      <StartupDetailLoader params={params} />
    </Suspense>
  );
}
