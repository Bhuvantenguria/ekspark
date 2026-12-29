'use client';

import { Trophy } from '@phosphor-icons/react';
import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { Avatar } from '@/components/layout/Avatar';
import { FocusTabs } from '@/components/FocusTabs';
import { WeeklyFocusChart } from '@/components/charts/WeeklyFocusChart';
import { formatHoursMinutes } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function LeaderboardPage() {
  const [scope, setScope] = useState<'all' | 'friends'>('all');
  const [range, setRange] = useState<'today' | 'week' | 'month'>('week');
  const people = useEkSparkStore((s) => s.people);
  const hideFromRankings = useEkSparkStore((s) => s.hideFromRankings);
  const weeklyMinutes = useEkSparkStore((s) => s.weeklyMinutes);
  const me = useEkSparkStore((s) => s.getMe());

  const getMins = (p: (typeof people)[number]) =>
    range === 'today' ? p.todayMinutes : range === 'week' ? p.weeklyMinutes : p.monthMinutes;

  const ranked = people
    .filter((p) => (scope === 'all' ? true : p.isFriend || p.isSelf))
    .filter((p) => !(hideFromRankings && p.isSelf))
    .sort((a, b) => getMins(b) - getMins(a) || a.handle.localeCompare(b.handle));

  const myRankIdx = ranked.findIndex((p) => p.isSelf);
  const podium = ranked.slice(0, 3);

  return (
    <AppShell
      title="Focus"
      aside={
        <>
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
            <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--muted)]">Your standing</div>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-[28px] font-bold tabular-nums">
                {hideFromRankings ? 'Hidden' : myRankIdx >= 0 ? `#${myRankIdx + 1}` : '—'}
              </span>
              <span className="text-[14px] text-[var(--muted)]">{formatHoursMinutes(getMins(me))}</span>
            </div>
            <Link href="/settings" className="mt-3 inline-flex text-[13px] font-semibold text-[var(--link)] hover:underline">
              Ranking privacy
            </Link>
          </div>
          <WeeklyFocusChart data={weeklyMinutes} title="Last 7 days" />
          <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4 text-[13px] text-[var(--muted)]">
            <div className="font-bold text-[var(--ink)] mb-1">How ranking works</div>
            Only completed focus sessions count toward standings. Ties break alphabetically by handle.
          </div>
        </>
      }
    >
      <FocusTabs />

      {/* Filters */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
          {(['all', 'friends'] as const).map((sc) => (
            <button
              key={sc}
              type="button"
              onClick={() => setScope(sc)}
              className={`h-8 rounded-full px-4 text-[13px] font-semibold cursor-pointer ${
                scope === sc ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
              }`}
            >
              {sc === 'all' ? 'Everyone' : 'Friends'}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
          {([
            ['today', 'Today'],
            ['week', '7 days'],
            ['month', '30 days'],
          ] as const).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setRange(val)}
              className={`h-8 rounded-full px-3.5 text-[13px] font-semibold cursor-pointer ${
                range === val ? 'bg-[var(--bg)] text-[var(--ink)]' : 'text-[var(--muted)]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Top 3 Podium */}
      <div className="mb-5 grid grid-cols-3 gap-3">
        {podium.map((p, i) => (
          <div
            key={p.id}
            className={`rounded-[19px] border p-4 text-center flex flex-col items-center ${
              i === 0 ? 'border-[var(--reward)]/50 bg-[var(--reward)]/8' : 'border-[var(--line)] bg-[var(--card)]'
            }`}
          >
            <div className={`mb-2 inline-flex items-center gap-1 text-[12px] font-bold ${i === 0 ? 'text-[var(--reward)]' : 'text-[var(--muted)]'}`}>
              <Trophy size={14} weight="fill" /> #{i + 1}
            </div>
            <Avatar index={p.avatarIndex} name={p.name} size={46} />
            <div className="mt-2 truncate w-full text-[14px] font-bold">{p.name.split(' ')[0]}</div>
            <div className="tabular-nums text-[13px] font-semibold text-[var(--link)]">{formatHoursMinutes(getMins(p))}</div>
          </div>
        ))}
      </div>

      {/* Full Table */}
      <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] divide-y divide-[var(--line)]">
        {ranked.map((p, i) => (
          <div
            key={p.id}
            className={`flex items-center justify-between gap-3 px-4 py-3 ${p.isSelf ? 'bg-[var(--tint)]/35' : ''}`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-7 text-[14px] font-bold text-[var(--muted)] tabular-nums">#{i + 1}</span>
              <Avatar index={p.avatarIndex} name={p.name} size={36} />
              <div className="min-w-0">
                <div className="truncate font-semibold text-[15px]">
                  {p.name} {p.isSelf && <span className="text-[12px] font-bold text-[var(--link)]">(You)</span>}
                </div>
                <div className="text-[12px] text-[var(--muted)]">@{p.handle}</div>
              </div>
            </div>
            <span className="shrink-0 tabular-nums text-[15px] font-bold text-[var(--ink)]">
              {formatHoursMinutes(getMins(p))}
            </span>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
