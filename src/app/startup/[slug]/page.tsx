import React, { Suspense } from "react";
import { getStartupDetailBySlug } from "@/data/trustmrr-data";
import { StartupDetailPage } from "@/components/StartupDetailPage";

async function StartupDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const detail = getStartupDetailBySlug(slug);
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
