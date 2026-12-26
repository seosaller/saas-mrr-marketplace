"use client";

import React, { useState } from "react";
import { SponsorRails } from "./SponsorRails";
import { SellStartupModal } from "./Modals";
import { SiteConfigProvider } from "./SiteConfigProvider";

export function ShellLayout({ children }: { children: React.ReactNode }) {
  const [sellOpen, setSellOpen] = useState(false);

  return (
    <SiteConfigProvider>
      <div className="min-h-screen bg-muted text-foreground">
        <SponsorRails onAdvertiseClick={() => setSellOpen(true)} />
        <div className="lg:mx-[16.666%] pt-14 pb-14 lg:pt-0 lg:pb-0">
          {children}
        </div>
        <SellStartupModal open={sellOpen} onClose={() => setSellOpen(false)} />
      </div>
    </SiteConfigProvider>
  );
}
