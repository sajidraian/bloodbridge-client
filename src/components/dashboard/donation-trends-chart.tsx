"use client";

import { useState } from "react";

export type DonationTrendPoint = {
  date: string;
  label: string;
  count: number;
};

export type DonationTrends = {
  daily: DonationTrendPoint[];
  weekly: DonationTrendPoint[];
  monthly: DonationTrendPoint[];
};

type Period = keyof DonationTrends;

type Props = {
  data: DonationTrends | null;
  loading: boolean;
  error?: string;
};

const periods: Array<{ key: Period; label: string; range: string }> = [
  { key: "daily", label: "Daily", range: "Last 7 days" },
  { key: "weekly", label: "Weekly", range: "Last 8 weeks" },
  { key: "monthly", label: "Monthly", range: "Last 12 months" },
];

export default function DonationTrendsChart({ data, loading, error }: Props) {
  const [period, setPeriod] = useState<Period>("daily");
  const activePeriod = periods.find((item) => item.key === period) ?? periods[0];
  const points = data?.[period] ?? [];
  const total = points.reduce((sum, point) => sum + point.count, 0);
  const maximum = Math.max(1, ...points.map((point) => point.count));

  return (
    <section className="surface mt-6 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--primary)]">
            Activity analytics
          </p>
          <h3 className="mt-1 text-lg font-extrabold">Donation request trends</h3>
          <p className="mt-1 text-sm text-[var(--muted)]">
            New requests grouped by day, week, or month.
          </p>
        </div>
        <div className="flex rounded-xl border border-[var(--border)] bg-[var(--surface-secondary)] p-1">
          {periods.map((item) => (
            <button
              key={item.key}
              type="button"
              onClick={() => setPeriod(item.key)}
              aria-pressed={period === item.key}
              className={`rounded-lg px-3 py-2 text-xs font-bold transition sm:px-4 ${
                period === item.key
                  ? "bg-[var(--surface)] text-[var(--primary)] shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--foreground)]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-[var(--muted)]">{activePeriod.range}</p>
        <p className="rounded-full bg-[var(--primary-soft)] px-3 py-1.5 text-sm font-extrabold text-[var(--primary)]">
          {total.toLocaleString()} requests
        </p>
      </div>

      {loading ? (
        <div className="mt-6 flex h-64 items-center justify-center rounded-2xl bg-[var(--surface-secondary)] text-sm text-[var(--muted)]">
          Loading donation trends…
        </div>
      ) : error ? (
        <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : points.length ? (
        <div
          role="img"
          aria-label={`${activePeriod.label} donation request chart, ${total} requests in total`}
          className="mt-5 overflow-x-auto pb-2"
        >
          <div
            className={`flex h-64 items-end gap-2 border-b border-[var(--border)] px-1 sm:gap-3 ${
              period === "daily" ? "min-w-0" : period === "weekly" ? "min-w-[480px] sm:min-w-0" : "min-w-[600px] sm:min-w-0"
            }`}
          >
            {points.map((point) => {
              const height = point.count === 0 ? 2 : Math.max(8, (point.count / maximum) * 100);
              return (
                <div
                  key={point.date}
                  className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
                  title={`${point.label}: ${point.count} donation requests`}
                >
                  <span className="h-4 text-[10px] font-bold text-[var(--muted)] sm:text-xs">
                    {point.count > 0 ? point.count : ""}
                  </span>
                  <div className="flex h-[190px] w-full items-end justify-center rounded-t-lg bg-[var(--surface-secondary)]">
                    <div
                      className="w-full max-w-12 rounded-t-md bg-gradient-to-t from-red-700 to-rose-400 transition-all duration-500"
                      style={{ height: `${height}%` }}
                    />
                  </div>
                  <span className="w-full truncate text-center text-[9px] font-semibold text-[var(--muted)] sm:text-[11px]">
                    {point.label}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-right text-[10px] text-[var(--muted)]">
            {activePeriod.range} · Asia/Dhaka time
          </p>
        </div>
      ) : (
        <div className="mt-6 flex h-64 items-center justify-center rounded-2xl bg-[var(--surface-secondary)] text-sm text-[var(--muted)]">
          No trend data is available yet.
        </div>
      )}
    </section>
  );
}
