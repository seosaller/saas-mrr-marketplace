"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Megaphone } from "lucide-react";
import {
  LEFT_SPONSORS,
  RIGHT_SPONSORS,
  SPONSOR_POOL,
  SponsorItem,
  toStartupSlug,
} from "@/data/trustmrr-data";
import { useTheme } from "./ThemeProvider";
import { useSiteConfig } from "./SiteConfigProvider";

function SponsorCard({
  item,
  isFlipping,
  onAdvertiseClick,
}: {
  item: SponsorItem;
  isFlipping?: boolean;
  onAdvertiseClick: () => void;
}) {
  const { theme } = useTheme();
  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  if (item.isAdvertise) {
    return (
      <button
        type="button"
        onClick={onAdvertiseClick}
        className="border border-dashed border-primary/20 rounded-lg p-3 hover:border-primary/50 hover:bg-background/60 transition-all cursor-pointer flex flex-col items-center text-center h-full justify-center gap-1.5 text-muted-foreground hover:text-foreground"
      >
        <Megaphone className="w-4 h-4 opacity-60" />
        <span className="font-semibold text-xs">Advertise</span>
        <span className="text-[11px] opacity-80">{item.description}</span>
      </button>
    );
  }

  const href =
    item.url && item.url !== "#sponsors"
      ? item.url
      : `/startup/${toStartupSlug(item.name)}`;
  const isExternal = /^https?:\/\//i.test(href);

  const cardClasses =
    "border border-primary/10 rounded-lg p-3 hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-sm group transition-all duration-300 ease-in-out cursor-pointer flex flex-col items-center text-center h-full justify-center gap-1.5";
  const cardStyle = {
    backgroundColor: isDark ? item.bgDark : item.bgLight,
    transform: isFlipping ? "rotateX(90deg)" : "rotateX(0deg)",
  };
  const inner = (
    <>
      <div
        style={{ backgroundColor: item.badgeBg, color: item.badgeColor }}
        className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shadow-2xs shrink-0"
      >
        {item.badgeText}
      </div>
      <div className="font-semibold text-sm leading-tight text-foreground">
        {item.name}
      </div>
      <p className="text-xs text-muted-foreground line-clamp-2 leading-snug">
        {item.description}
      </p>
    </>
  );

  return (
    <div style={{ perspective: "1000px" }} className="h-full">
      {isExternal ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          style={cardStyle}
          className={cardClasses}
        >
          {inner}
        </a>
      ) : (
        <Link href={href} style={cardStyle} className={cardClasses}>
          {inner}
        </Link>
      )}
    </div>
  );
}

function MarqueeChip({
  item,
  onAdvertiseClick,
}: {
  item: SponsorItem;
  onAdvertiseClick: () => void;
}) {
  if (item.isAdvertise) {
    return (
      <button
        type="button"
        onClick={onAdvertiseClick}
        className="inline-flex items-center gap-2 px-3 py-1.5 mx-1.5 rounded-md border border-dashed border-border bg-card text-xs shrink-0 hover:border-primary/40 transition-colors cursor-pointer"
      >
        <Megaphone className="w-3.5 h-3.5 text-muted-foreground" />
        <span className="font-semibold text-foreground">{item.name}</span>
        <span className="text-muted-foreground">{item.description}</span>
      </button>
    );
  }

  return (
    <Link
      href={`/startup/${toStartupSlug(item.name)}`}
      className="inline-flex items-center gap-2 px-3 py-1.5 mx-1.5 rounded-md border border-border bg-card text-xs shrink-0 hover:border-primary/40 transition-colors cursor-pointer"
    >
      <span
        style={{ backgroundColor: item.badgeBg, color: item.badgeColor }}
        className="w-4 h-4 rounded flex items-center justify-center text-[10px] font-bold shrink-0"
      >
        {item.badgeText}
      </span>
      <span className="font-semibold text-foreground">{item.name}</span>
      <span className="text-muted-foreground truncate max-w-[140px]">
        {item.description}
      </span>
    </Link>
  );
}

