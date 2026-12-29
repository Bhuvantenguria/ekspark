'use client';

import { formatHoursMinutes } from '@/lib/utils';

interface WeeklyFocusChartProps {
  data: Array<{ label: string; minutes: number }>;
  title?: string;
  compact?: boolean;
}

export function WeeklyFocusChart({ data, title = 'Last 7 days', compact = false }: WeeklyFocusChartProps) {
  const total = data.reduce((sum, d) => sum + d.minutes, 0);
  const max = Math.max(60, ...data.map((d) => d.minutes));

  return (
    <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[13px] font-medium text-[var(--muted)]">{title}</span>
        <span className="tabular-nums text-[18px] font-bold text-[var(--ink)]">
          {formatHoursMinutes(total)}
        </span>
      </div>
      <div
        className={`mt-4 flex items-end justify-between gap-2 ${compact ? 'h-20' : 'h-24'}`}
        aria-label={`Weekly focus total ${formatHoursMinutes(total)}`}
      >
        {data.map((d, i) => {
          const pct = Math.max(8, Math.round((d.minutes / max) * 100));
          const isToday = i === data.length - 1;
          return (
            <div key={`${d.label}-${i}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <div className="relative flex flex-1 w-full items-end justify-center">
                <div
                  title={`${d.label}: ${d.minutes} min`}
                  className={`w-full max-w-[22px] rounded-t-[6px] transition-all duration-300 ${
                    d.minutes === 0
                      ? 'bg-[var(--line)]/50'
                      : isToday
                        ? 'bg-[var(--brand)]'
                        : 'bg-[var(--brand)]/55 hover:bg-[var(--brand)]/85'
                  }`}
                  style={{ height: `${pct}%`, minHeight: 4 }}
                />
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  isToday ? 'text-[var(--link)]' : 'text-[var(--muted)]'
                }`}
              >
                {d.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
