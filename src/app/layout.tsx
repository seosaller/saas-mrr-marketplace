import type { Metadata } from "next";
import { Inconsolata, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ShellLayout } from "@/components/ShellLayout";

const inconsolata = Inconsolata({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inconsolata",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TrustMRR - Buy and Sell SaaS Startups & Apps",
  description:
    "2,578 SaaS, AI, and mobile app startups for sale. Revenue, MRR, churn and traffic come from Stripe, Google Analytics and more, never self-reported.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inconsolata.className} ${inconsolata.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen bg-muted text-foreground antialiased">
        <ThemeProvider>
          <ShellLayout>{children}</ShellLayout>
        </ThemeProvider>
      </body>
    </html>
  );
}
