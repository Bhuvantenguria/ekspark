'use client';

import {
  ArrowRight,
  BookOpen,
  CalendarBlank,
  Check,
  NotePencil,
  Plus,
  UsersThree,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { formatDuration } from '@/lib/utils';
import { useEkSparkStore } from '@/store/useEkSparkStore';
import { WeeklyFocusChart } from './charts/WeeklyFocusChart';
import { Avatar } from './layout/Avatar';

export function FeedRightAside() {
  const soloTimer = useEkSparkStore((s) => s.soloTimer);
  const tasks = useEkSparkStore((s) => s.tasks);
  const toggleTask = useEkSparkStore((s) => s.toggleTask);
  const openModal = useEkSparkStore((s) => s.openModal);

  const todayTasks = tasks.filter((t) => t.date === '2026-12-29').slice(0, 3);
  const doneCount = todayTasks.filter((t) => t.done).length;
  const pct = todayTasks.length ? Math.round((doneCount / todayTasks.length) * 100) : 0;

  return (
    <>
      {/* Focus Hero Card */}
      <div className="relative overflow-hidden rounded-[19px] border border-[var(--line)] bg-[#0b2722] p-5 text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-55"
          style={{ backgroundImage: 'url(/images/hero-mountain.jpg)' }}
        />
        <div className="relative z-10">
          <div className="text-[13px] font-semibold text-[#96f7d6]">Focus</div>
          <div className="mt-1 tabular-nums text-[44px] font-bold leading-none tracking-[-0.03em]">
            {formatDuration(soloTimer.remainingSeconds)}
          </div>
          <Link
            href="/focus"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] hover:bg-[var(--brand-hover)] transition-colors"
          >
            {soloTimer.running ? 'Resume focus' : 'Start focus'}
          </Link>
        </div>
      </div>

      {/* Today Card */}
      <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-bold text-[16px]">Today</div>
            <div className="text-[12px] text-[var(--muted)]">Tuesday, Dec 29</div>
          </div>
          <button
            type="button"
            onClick={() => openModal('addTask', '2026-12-29')}
            aria-label="Add task"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--tint)] hover:text-[var(--link)] cursor-pointer"
          >
            <Plus size={16} weight="bold" />
          </button>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--surface)]">
          <div className="h-full rounded-full bg-[var(--brand)] transition-all" style={{ width: `${pct}%` }} />
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {todayTasks.length === 0 ? (
            <p className="py-2 text-[13px] text-[var(--muted)]">Nothing scheduled today.</p>
          ) : (
            todayTasks.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => toggleTask(t.id)}
                className="flex items-center gap-2.5 text-left group cursor-pointer"
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    t.done
                      ? 'border-[var(--brand)] bg-[var(--brand)] text-[var(--on-brand)]'
                      : 'border-[var(--line)] group-hover:border-[var(--link)]'
                  }`}
                >
                  {t.done && <Check size={12} weight="bold" />}
                </span>
                <span className={`text-[13px] truncate ${t.done ? 'line-through text-[var(--muted)]' : 'text-[var(--ink)]'}`}>
                  {t.title}
                </span>
              </button>
            ))
          )}
        </div>

        <Link
          href="/today"
          className="mt-3.5 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--link)] hover:underline"
        >
          <span>View my day</span>
          <ArrowRight size={14} weight="bold" />
        </Link>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-2.5">
        <Link
          href="/focus/group"
          className="flex items-center gap-2 rounded-[15px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-[13px] font-semibold hover:border-[var(--link)]/50 transition-colors"
        >
          <UsersThree size={18} className="text-[var(--link)]" />
          <span>Group focus</span>
        </Link>
        <Link
          href="/journal"
          className="flex items-center gap-2 rounded-[15px] border border-[var(--line)] bg-[var(--card)] px-3.5 py-3 text-[13px] font-semibold hover:border-[var(--link)]/50 transition-colors"
        >
          <BookOpen size={18} className="text-[var(--link)]" />
          <span>Journal</span>
        </Link>
      </div>
    </>
  );
}

export function TodayRightAside() {
  const weeklyMinutes = useEkSparkStore((s) => s.weeklyMinutes);
  const people = useEkSparkStore((s) => s.people);
  const friends = people.filter((p) => p.isFriend).slice(0, 4);

  return (
    <>
      <WeeklyFocusChart data={weeklyMinutes} title="Last 7 days" />

      <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
        <div className="mb-3 text-[14px] font-bold">Quick access</div>
        <div className="flex flex-col gap-1.5">
          {[
            { href: '/calendar', label: 'Calendar', icon: CalendarBlank },
            { href: '/notes', label: 'Notes', icon: NotePencil },
            { href: '/journal', label: 'Journal', icon: BookOpen },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-[12px] px-3 py-2.5 text-[14px] font-medium hover:bg-[var(--surface)] transition-colors"
              >
                <span className="flex items-center gap-2.5">
                  <Icon size={18} className="text-[var(--link)]" />
                  {item.label}
                </span>
                <ArrowRight size={14} className="text-[var(--muted)]" />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-[14px] font-bold">Your friends</span>
          <Link href="/friends" className="text-[12px] font-semibold text-[var(--link)]">
            Manage friends
          </Link>
        </div>
        {friends.length === 0 ? (
          <p className="text-[13px] text-[var(--muted)]">No friends yet. Add friends to share progress.</p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {friends.map((f) => (
              <Link key={f.id} href={`/profile/${f.id}`} className="flex items-center gap-2.5 group">
                <Avatar index={f.avatarIndex} name={f.name} size={32} />
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold group-hover:underline">{f.name}</div>
                  <div className="text-[12px] text-[var(--muted)]">@{f.handle}</div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
