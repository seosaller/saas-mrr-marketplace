"use client";

import React, { Suspense, useState } from "react";
import { usePathname } from "next/navigation";
import { SponsorRails } from "./SponsorRails";
import { SellStartupModal } from "./Modals";
import { SiteConfigProvider } from "./SiteConfigProvider";

function HomeOnlyShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [sellOpen, setSellOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted text-foreground">
      {isHome && <SponsorRails onAdvertiseClick={() => setSellOpen(true)} />}
      <div
        className={
          isHome ? "lg:mx-[16.666%] pt-14 pb-14 lg:pt-0 lg:pb-0" : ""
        }
      >
        {children}
      </div>
      <SellStartupModal open={sellOpen} onClose={() => setSellOpen(false)} />
    </div>
  );
}

export function ShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteConfigProvider>
      <Suspense fallback={<div className="min-h-screen bg-muted text-foreground">{children}</div>}>
        <HomeOnlyShell>{children}</HomeOnlyShell>
      </Suspense>
    </SiteConfigProvider>
  );
}
