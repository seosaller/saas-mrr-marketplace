"use client";

import React from "react";
import Link from "next/link";
import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { useSiteConfig } from "./SiteConfigProvider";

export function Footer() {
  const { theme, cycleTheme } = useTheme();
  const { config } = useSiteConfig();

  const ThemeIcon =
    theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;
  const themeLabel =
    theme === "dark" ? "Dark" : theme === "light" ? "Light" : "System";

  return (
    <footer className="border-t border-border pt-12 pb-16 lg:pb-12 text-xs text-muted-foreground">
      {/* 6 Link Groups across 2 rows of 3 cols */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10 mb-12">
        {config.footerGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-bold text-foreground mb-3 text-xs">
              {group.title}
            </h3>
            <ul className="space-y-2">
              {group.links.map((link) => (
                <li key={link}>
                  <Link
                    href={link === "Admin" ? "/admin" : "/#top"}
                    className="hover:text-foreground transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border pt-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <span>Built by</span>
              <span className="w-4 h-4 rounded-full bg-amber-500 text-white inline-flex items-center justify-center text-[9px] font-bold">
                M
              </span>
              <a
                href="https://x.com/marclou"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 text-foreground hover:opacity-80"
              >
                Marc Lou
              </a>
              <span>with</span>
              <a
                href="#top"
                className="underline underline-offset-4 text-foreground hover:opacity-80"
              >
                ShipFast
              </a>
            </div>
            <Link
              href="/admin"
              className="underline underline-offset-4 hover:text-foreground"
            >
              Admin Panel
            </Link>
          </div>

          <button
            type="button"
            onClick={cycleTheme}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border bg-card text-xs font-medium text-foreground hover:bg-accent transition-colors cursor-pointer"
          >
            <ThemeIcon className="w-3.5 h-3.5" />
            <span>{themeLabel}</span>
          </button>
        </div>

        <p className="text-[11px] text-muted-foreground">
          {config.footerLegal}
        </p>
      </div>
    </footer>
  );
}
