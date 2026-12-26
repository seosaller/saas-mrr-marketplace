import React from "react";
import { PaymentProvider } from "@/data/trustmrr-data";

export function TrustMRRLogo({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.85 8.45L21.8 9.25L16.65 13.95L18.05 20.8L12 17.3L5.95 20.8L7.35 13.95L2.2 9.25L9.15 8.45L12 2Z"
        fill="#3b5bfd"
      />
    </svg>
  );
}

export function ProviderBadge({
  provider,
  size = 12,
}: {
  provider: PaymentProvider;
  size?: number;
}) {
  const configs: Record<
    PaymentProvider,
    { label: string; bg: string; fg: string; text: string }
  > = {
    stripe: {
      label: "Verified via Stripe",
      bg: "#635bff",
      fg: "#ffffff",
      text: "S",
    },
    lemonsqueezy: {
      label: "Verified via LemonSqueezy",
      bg: "#7047eb",
      fg: "#ffffff",
      text: "L",
    },
    polar: {
      label: "Verified via Polar",
      bg: "#111827",
      fg: "#ffffff",
      text: "P",
    },
    paddle: {
      label: "Verified via Paddle",
      bg: "#eab308",
      fg: "#111827",
      text: "P",
    },
    revenuecat: {
      label: "Verified via RevenueCat",
      bg: "#ef4444",
      fg: "#ffffff",
      text: "R",
    },
  };

  const cfg = configs[provider];

  return (
    <span
      title={cfg.label}
      style={{
        width: size,
        height: size,
        backgroundColor: cfg.bg,
        color: cfg.fg,
      }}
      className="inline-flex shrink-0 items-center justify-center rounded-[3px] text-[8px] font-extrabold leading-none shadow-2xs"
    >
      {cfg.text}
    </span>
  );
}
