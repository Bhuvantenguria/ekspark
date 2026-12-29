'use client';

import {
  ArrowRight,
  BookOpen,
  CalendarBlank,
  CheckSquare,
  Fire,
  NotePencil,
} from '@phosphor-icons/react';
import Link from 'next/link';
import { AppShell } from '@/components/layout/AppShell';
import { SpaceTabs } from '@/components/SpaceTabs';
import { WeeklyFocusChart } from '@/components/charts/WeeklyFocusChart';
import { useEkSparkStore } from '@/store/useEkSparkStore';

export default function WorkspacePage() {
  const me = useEkSparkStore((s) => s.getMe());
  const tasks = useEkSparkStore((s) => s.tasks);
  const habits = useEkSparkStore((s) => s.habits);
  const notes = useEkSparkStore((s) => s.notes);
  const journalEntries = useEkSparkStore((s) => s.journalEntries);
  const weeklyMinutes = useEkSparkStore((s) => s.weeklyMinutes);
  const openModal = useEkSparkStore((s) => s.openModal);

  const openTasksCount = tasks.filter((t) => !t.done).length;
  const todayScheduledCount = tasks.filter((t) => t.date === '2026-12-29').length;
  const habitsDoneCount = habits.filter((h) => h.doneToday).length;

  const cards = [
    { href: '/tasks', title: 'Tasks', stat: `${openTasksCount} open`, icon: CheckSquare },
    { href: '/calendar', title: 'Calendar', stat: `${todayScheduledCount} scheduled today`, icon: CalendarBlank },
    { href: '/habits', title: 'Habits', stat: `${habitsDoneCount} of ${habits.length} done today`, icon: Fire },
    { href: '/notes', title: 'Notes', stat: `${notes.length} saved`, icon: NotePencil },
    { href: '/journal', title: 'Journal', stat: journalEntries.length ? `${journalEntries.length} entries` : 'Write a reflection', icon: BookOpen },
  ];

  return (
    <AppShell title="My Space" aside={<WeeklyFocusChart data={weeklyMinutes} title="Last 7 days" />}>
      <SpaceTabs />

      {/* MY GOAL Hero */}
      <div className="mb-5 rounded-[21px] border border-[var(--line)] bg-[var(--card)] p-6">
        <div className="text-[12px] font-bold uppercase tracking-wider text-[var(--link)]">My Goal</div>
        <h2 className="mt-1.5 text-[26px] font-bold tracking-[-0.02em]">{me.goal}</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => openModal('editGoal')}
            className="h-10 rounded-full bg-[var(--brand)] px-5 text-[14px] font-semibold text-[var(--on-brand)] cursor-pointer"
          >
            Edit goal
          </button>
          <button
            type="button"
            onClick={() => openModal('addTask', '2026-12-29')}
            className="h-10 rounded-full border border-[var(--line)] px-5 text-[14px] font-semibold hover:bg-[var(--surface)] cursor-pointer"
          >
            + Add task
          </button>
        </div>
      </div>

      {/* 5 Space Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.href}
              href={c.href}
              className="group flex items-center justify-between gap-3 rounded-[19px] border border-[var(--line)] bg-[var(--card)] p-5 hover:border-[var(--link)]/50 transition-colors"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-[var(--tint)] text-[var(--link)]">
                  <Icon size={22} weight="fill" />
                </div>
                <div>
                  <div className="text-[16px] font-bold">{c.title}</div>
                  <div className="text-[13px] text-[var(--muted)]">{c.stat}</div>
                </div>
              </div>
              <ArrowRight size={18} className="text-[var(--muted)] group-hover:text-[var(--link)] transition-colors" />
            </Link>
          );
        })}
      </div>
    </AppShell>
  );
}
