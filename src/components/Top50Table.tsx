"use client";

import React, { useMemo, useState } from "react";
import { AlertTriangle, ChevronDown, Plus } from "lucide-react";
import { LeaderboardRow, TOP_50_STARTUPS } from "@/data/trustmrr-data";
import { useSiteConfig } from "./SiteConfigProvider";

type MetricMode = "mrr" | "growth";

export function Top50Table({
  onSelectRow,
  onAddStartup,
}: {
  onSelectRow: (row: LeaderboardRow) => void;
  onAddStartup?: () => void;
}) {
  const { config } = useSiteConfig();
  const [metric, setMetric] = useState<MetricMode>("mrr");
  const [showAll, setShowAll] = useState(false);

  const sortedRows = useMemo(() => {
    const rows = [...TOP_50_STARTUPS];
    if (metric === "growth") {
      rows.sort((a, b) => (b.momGrowth ?? -999) - (a.momGrowth ?? -999));
    }
    return showAll ? rows : rows.slice(0, 20);
  }, [metric, showAll]);

  const renderRank = (rank: number) => {
    if (rank === 1) return <span className="text-base">🥇</span>;
    if (rank === 2) return <span className="text-base">🥈</span>;
    if (rank === 3) return <span className="text-base">🥉</span>;
    return (
      <span className="font-mono text-xs text-muted-foreground tabular-nums">
        {rank}
      </span>
    );
  };

  return (
    <section id="leaderboard" className="py-10 md:py-14 border-t border-border">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
          Top 50 startups
        </h2>

        <div className="flex items-center gap-2">
          {onAddStartup && (
            <button
              type="button"
              onClick={onAddStartup}
              className="h-9 px-3 rounded-md border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          )}
          <div className="relative">
            <select
              aria-label="Sort metric"
              value={metric}
              onChange={(e) => setMetric(e.target.value as MetricMode)}
              className="appearance-none h-9 pl-3 pr-8 rounded-md border border-border bg-card text-xs font-medium text-foreground cursor-pointer focus:outline-none"
            >
              <option value="mrr">MRR</option>
              <option value="growth">MoM Growth</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
          </div>

          <div className="relative">
            <select
              aria-label="Timeframe"
              disabled
              defaultValue="all"
              className="appearance-none h-9 pl-3 pr-8 rounded-md border border-border bg-card text-xs font-medium text-muted-foreground opacity-65 cursor-not-allowed"
            >
              <option value="all">All time</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground opacity-65" />
          </div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/40 text-[11px] uppercase tracking-wider font-semibold text-muted-foreground">
                <th className="py-3 pl-4 pr-2 w-12 text-center">#</th>
                <th className="py-3 px-3">Startup</th>
                <th className="py-3 px-3 hidden sm:table-cell">Founder</th>
                <th className="py-3 px-3 text-right">MRR</th>
                <th className="py-3 pl-3 pr-4 text-right whitespace-nowrap">
                  MoM Growth
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {sortedRows.map((row) => (
                <tr
                  key={`${row.rank}-${row.name}`}
                  onClick={() => onSelectRow(row)}
                  className="hover:bg-accent/60 transition-colors cursor-pointer group"
                >
                  <td className="py-3 pl-4 pr-2 text-center align-middle">
                    {renderRank(row.rank)}
                  </td>

                  <td className="py-3 px-3 align-middle">
                    <div className="flex items-center gap-3 min-w-[200px] max-w-md">
                      <div
                        style={{
                          backgroundColor: row.logoBg,
                          color: row.logoColor,
                        }}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                          row.isAnonymous ? "blur-[2px]" : ""
                        }`}
                      >
                        {row.logoText}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`font-bold text-foreground truncate group-hover:underline underline-offset-4 ${
                              row.isAnonymous ? "blur-[4px] select-none" : ""
                            }`}
                          >
                            {row.name}
                          </span>
                          {config.sellStartupEnabled && row.isForSale && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-800 dark:text-amber-300 border border-amber-400/30 shrink-0">
                              FOR SALE
                            </span>
                          )}
                        </div>
                        <p
                          className={`text-xs text-muted-foreground truncate max-w-[260px] md:max-w-[340px] ${
                            row.isAnonymous ? "blur-[3px] select-none" : ""
                          }`}
                        >
                          {row.description}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-3 align-middle hidden sm:table-cell">
                    <div className="flex items-center gap-2">
                      <div
                        style={{ backgroundColor: row.founderBg }}
                        className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-zinc-700 shrink-0"
                      >
                        {row.founderInitials}
                      </div>
                      <span className="text-xs font-medium text-foreground whitespace-nowrap">
                        {row.founderName}
                      </span>
                    </div>
                  </td>

                  <td className="py-3 px-3 align-middle text-right font-mono font-semibold text-foreground tabular-nums whitespace-nowrap">
                    <span className="inline-flex items-center justify-end gap-1.5">
                      {row.staleData && (
                        <span
                          title="MRR data is no longer updating"
                          className="text-amber-500"
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                        </span>
                      )}
                      <span>{row.mrrFormatted}</span>
                    </span>
                  </td>

                  <td className="py-3 pl-3 pr-4 align-middle text-right font-mono text-xs font-semibold tabular-nums whitespace-nowrap">
                    {row.momGrowth === null ? (
                      <span className="text-muted-foreground">_</span>
                    ) : row.momGrowth >= 0 ? (
                      <span className="text-green-600 dark:text-green-400">
                        ↑ {row.momGrowth}%
                      </span>
                    ) : (
                      <span className="text-red-500 dark:text-red-400">
                        ↓ {Math.abs(row.momGrowth)}%
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border p-3 bg-muted/20 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="px-4 py-1.5 rounded-md border border-border bg-card text-xs font-semibold text-foreground hover:bg-accent transition-colors cursor-pointer"
          >
            {showAll ? "Show top 20" : "Load all 50 startups"}
          </button>
        </div>
      </div>
    </section>
  );
}