export function SponsorRails({
  onAdvertiseClick,
}: {
  onAdvertiseClick: () => void;
}) {
  const { config } = useSiteConfig();
  const [leftSlots, setLeftSlots] = useState<SponsorItem[]>(LEFT_SPONSORS);
  const [rightSlots, setRightSlots] = useState<SponsorItem[]>(RIGHT_SPONSORS);
  const [flippingSlot, setFlippingSlot] = useState<string | null>(null);

  useEffect(() => {
    setLeftSlots(config.leftSponsors);
    setRightSlots(config.rightSponsors);
  }, [config.leftSponsors, config.rightSponsors]);

  useEffect(() => {
    let cursor = 0;
    let slotStep = 0;

    const interval = setInterval(() => {
      const isLeft = slotStep % 2 === 0;
      const idx = isLeft ? Math.floor(slotStep / 2) % 5 : Math.floor(slotStep / 2) % 4;
      const key = `${isLeft ? "L" : "R"}-${idx}`;

      setFlippingSlot(key);

      setTimeout(() => {
        const nextItem = SPONSOR_POOL[cursor % SPONSOR_POOL.length];
        cursor += 1;

        if (isLeft) {
          setLeftSlots((prev) =>
            prev.map((item, i) => (i === idx ? nextItem : item))
          );
        } else {
          setRightSlots((prev) =>
            prev.map((item, i) => (i === idx ? nextItem : item))
          );
        }
        setFlippingSlot(null);
      }, 280);

      slotStep += 1;
    }, 2600);

    return () => clearInterval(interval);
  }, []);

  const allSponsors = [...SPONSOR_POOL, RIGHT_SPONSORS[4]];

  return (
    <>
      {/* Desktop Left Fixed Rail */}
      <aside
        aria-label="Featured sponsors left"
        className="hidden lg:block fixed left-0 top-0 w-[16.666%] h-screen z-30"
      >
        <div className="grid grid-rows-5 gap-3.5 p-3.5 h-full">
          {leftSlots.map((item, idx) => (
            <SponsorCard
              key={`L-${idx}`}
              item={item}
              isFlipping={flippingSlot === `L-${idx}`}
              onAdvertiseClick={onAdvertiseClick}
            />
          ))}
        </div>
      </aside>

      {/* Desktop Right Fixed Rail */}
      <aside
        aria-label="Featured sponsors right"
        className="hidden lg:block fixed right-0 top-0 w-[16.666%] h-screen z-30"
      >
        <div className="grid grid-rows-5 gap-3.5 p-3.5 h-full">
          {rightSlots.map((item, idx) => (
            <SponsorCard
              key={`R-${idx}`}
              item={item}
              isFlipping={flippingSlot === `R-${idx}`}
              onAdvertiseClick={onAdvertiseClick}
            />
          ))}
        </div>
      </aside>

      {/* Mobile / Tablet Top Marquee */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-14 z-50 bg-muted/95 backdrop-blur border-b border-border overflow-hidden flex items-center">
        <div className="animate-scroll flex items-center">
          {[...SPONSOR_POOL, ...SPONSOR_POOL].map((item, i) => (
            <MarqueeChip
              key={`top-${item.id}-${i}`}
              item={item}
              onAdvertiseClick={onAdvertiseClick}
            />
          ))}
        </div>
      </div>

      {/* Mobile / Tablet Bottom Marquee */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 h-14 z-50 bg-muted/95 backdrop-blur border-t border-border overflow-hidden flex items-center">
        <div className="animate-scroll flex items-center">
          {[...allSponsors, ...allSponsors].map((item, i) => (
            <MarqueeChip
              key={`bot-${item.id}-${i}`}
              item={item}
              onAdvertiseClick={onAdvertiseClick}
            />
          ))}
        </div>
      </div>
    </>
  );
}
