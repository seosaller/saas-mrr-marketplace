import React, { Suspense } from "react";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { getSiteConfig, SiteConfig } from "@/lib/admin-store";
import AdminDashboard from "@/components/AdminDashboard";

async function PortalLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let expectedSlug = getSiteConfig().adminSlug;

  try {
    const store = await cookies();
    const raw = store.get("trustmrr_site_config")?.value;
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<SiteConfig>;
      if (parsed.adminSlug) expectedSlug = parsed.adminSlug;
    }
  } catch {
    // Fallback to default
  }

  if (slug !== expectedSlug) {
    notFound();
  }

  return <AdminDashboard />;
}

export default function SecretPortalPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-muted flex items-center justify-center text-xs text-muted-foreground">
          Loading...
        </div>
      }
    >
      <PortalLoader params={params} />
    </Suspense>
  );
}
